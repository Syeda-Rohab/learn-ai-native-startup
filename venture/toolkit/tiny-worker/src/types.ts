// Core types for the tiny AI Worker agent loop.
// Kept small and strict so every message, tool call, and trace row is type-checked.

export type ModelStopReason = "end_turn" | "tool_use" | "max_tokens";

export type LoopStopReason =
  | "completed"
  | "turn_cap"
  | "cost_cap"
  | "unknown_tool"
  | "max_tokens";

export interface ToolUseRequest {
  id: string;
  name: string;
  input: Record<string, unknown>;
}

export interface ToolResultMessage {
  role: "tool_result";
  toolUseId: string;
  toolName: string;
  content: string;
}

export interface TextMessage {
  role: "user" | "assistant";
  content: string;
}

export type ConversationMessage = TextMessage | ToolResultMessage;

export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, { type: string; description: string }>;
    required: string[];
  };
}

export interface ModelResponse {
  stopReason: ModelStopReason;
  text: string;
  toolUse?: ToolUseRequest;
  inputTokens: number;
  outputTokens: number;
}

export interface ModelPricing {
  // USD per 1,000,000 tokens
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
}

export interface ModelClient {
  readonly modelName: string;
  readonly pricing: ModelPricing;
  call(
    messages: ReadonlyArray<ConversationMessage>,
    tools: ReadonlyArray<ToolDefinition>,
  ): Promise<ModelResponse>;
}

// One row per model call inside trace.json.
// Never store API keys, auth headers, or environment variables here.
export interface TraceEntry {
  turn: number;
  model: string;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  durationMs: number;
  modelStopReason: ModelStopReason;
  toolRequested: string | null;
  toolInput: Record<string, unknown> | null;
  toolResultSummary: string | null;
}

export interface RunTrace {
  mode: "recorded_fixture_not_live" | "live_api";
  venture: string;
  task: string;
  model: string;
  caps: {
    maxTurns: number;
    maxCostUsd: number;
  };
  stopReason: LoopStopReason;
  totalTurns: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: number;
  entries: TraceEntry[];
  finalAnswer: string;
}
