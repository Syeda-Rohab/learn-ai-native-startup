import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_JOB_ASSUMPTIONS,
  RATE_CARDS,
  computeMonthlyJobEconomics,
  computeSensitivity,
  type JobAssumptions,
} from "./model.ts";

const approx = (actual: number, expected: number, eps = 1e-6) => {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `Expected ${actual} to be within ${eps} of ${expected}`,
  );
};

test("1. hand-worked exact sum of parts (known inputs -> known USD & PKR)", () => {
  const custom: JobAssumptions = {
    fxPkrPerUsd: { value: 276, label: "measured", source: "SBP 2026-12-31" },
    monthlyPricePkr: { value: 5000, label: "guessed", source: "test" },
    runtimeUsdPerJob: { value: 0.1, label: "guessed", source: "test" },
    reviewMinutesPerJob: { value: 6, label: "guessed", source: "test" },
    reviewerHourlyUsd: { value: 30, label: "guessed", source: "test" },
    tasks: [
      {
        name: "categorize",
        kind: "ai_model",
        itemsPerJob: { value: 1, label: "guessed", source: "test" },
        inputTokensPerItem: { value: 1_000_000, label: "guessed", source: "test" },
        outputTokensPerItem: { value: 0, label: "guessed", source: "test" },
      },
      {
        name: "match_cod",
        kind: "plain_code",
        itemsPerJob: { value: 200, label: "guessed", source: "test" },
        inputTokensPerItem: { value: 0, label: "measured", source: "deterministic" },
        outputTokensPerItem: { value: 0, label: "measured", source: "deterministic" },
      },
    ],
  };

  // Haiku ref: $0.10 / 1M input -> model = $0.10; runtime = $0.10; review = (6/60)*30 = $3.00 -> total = $3.20
  const res = computeMonthlyJobEconomics(custom, RATE_CARDS.anthropicHaikuRef);
  approx(res.modelCostUsd, 0.1);
  approx(res.runtimeCostUsd, 0.1);
  approx(res.reviewCostUsd, 3.0);
  approx(res.costPerJobUsd, 3.2);
  approx(res.costPerJobPkr, 3.2 * 276);
  approx(res.revenueUsd, 5000 / 276);
  approx(res.contributionUsd, 5000 / 276 - 3.2);
});

test("2. price below cost produces negative contribution and negative margin", () => {
  const lossMaking: JobAssumptions = {
    ...DEFAULT_JOB_ASSUMPTIONS,
    monthlyPricePkr: { value: 500, label: "guessed", source: "below-cost test" },
    reviewMinutesPerJob: { value: 45, label: "guessed", source: "test" },
    reviewerHourlyUsd: { value: 10, label: "guessed", source: "test" },
  };
  const res = computeMonthlyJobEconomics(lossMaking, RATE_CARDS.anthropicSonnetRef);
  assert.ok(res.costPerJobUsd > res.revenueUsd, "Cost should exceed revenue");
  assert.ok(res.contributionUsd < 0, "Contribution must be negative");
  assert.ok(res.contributionMarginPct < 0, "Margin % must be negative");
});

test("3. changing reviewMinutes changes ONLY reviewCost, totalCost, and contribution", () => {
  const base = computeMonthlyJobEconomics(
    DEFAULT_JOB_ASSUMPTIONS,
    RATE_CARDS.cfGptOss120b,
  );
  const doubled = computeMonthlyJobEconomics(
    {
      ...DEFAULT_JOB_ASSUMPTIONS,
      reviewMinutesPerJob: {
        ...DEFAULT_JOB_ASSUMPTIONS.reviewMinutesPerJob,
        value: DEFAULT_JOB_ASSUMPTIONS.reviewMinutesPerJob.value * 2,
      },
    },
    RATE_CARDS.cfGptOss120b,
  );
  approx(doubled.modelCostUsd, base.modelCostUsd);
  approx(doubled.runtimeCostUsd, base.runtimeCostUsd);
  approx(doubled.reviewCostUsd, base.reviewCostUsd * 2);
  approx(doubled.costPerJobUsd - base.costPerJobUsd, base.reviewCostUsd);
  approx(base.contributionUsd - doubled.contributionUsd, base.reviewCostUsd);
});

test("4. plain_code matching contributes exactly $0 to modelCostUsd", () => {
  const codeOnly: JobAssumptions = {
    ...DEFAULT_JOB_ASSUMPTIONS,
    tasks: DEFAULT_JOB_ASSUMPTIONS.tasks.filter((t) => t.kind === "plain_code"),
  };
  const res = computeMonthlyJobEconomics(codeOnly, RATE_CARDS.anthropicSonnetRef);
  assert.equal(res.modelCostUsd, 0);
});

test("5. sensitivity sweep shows human review moves contribution far more than model or runtime", () => {
  const sweep = computeSensitivity(DEFAULT_JOB_ASSUMPTIONS, RATE_CARDS.cfGptOss120b);
  const byParam = Object.fromEntries(sweep.map((r) => [r.parameter, r]));
  const reviewSwing = byParam.reviewMinutesPerJob.deltaAtDoubleUsd - byParam.reviewMinutesPerJob.deltaAtHalfUsd;
  const modelSwing = byParam.aiTokensMultiplier.deltaAtDoubleUsd - byParam.aiTokensMultiplier.deltaAtHalfUsd;
  const runtimeSwing = byParam.runtimeUsdPerJob.deltaAtDoubleUsd - byParam.runtimeUsdPerJob.deltaAtHalfUsd;
  assert.ok(Math.abs(reviewSwing) > Math.abs(modelSwing) * 10);
  assert.ok(Math.abs(reviewSwing) > Math.abs(runtimeSwing) * 10);
});

test("6. invalid negative or non-finite inputs throw errors", () => {
  assert.throws(() =>
    computeMonthlyJobEconomics(
      {
        ...DEFAULT_JOB_ASSUMPTIONS,
        reviewMinutesPerJob: { value: -5, label: "guessed", source: "bad" },
      },
      RATE_CARDS.cfGptOss120b,
    ),
  );
  assert.throws(() =>
    computeMonthlyJobEconomics(
      {
        ...DEFAULT_JOB_ASSUMPTIONS,
        fxPkrPerUsd: { value: 0, label: "guessed", source: "bad" },
      },
      RATE_CARDS.cfGptOss120b,
    ),
  );
  assert.throws(() =>
    computeMonthlyJobEconomics(
      {
        ...DEFAULT_JOB_ASSUMPTIONS,
        runtimeUsdPerJob: { value: Number.NaN, label: "guessed", source: "bad" },
      },
      RATE_CARDS.cfGptOss120b,
    ),
  );
  assert.throws(() =>
    computeMonthlyJobEconomics(
      {
        ...DEFAULT_JOB_ASSUMPTIONS,
        monthlyPricePkr: { value: Number.POSITIVE_INFINITY, label: "guessed", source: "bad" },
      },
      RATE_CARDS.cfGptOss120b,
    ),
  );
  assert.throws(() =>
    computeMonthlyJobEconomics(
      {
        ...DEFAULT_JOB_ASSUMPTIONS,
        tasks: DEFAULT_JOB_ASSUMPTIONS.tasks.map((t, i) =>
          i === 0
            ? { ...t, inputTokensPerItem: { value: -10, label: "guessed", source: "bad" } }
            : t,
        ),
      },
      RATE_CARDS.cfGptOss120b,
    ),
  );
});
