// Custom Promptfoo provider wrapping Step 2's frozen `runAgentLoop` (read-only import).
// Under strict $0 offline mode, refuses to make live network calls or read/log secrets.
import { runAgentLoop } from "./src/agent-loop.ts";
import { createPlaceholderAnthropicClient } from "./src/anthropic-client.ts";
import { HAIKU_REFERENCE, SONNET_REFERENCE } from "./prices.ts";

export type SupportedModelKey = "sonnet" | "haiku";

export interface ProviderCallOptions {
  config?: {
    model?: string;
  };
}

export interface ProviderResponse {
  output?: string;
  error?: string;
  tokenUsage?: {
    prompt?: number;
    completion?: number;
    total?: number;
  };
  cost?: number;
}

const VALID_MODELS: ReadonlySet<string> = new Set<SupportedModelKey>([
  "sonnet",
  "haiku",
]);

const PLACEHOLDER_ERROR_PREFIXES: ReadonlyArray<string> = [
  "Live Anthropic API call is deferred under the strict $0 budget.",
  "Live network calls are disabled in Step 2 ($0 zero-cost mode).",
];

export function isPlaceholderDeferredError(err: unknown): boolean {
  if (!(err instanceof Error)) {
    return false;
  }
  return PLACEHOLDER_ERROR_PREFIXES.some((prefix) =>
    err.message.startsWith(prefix),
  );
}

export function resolveModelKey(rawModel: unknown): SupportedModelKey {
  if (rawModel === undefined) {
    return "sonnet";
  }
  if (typeof rawModel !== "string" || !VALID_MODELS.has(rawModel)) {
    throw new Error(
      `Invalid provider model '${String(rawModel)}'. Expected 'sonnet' or 'haiku'.`,
    );
  }
  return rawModel as SupportedModelKey;
}

export default class LedgerDeskWorkerProvider {
  private readonly modelKey: SupportedModelKey;

  constructor(options: ProviderCallOptions = {}) {
    this.modelKey = resolveModelKey(options.config?.model);
  }

  id(): string {
    return `ledger-desk-tiny-worker:${this.modelKey}`;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    if (typeof prompt !== "string" || prompt.trim().length === 0) {
      throw new Error("Provider prompt must be a non-empty string.");
    }
    const rate =
      this.modelKey === "haiku" ? HAIKU_REFERENCE : SONNET_REFERENCE;
    try {
      const client = createPlaceholderAnthropicClient({
        inputPerMillionUsd: rate.inputPerMillionUsd,
        outputPerMillionUsd: rate.outputPerMillionUsd,
      });
      const trace = await runAgentLoop({
        task: prompt,
        client,
        mode: "live_api",
      });
      return {
        output: trace.finalAnswer,
        tokenUsage: {
          prompt: trace.totalInputTokens,
          completion: trace.totalOutputTokens,
          total: trace.totalInputTokens + trace.totalOutputTokens,
        },
        cost: trace.totalCostUsd,
      };
    } catch (err) {
      if (isPlaceholderDeferredError(err)) {
        return {
          error:
            "DEFERRED ($0 budget): Live Anthropic API evaluation is disabled in Step 6. Configure an approved API key and replace createPlaceholderAnthropicClient before running `npx promptfoo eval`.",
        };
      }
      throw err;
    }
  }
}
