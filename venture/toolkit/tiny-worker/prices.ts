// Official published reference pricing read on 2026-12-23 (REFERENCE ONLY — no live API calls made).
// Source: https://platform.claude.com/docs/en/about-claude/pricing (verify current invoice rates before launch).
// Step 2's frozen src/pricing.ts remains untouched.

export interface ModelRateCard {
  readonly id: string;
  readonly label: string;
  readonly inputPerMillionUsd: number;
  readonly outputPerMillionUsd: number;
  /** Stored for future prompt-caching support (currently unused while trace.json has 0 cache-read tokens). */
  readonly cacheReadPerMillionUsd: number;
  readonly note: string;
}

export const PRICING_READ_DATE = "2026-12-23";
export const PRICING_SOURCE_URL =
  "https://platform.claude.com/docs/en/about-claude/pricing";

export const SONNET_REFERENCE: ModelRateCard = {
  id: "claude-sonnet-reference",
  label: "Anthropic Sonnet (5.5 / 5.6 reference)",
  inputPerMillionUsd: 2.0,
  outputPerMillionUsd: 10.0,
  cacheReadPerMillionUsd: 0.1,
  note: "Standard input/output rate per 1M tokens (reference only, read 2026-12-23).",
};

export const HAIKU_REFERENCE: ModelRateCard = {
  id: "claude-haiku-reference",
  label: "Anthropic Haiku (5.5 reference, <=100K prompt)",
  inputPerMillionUsd: 0.1,
  outputPerMillionUsd: 0.5,
  cacheReadPerMillionUsd: 0.01,
  note: "Prompts <=100K tokens; >100K long-context tier is $0.50 in / $2.50 out per 1M.",
};

export const REFERENCE_MODELS: ReadonlyArray<ModelRateCard> = [
  SONNET_REFERENCE,
  HAIKU_REFERENCE,
];

function assertNonNegativeFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non-negative finite number.`);
  }
}

/**
 * Strips IEEE-754 floating-point noise (e.g. 0.00019849999999999998 -> 0.0001985)
 * without prematurely rounding away real sub-microdollar precision before summing or dividing.
 */
function stripFloatNoise(value: number): number {
  return Number(value.toFixed(12));
}

/**
 * Computes exact unrounded USD cost for input/output tokens against a reference rate card.
 * Format only at display time so summed turns, ratios, and 20-job totals stay exact.
 */
export function computeModelCostUsd(
  inputTokens: number,
  outputTokens: number,
  rate: ModelRateCard,
): number {
  assertNonNegativeFinite(inputTokens, "inputTokens");
  assertNonNegativeFinite(outputTokens, "outputTokens");
  assertNonNegativeFinite(rate.inputPerMillionUsd, "rate.inputPerMillionUsd");
  assertNonNegativeFinite(rate.outputPerMillionUsd, "rate.outputPerMillionUsd");
  assertNonNegativeFinite(
    rate.cacheReadPerMillionUsd,
    "rate.cacheReadPerMillionUsd",
  );
  const totalMicroDollars =
    inputTokens * rate.inputPerMillionUsd +
    outputTokens * rate.outputPerMillionUsd;
  return stripFloatNoise(totalMicroDollars / 1_000_000);
}

/**
 * Computes effective cost per job including expected human rework cost:
 * apiCostPerJobUsd + errorRate * humanFixCostUsd.
 * Returns exact value (IEEE-754 noise stripped at 12 decimal places); format at display time.
 */
export function computeTotalCostWithReworkUsd(
  apiCostPerJobUsd: number,
  errorRate: number,
  humanFixCostUsd: number,
): number {
  assertNonNegativeFinite(apiCostPerJobUsd, "apiCostPerJobUsd");
  if (!Number.isFinite(errorRate) || errorRate < 0 || errorRate > 1) {
    throw new Error("errorRate must be a finite number between 0 and 1.");
  }
  assertNonNegativeFinite(humanFixCostUsd, "humanFixCostUsd");
  return stripFloatNoise(apiCostPerJobUsd + errorRate * humanFixCostUsd);
}
