// Pure token-pricing math. Kept in its own file so tests verify cost calculations directly.
import type { ModelPricing } from "./types.ts";

// Illustrative published reference rates (USD per 1M tokens) used for offline fixture costing.
// Real billing rates vary by model and date — check the provider's official pricing page before launch.
export const ILLUSTRATIVE_PRICING: ModelPricing = {
  inputPerMillionUsd: 3.0,
  outputPerMillionUsd: 15.0,
};

// Computes exact USD cost for a single model call, rounded to 6 decimal places to avoid float noise.
export function calculateCallCostUsd(
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing,
): number {
  if (inputTokens < 0 || outputTokens < 0) {
    throw new Error("Token counts cannot be negative.");
  }
  const inputCost = (inputTokens / 1_000_000) * pricing.inputPerMillionUsd;
  const outputCost = (outputTokens / 1_000_000) * pricing.outputPerMillionUsd;
  return Number((inputCost + outputCost).toFixed(6));
}
