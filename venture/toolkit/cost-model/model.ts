// Ledger Desk Monthly-Close Cost Model (Step 13).
// Reuses dated rate cards read in Step 6:
//   - Anthropic ref (read 2026-12-23): https://platform.claude.com/docs/en/about-claude/pricing
//   - Cloudflare Workers AI (read 2026-12-24): https://developers.cloudflare.com/workers-ai/platform/pricing/
// Strictly $0 offline calculation module — makes zero network or API calls.

export type EvidenceLabel = "measured" | "quoted" | "guessed";

export interface LabelledValue {
  readonly value: number;
  readonly label: EvidenceLabel;
  readonly source: string;
}

export interface RateCard {
  readonly id: string;
  readonly name: string;
  readonly dateRead: string;
  readonly sourceUrl: string;
  readonly inputUsdPerMillion: number;
  readonly outputUsdPerMillion: number;
  readonly note: string;
}

export interface JobTask {
  readonly name: string;
  readonly kind: "ai_model" | "plain_code";
  readonly itemsPerJob: LabelledValue;
  readonly inputTokensPerItem: LabelledValue;
  readonly outputTokensPerItem: LabelledValue;
}

export interface JobAssumptions {
  readonly fxPkrPerUsd: LabelledValue;
  readonly monthlyPricePkr: LabelledValue;
  readonly runtimeUsdPerJob: LabelledValue;
  readonly reviewMinutesPerJob: LabelledValue;
  readonly reviewerHourlyUsd: LabelledValue;
  readonly tasks: ReadonlyArray<JobTask>;
}

export interface MonthlyJobEconomics {
  readonly rateCardId: string;
  readonly revenuePkr: number;
  readonly revenueUsd: number;
  readonly modelCostUsd: number;
  readonly runtimeCostUsd: number;
  readonly reviewCostUsd: number;
  readonly costPerJobUsd: number;
  readonly costPerJobPkr: number;
  readonly contributionUsd: number;
  readonly contributionPkr: number;
  readonly contributionMarginPct: number;
  readonly totalInputTokens: number;
  readonly totalOutputTokens: number;
}

export interface SensitivityRow {
  readonly parameter:
    | "reviewMinutesPerJob"
    | "reviewerHourlyUsd"
    | "aiTokensMultiplier"
    | "runtimeUsdPerJob";
  readonly baseContributionUsd: number;
  readonly atHalfUsd: number;
  readonly atDoubleUsd: number;
  readonly deltaAtHalfUsd: number;
  readonly deltaAtDoubleUsd: number;
  readonly maxAbsSwingUsd: number;
}

export const RATE_CARDS = {
  cfGptOss120b: {
    id: "cf-gpt-oss-120b-modeled",
    name: "@cf/openai/gpt-oss-120b (CF Workers AI modeled paid tier)",
    dateRead: "2026-12-24",
    sourceUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    inputUsdPerMillion: 0.35,
    outputUsdPerMillion: 0.75,
    note: "$0 billed under Workers Free 10,000 Neurons/day cap; paid-tier rate used for scaling economics.",
  },
  anthropicSonnetRef: {
    id: "anthropic-sonnet-ref",
    name: "Anthropic Sonnet (5.5 / 5.6 reference)",
    dateRead: "2026-12-23",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    inputUsdPerMillion: 2.0,
    outputUsdPerMillion: 10.0,
    note: "Reference rate card read 2026-12-23; verify live invoice rates before launch.",
  },
  anthropicHaikuRef: {
    id: "anthropic-haiku-ref",
    name: "Anthropic Haiku (5.5 reference, <=100K)",
    dateRead: "2026-12-23",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    inputUsdPerMillion: 0.1,
    outputUsdPerMillion: 0.5,
    note: "Reference rate card read 2026-12-23; verify live invoice rates before launch.",
  },
} as const satisfies Record<string, RateCard>;

/**
 * Default baseline for one closed month of a ~200 order/month Pakistani clothing COD seller.
 * Zero Step 12 interview quotes exist yet — every unmeasured number is honestly marked "guessed".
 */
