// Optional future live Anthropic Messages API adapter (NOT invoked by tests or demo:offline).
// Left here strictly as a readable skeleton for later when a funded/free-tier key is configured.
// Never logs ANTHROPIC_API_KEY, auth headers, or environment variables.
import type { ModelClient, ModelPricing, ModelResponse } from "./types.ts";

export function createPlaceholderAnthropicClient(
  pricing: ModelPricing,
): ModelClient {
  return {
    modelName: "anthropic/unconfigured-deferred-zero-cost",
    pricing,
    async call(): Promise<ModelResponse> {
      const hasKey = Boolean(process.env["ANTHROPIC_API_KEY"]);
      if (!hasKey) {
        throw new Error(
          "Live Anthropic API call is deferred under the strict $0 budget. No ANTHROPIC_API_KEY is set. Use demo:offline or recorded fixtures instead.",
        );
      }
      throw new Error(
        "Live network calls are disabled in Step 2 ($0 zero-cost mode). Use recorded fixtures.",
      );
    },
  };
}
