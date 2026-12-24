// Dated Cloudflare Workers AI published reference rates (read 2026-12-24).
// Source: https://developers.cloudflare.com/workers-ai/platform/pricing/
// NOTE: On Workers Free (verified active, no payment method), actual billed cost is $0
// within the 10,000 Neurons/day hard free cap (resets 00:00 UTC).
// Paid-tier USD figures below are MODELED equivalents ($0.011 per 1,000 Neurons) for Step 6 comparison only.

export const CF_PRICING_READ_DATE = "2026-12-24";
export const CF_PRICING_SOURCE_URL =
  "https://developers.cloudflare.com/workers-ai/platform/pricing/";
export const CF_FREE_DAILY_NEURON_LIMIT = 10_000;
export const CF_PAID_USD_PER_1000_NEURONS = 0.011;

export interface WorkersAiRateCard {
  readonly id: string;
  readonly label: string;
  readonly role: "worker_stronger" | "worker_cheaper" | "judge";
  readonly inputUsdPerMillion: number;
  readonly outputUsdPerMillion: number;
  readonly inputNeuronsPerMillion: number;
  readonly outputNeuronsPerMillion: number;
}

export const CF_GPT_OSS_120B: WorkersAiRateCard = {
  id: "@cf/openai/gpt-oss-120b",
  label: "gpt-oss-120b (CF Workers AI)",
  role: "worker_stronger",
  inputUsdPerMillion: 0.35,
  outputUsdPerMillion: 0.75,
  inputNeuronsPerMillion: 31_818,
  outputNeuronsPerMillion: 68_182,
};

export const CF_GPT_OSS_20B: WorkersAiRateCard = {
  id: "@cf/openai/gpt-oss-20b",
  label: "gpt-oss-20b (CF Workers AI)",
  role: "worker_cheaper",
  inputUsdPerMillion: 0.2,
  outputUsdPerMillion: 0.3,
  inputNeuronsPerMillion: 18_182,
  outputNeuronsPerMillion: 27_273,
};

export const CF_LLAMA_3_3_70B_JUDGE: WorkersAiRateCard = {
  id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  label: "llama-3.3-70b-instruct-fp8-fast (CF judge)",
  role: "judge",
  inputUsdPerMillion: 0.293,
  outputUsdPerMillion: 2.253,
  inputNeuronsPerMillion: 26_668,
  outputNeuronsPerMillion: 204_805,
};

export const CF_STEP6_MODELS: ReadonlyArray<WorkersAiRateCard> = [
  CF_GPT_OSS_120B,
  CF_GPT_OSS_20B,
  CF_LLAMA_3_3_70B_JUDGE,
];

function assertNonNegFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non-negative finite number.`);
  }
}

export function computeWorkersAiEstimate(
  inputTokens: number,
  outputTokens: number,
  card: WorkersAiRateCard,
): { neurons: number; modeledPaidUsd: number } {
  assertNonNegFinite(inputTokens, "inputTokens");
  assertNonNegFinite(outputTokens, "outputTokens");
  const neurons = Number(
    (
      (inputTokens * card.inputNeuronsPerMillion +
        outputTokens * card.outputNeuronsPerMillion) /
      1_000_000
    ).toFixed(6),
  );
  const modeledPaidUsd = Number(
    (
      (inputTokens * card.inputUsdPerMillion +
        outputTokens * card.outputUsdPerMillion) /
      1_000_000
    ).toFixed(12),
  );
  return { neurons, modeledPaidUsd };
}