export const DEFAULT_JOB_ASSUMPTIONS: JobAssumptions = {
  fxPkrPerUsd: {
    value: 276,
    label: "quoted",
    source: "Published SBP interbank close 2026-12-31 (PKR 276.05 rounded to 276; published spot rate assumption)",
  },
  monthlyPricePkr: {
    value: 5000,
    label: "guessed",
    source: "Provisional anchor matching Step 9 RA-3 test floor (PKR 5,000/mo); unvalidated by interviews",
  },
  runtimeUsdPerJob: {
    value: 0.02,
    label: "guessed",
    source: "Illustrative Cloudflare Workers + Neon paid-tier share per closed month ($0 while under free caps)",
  },
  reviewMinutesPerJob: {
    value: 45,
    label: "guessed",
    source: "Unvalidated estimate: checking ~8 flagged items + monthly close QA; MUST be timed in pilot",
  },
  reviewerHourlyUsd: {
    value: 5.0,
    label: "guessed",
    source: "Illustrative junior bookkeeper rate ~$5.00/hr (~PKR 1,380/hr); CA sign-off rate may be 2-3x higher",
  },
  tasks: [
    {
      name: "categorize_transactions",
      kind: "ai_model",
      itemsPerJob: {
        value: 40,
        label: "guessed",
        source: "Estimated non-courier expense/bank/adjustment lines per month for a 200-order seller",
      },
      inputTokensPerItem: {
        value: 3044 / 15,
        label: "measured",
        source: "Step 6 eval-report.md (cf-tuning-results-v2.json, gpt-oss-120b: 3,044 in / 15 items)",
      },
      outputTokensPerItem: {
        value: 3059 / 15,
        label: "measured",
        source: "Step 6 eval-report.md (cf-tuning-results-v2.json, gpt-oss-120b: 3,059 out / 15 items)",
      },
    },
    {
      name: "match_cod_settlements",
      kind: "plain_code",
      itemsPerJob: {
        value: 200,
        label: "guessed",
        source: "Midpoint order volume of 50-500 orders/mo beachhead",
      },
      inputTokensPerItem: {
        value: 0,
        label: "measured",
        source: "Deterministic integer-paisa matcher (Step 3 matchBankLine pattern, 0 AI tokens)",
      },
      outputTokensPerItem: {
        value: 0,
        label: "measured",
        source: "Deterministic integer-paisa matcher (0 AI tokens)",
      },
    },
    {
      name: "draft_exception_questions",
      kind: "ai_model",
      itemsPerJob: {
        value: 8,
        label: "guessed",
        source: "Estimated unclear/unreceipted/mixed lines per month needing owner clarification",
      },
      inputTokensPerItem: {
        value: 450,
        label: "guessed",
        source: "Assumed prompt size for one flagged line + draft rule excerpt",
      },
      outputTokensPerItem: {
        value: 180,
        label: "guessed",
        source: "Assumed concise owner question + provisional reason",
      },
    },
    {
      name: "draft_monthly_report_narrative",
      kind: "ai_model",
      itemsPerJob: {
        value: 1,
        label: "guessed",
        source: "One monthly summary narrative per closed month",
      },
      inputTokensPerItem: {
        value: 1200,
        label: "guessed",
        source: "Step 2 trace.json structural baseline (mode: recorded_fixture_not_live — NOT a live measurement)",
      },
      outputTokensPerItem: {
        value: 157,
        label: "guessed",
        source: "Step 2 trace.json structural baseline (mode: recorded_fixture_not_live — NOT a live measurement)",
      },
    },
  ],
};

