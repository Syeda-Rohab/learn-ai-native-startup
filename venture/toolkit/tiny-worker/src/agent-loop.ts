// Hand-built agent loop for Step 2:
// sends conversation + tool list -> runs requested tool -> returns result ->
// stops on final answer, turn cap (5), or dollar cap ($0.05), whichever comes first.
import { calculateCallCostUsd } from "./pricing.ts";
import { LOOKUP_CATEGORIES_TOOL, runLookupCategories } from "./tools.ts";
import type {
  ConversationMessage,
  LoopStopReason,
  ModelClient,
  RunTrace,
  TraceEntry,
} from "./types.ts";

// Hard caps enforced in code (never left to the prompt alone).
export const DEFAULT_MAX_TURNS = 5;
export const DEFAULT_MAX_COST_USD = 0.05;

export interface RunAgentLoopOptions {
  task: string;
  client: ModelClient;
  mode: "recorded_fixture_not_live" | "live_api";
  maxTurns?: number;
  maxCostUsd?: number;
}

// Defensive sanitizer so no key-like or Bearer-token string slips into trace output or history.
function redactPossibleSecret(text: string): string {
  return text.replace(
    /(sk-ant-[A-Za-z0-9_\-]{8,}|sk-[A-Za-z0-9_\-]{16,}|AIza[A-Za-z0-9_\-]{16,}|Bearer\s+[A-Za-z0-9._\-]{8,})/gi,
    "[REDACTED]",
  );
}

// Shallowly redacts string values inside recorded tool inputs before writing them to trace.json.
function sanitizeToolInput(
  input: Record<string, unknown>,
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    clean[key] = typeof value === "string" ? redactPossibleSecret(value) : value;
  }
  return clean;
}

export async function runAgentLoop(
  options: RunAgentLoopOptions,
): Promise<RunTrace> {
  const maxTurns = options.maxTurns ?? DEFAULT_MAX_TURNS;
  const maxCostUsd = options.maxCostUsd ?? DEFAULT_MAX_COST_USD;

  if (!Number.isInteger(maxTurns) || maxTurns <= 0) {
    throw new Error("maxTurns must be a positive integer.");
  }
  if (!Number.isFinite(maxCostUsd) || maxCostUsd <= 0) {
    throw new Error("maxCostUsd must be a positive finite number.");
  }

  // Conversation starts with the user's task and grows each turn.
  const messages: ConversationMessage[] = [
    { role: "user", content: options.task },
  ];
  const tools = [LOOKUP_CATEGORIES_TOOL];
  const entries: TraceEntry[] = [];

  let totalInputTokens = 0;
  let totalOutputTokens = 0;
  let totalCostUsd = 0;
  let stopReason: LoopStopReason = "turn_cap";
  let finalAnswer = "";

  // Main loop: stop as soon as we hit the turn cap.
  for (let turn = 1; turn <= maxTurns; turn++) {
    // Check the dollar cap BEFORE making another call.
    if (totalCostUsd >= maxCostUsd) {
      stopReason = "cost_cap";
      finalAnswer = `Stopped before turn ${turn}: dollar cap ($${maxCostUsd.toFixed(2)}) reached at $${totalCostUsd.toFixed(6)}.`;
      break;
    }

    const startedAt = Date.now();
    const response = await options.client.call(messages, tools);
    const durationMs = Date.now() - startedAt;

    const callCostUsd = calculateCallCostUsd(
      response.inputTokens,
      response.outputTokens,
      options.client.pricing,
    );
    totalInputTokens += response.inputTokens;
    totalOutputTokens += response.outputTokens;
    totalCostUsd = Number((totalCostUsd + callCostUsd).toFixed(6));

    const entry: TraceEntry = {
      turn,
      model: options.client.modelName,
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      costUsd: callCostUsd,
      durationMs,
      modelStopReason: response.stopReason,
      toolRequested: response.toolUse ? response.toolUse.name : null,
      toolInput: response.toolUse ? sanitizeToolInput(response.toolUse.input) : null,
      toolResultSummary: null,
    };

    // Case 1: Model returned a final answer (no tool requested).
    if (response.stopReason === "end_turn") {
      entries.push(entry);
      finalAnswer = redactPossibleSecret(response.text);
      // Still report cost_cap if this final call pushed spend past the cap.
      stopReason = totalCostUsd >= maxCostUsd ? "cost_cap" : "completed";
      break;
    }

    // Case 2: Model stopped due to output token limit.
    if (response.stopReason === "max_tokens") {
      entries.push(entry);
      stopReason = "max_tokens";
      finalAnswer = redactPossibleSecret(response.text);
      break;
    }

    // Case 3: Model asked to run a tool.
    if (response.stopReason === "tool_use" && response.toolUse) {
      const requested = response.toolUse;

      // Only execute known, allow-listed tools — never arbitrary code.
      if (requested.name !== LOOKUP_CATEGORIES_TOOL.name) {
        entry.toolResultSummary = `Refused unknown tool '${requested.name}'.`;
        entries.push(entry);
        stopReason = "unknown_tool";
        finalAnswer = `Stopped safely: model requested unknown tool '${requested.name}'.`;
        break;
      }

      const result = runLookupCategories(requested.input);
      entry.toolResultSummary = `Returned ${result.categories.length} synthetic categories for '${result.businessType}'.`;
      entries.push(entry);

      // Check dollar cap AFTER accounting for the call that requested the tool.
      if (totalCostUsd >= maxCostUsd) {
        stopReason = "cost_cap";
        finalAnswer = `Stopped after turn ${turn}: dollar cap ($${maxCostUsd.toFixed(2)}) reached at $${totalCostUsd.toFixed(6)}.`;
        break;
      }

      // Send the tool result back so the model can finish on the next turn.
      messages.push({
        role: "assistant",
        content: response.text
          ? redactPossibleSecret(response.text)
          : `Requesting tool ${requested.name}`,
      });
      messages.push({
        role: "tool_result",
        toolUseId: requested.id,
        toolName: requested.name,
        content: JSON.stringify(result),
      });

      // If this was the last allowed turn, stop with turn_cap.
      if (turn === maxTurns) {
        stopReason = "turn_cap";
        finalAnswer = `Stopped at turn cap (${maxTurns} turns) before the model returned a final answer.`;
      }
      continue;
    }

    // Defensive fallback if stopReason === "tool_use" without a toolUse payload.
    entries.push(entry);
    stopReason = "unknown_tool";
    finalAnswer = "Stopped safely: model signalled tool_use without a tool request.";
    break;
  }

  return {
    mode: options.mode,
    venture: "Ledger Desk (working name)",
    task: redactPossibleSecret(options.task),
    model: options.client.modelName,
    caps: {
      maxTurns,
      maxCostUsd,
    },
    stopReason,
    totalTurns: entries.length,
    totalInputTokens,
    totalOutputTokens,
    totalCostUsd,
    entries,
    finalAnswer,
  };
}