function assertNonNegativeFinite(n: number, name: string): void {
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${name} must be a non-negative finite number.`);
  }
}

function assertPositiveFinite(n: number, name: string): void {
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error(`${name} must be a positive finite number.`);
  }
}

function clean(n: number): number {
  return Number(n.toFixed(12));
}

export function computeMonthlyJobEconomics(
  assumptions: JobAssumptions,
  rate: RateCard,
  aiTokensMultiplier = 1,
): MonthlyJobEconomics {
  assertPositiveFinite(assumptions.fxPkrPerUsd.value, "fxPkrPerUsd");
  assertNonNegativeFinite(assumptions.monthlyPricePkr.value, "monthlyPricePkr");
  assertNonNegativeFinite(assumptions.runtimeUsdPerJob.value, "runtimeUsdPerJob");
  assertNonNegativeFinite(assumptions.reviewMinutesPerJob.value, "reviewMinutesPerJob");
  assertNonNegativeFinite(assumptions.reviewerHourlyUsd.value, "reviewerHourlyUsd");
  assertNonNegativeFinite(aiTokensMultiplier, "aiTokensMultiplier");

  let totalInputTokens = 0;
  let totalOutputTokens = 0;

  for (const task of assumptions.tasks) {
    assertNonNegativeFinite(task.itemsPerJob.value, `${task.name}.itemsPerJob`);
    assertNonNegativeFinite(task.inputTokensPerItem.value, `${task.name}.inputTokensPerItem`);
    assertNonNegativeFinite(task.outputTokensPerItem.value, `${task.name}.outputTokensPerItem`);
    if (task.kind === "ai_model") {
      totalInputTokens +=
        task.itemsPerJob.value * task.inputTokensPerItem.value * aiTokensMultiplier;
      totalOutputTokens +=
        task.itemsPerJob.value * task.outputTokensPerItem.value * aiTokensMultiplier;
    }
  }

  const modelCostUsd = clean(
    (totalInputTokens * rate.inputUsdPerMillion +
      totalOutputTokens * rate.outputUsdPerMillion) /
      1_000_000,
  );
  const runtimeCostUsd = clean(assumptions.runtimeUsdPerJob.value);
  const reviewCostUsd = clean(
    (assumptions.reviewMinutesPerJob.value / 60) * assumptions.reviewerHourlyUsd.value,
  );
  const costPerJobUsd = clean(modelCostUsd + runtimeCostUsd + reviewCostUsd);
  const costPerJobPkr = clean(costPerJobUsd * assumptions.fxPkrPerUsd.value);
  const revenuePkr = clean(assumptions.monthlyPricePkr.value);
  const revenueUsd = clean(revenuePkr / assumptions.fxPkrPerUsd.value);
  const contributionUsd = clean(revenueUsd - costPerJobUsd);
  const contributionPkr = clean(revenuePkr - costPerJobPkr);
  const contributionMarginPct =
    revenueUsd > 0 ? clean((contributionUsd / revenueUsd) * 100) : 0;

  return {
    rateCardId: rate.id,
    revenuePkr,
    revenueUsd,
    modelCostUsd,
    runtimeCostUsd,
    reviewCostUsd,
    costPerJobUsd,
    costPerJobPkr,
    contributionUsd,
    contributionPkr,
    contributionMarginPct,
    totalInputTokens: clean(totalInputTokens),
    totalOutputTokens: clean(totalOutputTokens),
  };
}

export function computeSensitivity(
  assumptions: JobAssumptions,
  rate: RateCard,
): ReadonlyArray<SensitivityRow> {
  const base = computeMonthlyJobEconomics(assumptions, rate).contributionUsd;

  const evalFactor = (
    parameter: SensitivityRow["parameter"],
    factor: number,
  ): number => {
    if (parameter === "reviewMinutesPerJob") {
      return computeMonthlyJobEconomics(
        {
          ...assumptions,
          reviewMinutesPerJob: {
            ...assumptions.reviewMinutesPerJob,
            value: assumptions.reviewMinutesPerJob.value * factor,
          },
        },
        rate,
      ).contributionUsd;
    }
    if (parameter === "reviewerHourlyUsd") {
      return computeMonthlyJobEconomics(
        {
          ...assumptions,
          reviewerHourlyUsd: {
            ...assumptions.reviewerHourlyUsd,
            value: assumptions.reviewerHourlyUsd.value * factor,
          },
        },
        rate,
      ).contributionUsd;
    }
    if (parameter === "runtimeUsdPerJob") {
      return computeMonthlyJobEconomics(
        {
          ...assumptions,
          runtimeUsdPerJob: {
            ...assumptions.runtimeUsdPerJob,
            value: assumptions.runtimeUsdPerJob.value * factor,
          },
        },
        rate,
      ).contributionUsd;
    }
    return computeMonthlyJobEconomics(assumptions, rate, factor).contributionUsd;
  };

  const params: ReadonlyArray<SensitivityRow["parameter"]> = [
    "reviewMinutesPerJob",
    "reviewerHourlyUsd",
    "aiTokensMultiplier",
    "runtimeUsdPerJob",
  ];

  return params.map((parameter) => {
    const atHalfUsd = evalFactor(parameter, 0.5);
    const atDoubleUsd = evalFactor(parameter, 2);
    const deltaAtHalfUsd = clean(atHalfUsd - base);
    const deltaAtDoubleUsd = clean(atDoubleUsd - base);
    return {
      parameter,
      baseContributionUsd: base,
      atHalfUsd,
      atDoubleUsd,
      deltaAtHalfUsd,
      deltaAtDoubleUsd,
      maxAbsSwingUsd: clean(Math.abs(atDoubleUsd - atHalfUsd)),
    };
  });
}
