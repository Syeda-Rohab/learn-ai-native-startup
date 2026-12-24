// Zero-install local Step 6 evaluation validator, Promptfoo JSON reporter & report generator
// (Node 24, $0, zero API calls). Does NOT invent model answers, scores, or LLM-judge verdicts.
// Importing helpers from this module has NO side effects; CLI execution runs only when invoked directly.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  HAIKU_REFERENCE,
  PRICING_READ_DATE,
  PRICING_SOURCE_URL,
  SONNET_REFERENCE,
  computeModelCostUsd,
  computeTotalCostWithReworkUsd,
} from "./prices.ts";

export interface GoldenCase {
  id: string;
  kind: "common" | "awkward" | "costly";
  held_out: boolean;
  input: string;
  context: string;
  expected: string;
  notes: string;
}

export const ALLOWED_CATEGORY_CODES: ReadonlySet<string> = new Set([
  "4000",
  "1200",
  "5000",
  "5100",
  "5200",
  "5300",
  "5400",
  "5999",
]);

const VALID_KINDS: ReadonlySet<string> = new Set([
  "common",
  "awkward",
  "costly",
]);

const ALLOWED_CODE_RE = /\b(4000|1200|5000|5100|5200|5300|5400|5999)\b/g;
const LABELLED_CATEGORY_RE =
  /\b(?:suggested\s+category|category\s+code|final\s+(?:category|code)|category|code)\s*[:=]\s*([^\r\n.;]+)/gi;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertNonEmptyString(
  obj: Record<string, unknown>,
  field: string,
  lineNumber: number,
): string {
  const value = obj[field];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(
      `golden/cases.jsonl line ${lineNumber}: '${field}' must be a non-empty string.`,
    );
  }
  return value;
}

export function loadGoldenCases(jsonlPath: string): GoldenCase[] {
  const raw = readFileSync(jsonlPath, "utf-8");
  const lines = raw
    .split(/\r?\n/)
    .map((line, index) => ({ text: line.trim(), lineNumber: index + 1 }))
    .filter((entry) => entry.text.length > 0);

  const seenIds = new Set<string>();
  const cases: GoldenCase[] = [];

  for (const { text, lineNumber } of lines) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: invalid JSON (${msg}).`,
      );
    }
    if (!isRecord(parsed)) {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: expected a JSON object.`,
      );
    }
    const id = assertNonEmptyString(parsed, "id", lineNumber);
    if (seenIds.has(id)) {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: duplicate id '${id}'.`,
      );
    }
    seenIds.add(id);

    const kind = assertNonEmptyString(parsed, "kind", lineNumber);
    if (!VALID_KINDS.has(kind)) {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: invalid kind '${kind}'.`,
      );
    }
    const heldOut = parsed["held_out"];
    if (typeof heldOut !== "boolean") {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: 'held_out' must be a boolean.`,
      );
    }
    const input = assertNonEmptyString(parsed, "input", lineNumber);
    const context = assertNonEmptyString(parsed, "context", lineNumber);
    const notes = assertNonEmptyString(parsed, "notes", lineNumber);

    const expected = parsed["expected"];
    if (typeof expected !== "string") {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: 'expected' must be a string.`,
      );
    }
    const trimmedExpected = expected.trim();
    if (
      trimmedExpected.length > 0 &&
      !ALLOWED_CATEGORY_CODES.has(trimmedExpected)
    ) {
      throw new Error(
        `golden/cases.jsonl line ${lineNumber}: invalid expected code '${trimmedExpected}'.`,
      );
    }

    cases.push({
      id,
      kind: kind as GoldenCase["kind"],
      held_out: heldOut,
      input,
      context,
      expected,
      notes,
    });
  }

  return cases;
}

export interface CategoryCheckResult {
  pass: boolean;
  extracted: string | null;
  reason:
    | "matched"
    | "mismatch"
    | "blank_expected"
    | "missing_category_label"
    | "ambiguous";
}

/**
 * Extracts the chosen category code deterministically without falling for earlier
 * ruled-out codes or echoed transaction amounts.
 * Accepts either:
 *   1. A standalone 4-digit allowed code (e.g. "5100"), OR
 *   2. An explicit labelled choice (e.g. "Suggested category: 5100 Courier & COD Fees").
 * Rejects ambiguous clauses containing multiple distinct allowed codes (e.g. "5100 or 5300").
 */
export function checkCategoryCodeExact(
  output: string,
  expectedCode: string,
): CategoryCheckResult {
  const trimmedExpected = expectedCode.trim();
  if (!trimmedExpected) {
    return { pass: false, extracted: null, reason: "blank_expected" };
  }
  const trimmedOutput = output.trim();
  if (ALLOWED_CATEGORY_CODES.has(trimmedOutput)) {
    return {
      pass: trimmedOutput === trimmedExpected,
      extracted: trimmedOutput,
      reason: trimmedOutput === trimmedExpected ? "matched" : "mismatch",
    };
  }

  const labelMatches = Array.from(trimmedOutput.matchAll(LABELLED_CATEGORY_RE));
  if (labelMatches.length === 0) {
    return { pass: false, extracted: null, reason: "missing_category_label" };
  }

  // Use the last explicit category/code label so any earlier discussion doesn't override the final choice.
  const finalClause = labelMatches[labelMatches.length - 1]?.[1] ?? "";
  const codesInClause = Array.from(
    new Set(Array.from(finalClause.matchAll(ALLOWED_CODE_RE), (m) => m[1])),
  );

  if (codesInClause.length === 0) {
    return { pass: false, extracted: null, reason: "missing_category_label" };
  }
  if (codesInClause.length > 1) {
    return { pass: false, extracted: null, reason: "ambiguous" };
  }

  const extracted = codesInClause[0];
  if (!extracted) {
    return { pass: false, extracted: null, reason: "missing_category_label" };
  }
  return {
    pass: extracted === trimmedExpected,
    extracted,
    reason: extracted === trimmedExpected ? "matched" : "mismatch",
  };
}

// ---------------------------------------------------------------------------
// Real Promptfoo JSON output parser & error-separated reporter (zero side effects)
// ---------------------------------------------------------------------------

export type EvalSplit = "tuning" | "held_out";

export type ErrorCategory =
  | "none"
  | "provider_error"
  | "parsing_error"
  | "accounting_error";

export type JudgeGrade = "sound" | "weak" | "wrong" | "error" | "not_run";

export interface PromptfooComponentResult {
  pass?: boolean;
  score?: number;
  reason?: string;
  assertion?: {
    type?: string;
    metric?: string;
  };
}

export interface PromptfooResultRow {
  provider?: string | { id?: string; label?: string };
  vars?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  response?: {
    output?: unknown;
    error?: string;
    tokenUsage?: {
      prompt?: number;
      completion?: number;
      total?: number;
    };
    cost?: number;
  };
  error?: string;
  cost?: number;
  gradingResult?: {
    componentResults?: PromptfooComponentResult[];
  };
}

export interface PromptfooEvalFile {
  results?: {
    results?: PromptfooResultRow[];
  };
}

export interface EvaluatedCaseSummary {
  split: EvalSplit;
  provider: string;
  caseId: string;
  kind: GoldenCase["kind"];
  expected: string;
  extracted: string | null;
  codePassed: boolean;
  errorCategory: ErrorCategory;
  errorDetail: string;
  judgeGrade: JudgeGrade;
  judgeScore: number | null;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
}

export interface ProviderSplitSummary {
  provider: string;
  split: EvalSplit;
  totalCases: number;
  codePassed: number;
  providerErrors: number;
  parsingErrors: number;
  accountingErrors: number;
  judgeSound: number;
  judgeWeak: number;
  judgeWrong: number;
  judgeErrors: number;
  judgeNotRun: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: number;
  avgCostPerJobUsd: number;
}

export interface ParsedEvalReport {
  splits: ProviderSplitSummary[];
  failedCases: EvaluatedCaseSummary[];
  allCases: EvaluatedCaseSummary[];
}

function resolveProviderLabel(raw: PromptfooResultRow["provider"]): string {
  if (typeof raw === "string" && raw.trim().length > 0) {
    return raw.trim();
  }
  if (isRecord(raw)) {
    const label = raw["label"];
    if (typeof label === "string" && label.trim().length > 0) {
      return label.trim();
    }
    const id = raw["id"];
    if (typeof id === "string" && id.trim().length > 0) {
      return id.trim();
    }
  }
  return "unknown-provider";
}

function extractJudgeResult(
  row: PromptfooResultRow,
  hadProviderError: boolean,
): { grade: JudgeGrade; score: number | null } {
  if (hadProviderError) {
    return { grade: "not_run", score: null };
  }
  const components = row.gradingResult?.componentResults ?? [];
  const judgeComponent = components.find(
    (c) =>
      c.assertion?.metric === "reason_quality" ||
      c.assertion?.type === "llm-rubric",
  );
  if (!judgeComponent) {
    return { grade: "not_run", score: null };
  }
  const score = judgeComponent.score;
  if (typeof score !== "number" || !Number.isFinite(score)) {
    return { grade: "error", score: null };
  }
  if (score >= 1) {
    return { grade: "sound", score: 1 };
  }
  if (score >= 0.5) {
    return { grade: "weak", score: 0.5 };
  }
  if (score >= 0) {
    return { grade: "wrong", score: 0 };
  }
  return { grade: "error", score: null };
}

function safeNonNegativeNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : 0;
}

/**
 * Classifies one Promptfoo result row into EXACT code score, SEPARATE LLM judge grade,
 * and distinct error category (`provider_error` vs. `parsing_error` vs. `accounting_error`).
 */
export function classifyPromptfooRow(
  row: PromptfooResultRow,
  goldenCase: GoldenCase,
  split: EvalSplit,
): EvaluatedCaseSummary {
  const provider = resolveProviderLabel(row.provider);
  const inputTokens = safeNonNegativeNumber(row.response?.tokenUsage?.prompt);
  const outputTokens = safeNonNegativeNumber(
    row.response?.tokenUsage?.completion,
  );
  const costUsd = safeNonNegativeNumber(row.cost ?? row.response?.cost);

  const rawProviderError =
    typeof row.error === "string" && row.error.trim().length > 0
      ? row.error.trim()
      : typeof row.response?.error === "string" &&
          row.response.error.trim().length > 0
        ? row.response.error.trim()
        : "";

  if (rawProviderError) {
    return {
      split,
      provider,
      caseId: goldenCase.id,
      kind: goldenCase.kind,
      expected: goldenCase.expected,
      extracted: null,
      codePassed: false,
      errorCategory: "provider_error",
      errorDetail: rawProviderError,
      judgeGrade: "not_run",
      judgeScore: null,
      inputTokens,
      outputTokens,
      costUsd,
    };
  }

  const outputText =
    typeof row.response?.output === "string" ? row.response.output : "";
  const codeCheck = checkCategoryCodeExact(outputText, goldenCase.expected);
  const judge = extractJudgeResult(row, false);

  let errorCategory: ErrorCategory = "none";
  let errorDetail = "";
  if (!codeCheck.pass) {
    if (
      codeCheck.reason === "missing_category_label" ||
      codeCheck.reason === "ambiguous" ||
      codeCheck.reason === "blank_expected"
    ) {
      errorCategory = "parsing_error";
      errorDetail = codeCheck.reason;
    } else {
      errorCategory = "accounting_error";
      errorDetail = `expected ${goldenCase.expected}, got ${codeCheck.extracted ?? "none"}`;
    }
  }

  return {
    split,
    provider,
    caseId: goldenCase.id,
    kind: goldenCase.kind,
    expected: goldenCase.expected,
    extracted: codeCheck.extracted,
    codePassed: codeCheck.pass,
    errorCategory,
    errorDetail,
    judgeGrade: judge.grade,
    judgeScore: judge.score,
    inputTokens,
    outputTokens,
    costUsd,
  };
}

/**
 * Summarizes real Promptfoo tuning and held-out JSON output files while strictly enforcing
 * the 15-tuning / 5-held-out separation and keeping exact-code vs. judge scores separate.
 */
export function summarizePromptfooResults(
  goldenCases: ReadonlyArray<GoldenCase>,
  tuningFile?: PromptfooEvalFile,
  heldOutFile?: PromptfooEvalFile,
): ParsedEvalReport {
  const byId = new Map<string, GoldenCase>(goldenCases.map((c) => [c.id, c]));
  const allCases: EvaluatedCaseSummary[] = [];

  const processSplit = (
    file: PromptfooEvalFile | undefined,
    split: EvalSplit,
  ): void => {
    if (!file) {
      return;
    }
    const rows = file.results?.results;
    if (!Array.isArray(rows)) {
      throw new Error(
        `Invalid Promptfoo JSON for '${split}' split: expected results.results array.`,
      );
    }
    const seen = new Set<string>();
    for (const row of rows) {
      const rawId = row.vars?.["id"] ?? row.metadata?.["id"];
      if (typeof rawId !== "string" || !byId.has(rawId)) {
        throw new Error(
          `Unknown case id '${String(rawId)}' in '${split}' evaluation output.`,
        );
      }
      const goldenCase = byId.get(rawId);
      if (!goldenCase) {
        continue;
      }
      const expectsHeldOut = split === "held_out";
      if (goldenCase.held_out !== expectsHeldOut) {
        throw new Error(
          `Split leakage detected: case '${goldenCase.id}' (held_out=${goldenCase.held_out}) appeared in '${split}' results.`,
        );
      }
      const provider = resolveProviderLabel(row.provider);
      const key = `${provider}::${goldenCase.id}`;
      if (seen.has(key)) {
        throw new Error(
          `Duplicate result for provider '${provider}' and case '${goldenCase.id}' in '${split}' split.`,
        );
      }
      seen.add(key);
      allCases.push(classifyPromptfooRow(row, goldenCase, split));
    }
  };

  processSplit(tuningFile, "tuning");
  processSplit(heldOutFile, "held_out");

  const grouped = new Map<string, ProviderSplitSummary>();
  for (const item of allCases) {
    const key = `${item.provider}::${item.split}`;
    let bucket = grouped.get(key);
    if (!bucket) {
      bucket = {
        provider: item.provider,
        split: item.split,
        totalCases: 0,
        codePassed: 0,
        providerErrors: 0,
        parsingErrors: 0,
        accountingErrors: 0,
        judgeSound: 0,
        judgeWeak: 0,
        judgeWrong: 0,
        judgeErrors: 0,
        judgeNotRun: 0,
        totalInputTokens: 0,
        totalOutputTokens: 0,
        totalCostUsd: 0,
        avgCostPerJobUsd: 0,
      };
      grouped.set(key, bucket);
    }
    bucket.totalCases += 1;
    if (item.codePassed) bucket.codePassed += 1;
    if (item.errorCategory === "provider_error") bucket.providerErrors += 1;
    if (item.errorCategory === "parsing_error") bucket.parsingErrors += 1;
    if (item.errorCategory === "accounting_error") bucket.accountingErrors += 1;
    if (item.judgeGrade === "sound") bucket.judgeSound += 1;
    if (item.judgeGrade === "weak") bucket.judgeWeak += 1;
    if (item.judgeGrade === "wrong") bucket.judgeWrong += 1;
    if (item.judgeGrade === "error") bucket.judgeErrors += 1;
    if (item.judgeGrade === "not_run") bucket.judgeNotRun += 1;
    bucket.totalInputTokens += item.inputTokens;
    bucket.totalOutputTokens += item.outputTokens;
    bucket.totalCostUsd = Number((bucket.totalCostUsd + item.costUsd).toFixed(12));
  }

  const splits = Array.from(grouped.values()).map((bucket) => ({
    ...bucket,
    avgCostPerJobUsd:
      bucket.totalCases > 0
        ? Number((bucket.totalCostUsd / bucket.totalCases).toFixed(12))
        : 0,
  }));

  const failedCases = allCases.filter((item) => !item.codePassed);
  return { splits, failedCases, allCases };
}

function escapeCell(value: string): string {
  return value.replaceAll("|", "\\|").replaceAll(/\r?\n/g, " ");
}

export function renderPromptfooResultsSection(
  summary: ParsedEvalReport,
): string {
  const splitRows = summary.splits.map((s) => {
    const codePct =
      s.totalCases > 0 ? ((s.codePassed / s.totalCases) * 100).toFixed(1) : "0.0";
    const judgeGraded = s.judgeSound + s.judgeWeak + s.judgeWrong;
    const judgeText =
      judgeGraded > 0
        ? `${s.judgeSound}/${judgeGraded} sound (${s.judgeWeak} weak, ${s.judgeWrong} wrong, ${s.judgeErrors} err)`
        : s.judgeErrors > 0
          ? `${s.judgeErrors} judge err`
          : "*Not run*";
    return `| ${escapeCell(s.provider)} | \`${s.split}\` | **${s.codePassed}/${s.totalCases}** (${codePct}%) | ${judgeText} | ${s.providerErrors} | ${s.parsingErrors} | ${s.accountingErrors} | ${s.totalInputTokens} / ${s.totalOutputTokens} | $${s.totalCostUsd.toFixed(6)} | $${s.avgCostPerJobUsd.toFixed(6)} |`;
  });

  const failureRows = summary.failedCases.map(
    (f) =>
      `| ${f.caseId} | \`${f.split}\` | ${escapeCell(f.provider)} | \`${f.expected || "(blank)"}\` | \`${f.extracted ?? "none"}\` | \`${f.errorCategory}\` | ${f.inputTokens} / ${f.outputTokens} | $${f.costUsd.toFixed(6)} | ${escapeCell(f.errorDetail)} |`,
  );

  const failuresBlock =
    failureRows.length > 0
      ? `### Failed Cases (Separate Provider / Parsing vs. Accounting Errors)

| Case | Split | Provider | Expected | Extracted | Error Type | Tokens (in/out) | Cost | Detail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${failureRows.join("\n")}`
      : "### Failed Cases\n\n*No failed cases in the provided evaluation output.*";

  return `## 5. Evaluation Output Summary (Code Check Separate from LLM Judge)

| Provider | Split | Exact Code Score | LLM Judge (\`reason_quality\`) | Provider Err | Parsing Err | Accounting Err | Tokens (in/out) | Total Cost | Cost / Job |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${splitRows.join("\n")}

${failuresBlock}`;
}

function formatUsd(value: number, decimals: number): string {
  return `$${value.toFixed(decimals)}`;
}

export interface GenerateReportOptions {
  baseDir?: string;
  tuningResultsPath?: string;
  heldOutResultsPath?: string;
}

export function generateEvalReport(options: GenerateReportOptions = {}): {
  counts: {
    total: number;
    common: number;
    awkward: number;
    costly: number;
    heldOut: number;
    tuning: number;
    expectedFilled: number;
  };
  sonnetJobUsd: number;
  haikuJobUsd: number;
  reportPath: string;
  usedRealResults: boolean;
} {
  const baseDir = options.baseDir ?? import.meta.dirname;
  const casesPath = resolve(baseDir, "golden", "cases.jsonl");
  const tracePath = resolve(baseDir, "trace.json");
  const reportPath = resolve(baseDir, "eval-report.md");

  const cases = loadGoldenCases(casesPath);
  const trace = JSON.parse(readFileSync(tracePath, "utf-8")) as {
    mode: string;
    totalInputTokens: number;
    totalOutputTokens: number;
    totalCostUsd: number;
    entries: Array<{
      turn: number;
      inputTokens: number;
      outputTokens: number;
      modelStopReason: string;
    }>;
  };

  const tuningFile = options.tuningResultsPath
    ? (JSON.parse(
        readFileSync(options.tuningResultsPath, "utf-8"),
      ) as PromptfooEvalFile)
    : undefined;
  const heldOutFile = options.heldOutResultsPath
    ? (JSON.parse(
        readFileSync(options.heldOutResultsPath, "utf-8"),
      ) as PromptfooEvalFile)
    : undefined;
  const usedRealResults = Boolean(tuningFile || heldOutFile);

  const counts = {
    total: cases.length,
    common: cases.filter((c) => c.kind === "common").length,
    awkward: cases.filter((c) => c.kind === "awkward").length,
    costly: cases.filter((c) => c.kind === "costly").length,
    heldOut: cases.filter((c) => c.held_out).length,
    tuning: cases.filter((c) => !c.held_out).length,
    expectedFilled: cases.filter((c) => c.expected.trim().length > 0).length,
  };

  const turnCosts = trace.entries.map((e) => ({
    ...e,
    sonnet: computeModelCostUsd(e.inputTokens, e.outputTokens, SONNET_REFERENCE),
    haiku: computeModelCostUsd(e.inputTokens, e.outputTokens, HAIKU_REFERENCE),
  }));

  const sonnetJobUsd = computeModelCostUsd(
    trace.totalInputTokens,
    trace.totalOutputTokens,
    SONNET_REFERENCE,
  );
  const haikuJobUsd = computeModelCostUsd(
    trace.totalInputTokens,
    trace.totalOutputTokens,
    HAIKU_REFERENCE,
  );

  // Use 7 decimal places for Haiku when sub-microdollar precision exists so Turn 1 + Turn 2 = Total visibly.
  const haikuDecimals =
    turnCosts.some(
      (t) => Math.abs(t.haiku * 1e6 - Math.round(t.haiku * 1e6)) > 1e-6,
    ) || Math.abs(haikuJobUsd * 1e6 - Math.round(haikuJobUsd * 1e6)) > 1e-6
      ? 7
      : 6;

  const sonnetTurnRows = turnCosts.map(
    (t) =>
      `| Turn ${t.turn} (${t.modelStopReason}) | ${t.inputTokens} | ${t.outputTokens} | ${formatUsd(t.sonnet, 6)} | ${formatUsd(t.haiku, haikuDecimals)} |`,
  );

  const ratio =
    haikuJobUsd > 0 ? (sonnetJobUsd / haikuJobUsd).toFixed(1) : "n/a";

  const resultsSection = usedRealResults
    ? renderPromptfooResultsSection(
        summarizePromptfooResults(cases, tuningFile, heldOutFile),
      )
    : `## 5. Live Model Scores & Failures (DEFERRED — \$0)

| Model | Tuning Score (15 cases) | Held-Out Score (5 cases) | LLM Judge (\`reason_quality\`) | Provider / Parsing / Accounting Err | Status |
| --- | --- | --- | --- | --- | --- |
| ${SONNET_REFERENCE.label} | *Not run* | *Not run* | *Not run* | *Not run* | **DEFERRED (\$0 — no API key)** |
| ${HAIKU_REFERENCE.label} | *Not run* | *Not run* | *Not run* | *Not run* | **DEFERRED (\$0 — no API key)** |`;

  const bannerText = usedRealResults
    ? `> **Evaluation status:** Section 5 below was generated from actual Promptfoo JSON output (exact code checks scored separately from the LLM judge; provider, parsing, and accounting errors reported separately).`
    : `> **Honest status:** **Live 2-model API evaluation and LLM-as-judge runs are DEFERRED** under the strict **\$0** budget (no API key configured, no Promptfoo network run performed, zero fake scores invented). This report records verified golden-set structure and **exact reference cost calculations** applied to Step 2's saved \`trace.json\` (\`mode: "${trace.mode}"\`).`;

  const report = `# Evaluation Report: \`tiny-worker\` (Step 6 — Offline / \$0 Reference)

${bannerText}

## 1. Golden Set Summary (\`golden/cases.jsonl\`)

| Metric | Count | Requirement |
| --- | --- | --- |
| Total cases | **${counts.total}** | 20 |
| Common / Awkward / Costly | **${counts.common} / ${counts.awkward} / ${counts.costly}** | 15 / 3 / 2 |
| Tuning set (\`held_out: false\`) | **${counts.tuning}** | 15 |
| Held-out set (\`held_out: true\`) | **${counts.heldOut}** | 5 |
| \`expected\` answers filled by founder (draft) | **${counts.expectedFilled} of ${counts.total}** | Expert review still pending |

> **Draft classification notice:** All ${counts.expectedFilled} \`expected\` codes are **founder-reviewed draft classifications** — **NOT** accountant-certified rules.

## 2. Reference Pricing Used (Read ${PRICING_READ_DATE} — Reference Only)

Source: ${PRICING_SOURCE_URL} *(verify current invoice rates before launch; Step 2's frozen \`src/pricing.ts\` remains untouched).*

| Model | Input (\$/1M) | Output (\$/1M) | Cache Read (\$/1M) |
| --- | --- | --- | --- |
| ${SONNET_REFERENCE.label} | \$${SONNET_REFERENCE.inputPerMillionUsd.toFixed(2)} | \$${SONNET_REFERENCE.outputPerMillionUsd.toFixed(2)} | \$${SONNET_REFERENCE.cacheReadPerMillionUsd.toFixed(2)} |
| ${HAIKU_REFERENCE.label} | \$${HAIKU_REFERENCE.inputPerMillionUsd.toFixed(2)} | \$${HAIKU_REFERENCE.outputPerMillionUsd.toFixed(2)} | \$${HAIKU_REFERENCE.cacheReadPerMillionUsd.toFixed(2)} |

> **Step 2 vs. Step 6 rate-card note:** Step 2's frozen \`trace.json\` records \`totalCostUsd: $${trace.totalCostUsd.toFixed(6)}\` using Step 2's illustrative \`$3.00 / $15.00\` per 1M rates. Step 6 applies Anthropic's dated published rates (\`$2.00 / $10.00\` Sonnet, \`$0.10 / $0.50\` Haiku) to the **same** ${trace.totalInputTokens} input / ${trace.totalOutputTokens} output tokens. Both arithmetic totals are exact on their respective rate cards; do not mix them when presenting Defence 1.

## 3. Worked-Out Cost Comparison on Step 2's Saved \`trace.json\`

Tokens from \`trace.json\` (\`${trace.mode}\`): **${trace.totalInputTokens} input / ${trace.totalOutputTokens} output**.

| Call | Input tokens | Output tokens | Sonnet ref cost | Haiku ref cost |
| --- | --- | --- | --- | --- |
${sonnetTurnRows.join("\n")}
| **Total per job** | **${trace.totalInputTokens}** | **${trace.totalOutputTokens}** | **${formatUsd(sonnetJobUsd, 6)}** | **${formatUsd(haikuJobUsd, haikuDecimals)}** |

- **Per-token cost ratio (unrounded math):** Sonnet reference is **${ratio}×** Haiku reference for the same token count.
- **20-job reference eval cost (excluding judge calls):** Sonnet ≈ **${formatUsd(sonnetJobUsd * 20, 6)}** · Haiku ≈ **${formatUsd(haikuJobUsd * 20, 6)}**.
- **Illustrative rework sensitivity** *(example math only, NOT measured error rates — if a human accountant spends \$2.00 to catch & fix one wrong categorization):*
  - At 0% error: Sonnet **${formatUsd(computeTotalCostWithReworkUsd(sonnetJobUsd, 0, 2), 6)}** vs. Haiku **${formatUsd(computeTotalCostWithReworkUsd(haikuJobUsd, 0, 2), haikuDecimals)}**.
  - If Haiku missed 5% (1 of 20) more than Sonnet: Haiku effective cost rises by **\$0.10/job** → **${formatUsd(computeTotalCostWithReworkUsd(haikuJobUsd, 0.05, 2), haikuDecimals)}** vs. Sonnet **${formatUsd(computeTotalCostWithReworkUsd(sonnetJobUsd, 0, 2), 6)}** (*illustrates why accuracy / cost per successful job matters more than token price alone!*).

## 4. Known Chart-of-Accounts Limitations (Frozen Step 2 Demo CoA)

Step 2's frozen \`src/tools.ts\` contains only 8 demo codes (\`4000\`, \`1200\`, \`5000\`, \`5100\`, \`5200\`, \`5300\`, \`5400\`, \`5999\`) and defines \`5999\` as **\`Uncategorized Expense\` (\`type: "expense"\`)**. No new account codes were invented in Step 6 to keep Step 2 frozen. As a result:

- **\`GC-18\` (held-out awkward, \`7,450.00 CR\`):** Net **credit inflow**, not an expense. \`5999\` is strictly a demo review placeholder; production needs a neutral \`Needs Human Review\` suspense account.
- **\`GC-19\` (costly, \`ATM CASH WITHDRAWAL SELF 15,000.00 DR\`):** Owner-drawings risk; **NOT** a confirmed business expense. Production needs an equity \`Owner Drawings\` account / neutral review suspense account.
- **\`GC-20\` (held-out costly, \`FAMILY SCHOOL FEE TRANSFER 18,500.00 DR\`):** 100% personal expenditure (Income Tax Ordinance 2001 §21(h) — disallowed deduction). \`5999\` is strictly a demo review placeholder; production **must** route this to equity \`Owner Drawings / Personal\`, never deductible expense.
- **\`GC-17\` (awkward, shared home electricity):** Mixed personal/business utility requiring apportionment; personal portion must never remain in deductible expense.
- **\`GC-06\` (common, \`1200\`):** Valid only under the accrual precondition stated in \`context\` (gross payout clearing an already-booked \`DR 1200 / CR 4000\` receivable).
- **Cash-basis simplifications (\`GC-04\`, \`GC-05\`, \`GC-07\`, \`GC-11\`):** No Inventory asset, Deferred Revenue liability, or contra-revenue accounts exist in the frozen 8-code demo CoA.

${resultsSection}

## 6. How to Run Live Later (Once Approved)

1. Have a qualified accounting expert verify/revise the 20 founder-draft \`expected\` codes in \`golden/cases.jsonl\` (and expand the CoA outside frozen Step 2 to add equity \`Owner Drawings\` and neutral \`Needs Human Review\` accounts before real customer use).
2. Configure an approved API workspace with a hard monthly spending limit (\`ANTHROPIC_API_KEY\` in git-ignored \`.env\`).
3. Replace \`createPlaceholderAnthropicClient\` in \`provider.ts\` with a real client call (never log keys).
4. Run Promptfoo **separately** so held-out cases stay isolated during prompt tuning:
   - Tuning (15 cases): \`npx promptfoo eval -c promptfooconfig.yaml -o tuning-results.json\`
   - Held-out (5 cases): \`npx promptfoo eval -c promptfooconfig.heldout.yaml -o heldout-results.json\`
5. Generate the real report with error-type separation:
   - \`node --experimental-strip-types eval-runner.ts --tuning-results tuning-results.json --heldout-results heldout-results.json\`
6. Record measured scores, failures, held-out results, quality bar, and final model choice in \`NOTES.md\` and \`venture/docs/decision-log.md\`.
`;

  writeFileSync(reportPath, report, "utf-8");
  return { counts, sonnetJobUsd, haikuJobUsd, reportPath, usedRealResults };
}

function parseCliFlag(args: ReadonlyArray<string>, flag: string): string | undefined {
  const index = args.indexOf(flag);
  if (index === -1) {
    return undefined;
  }
  const value = args[index + 1];
  if (!value || value.startsWith("--")) {
    throw new Error(`Flag '${flag}' requires a file path argument.`);
  }
  return resolve(value);
}

const cliArgv = (globalThis as { process?: { argv?: string[] } }).process
  ?.argv;
const isMain =
  typeof cliArgv?.[1] === "string" &&
  resolve(cliArgv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const args = cliArgv?.slice(2) ?? [];
  const tuningResultsPath = parseCliFlag(args, "--tuning-results");
  const heldOutResultsPath = parseCliFlag(args, "--heldout-results");
  const result = generateEvalReport({ tuningResultsPath, heldOutResultsPath });
  console.log(
    `GOLDEN_CASES=${result.counts.total} (common=${result.counts.common}, awkward=${result.counts.awkward}, costly=${result.counts.costly}, heldOut=${result.counts.heldOut}, filled=${result.counts.expectedFilled})`,
  );
  console.log(`USED_REAL_RESULTS=${result.usedRealResults}`);
  console.log(`SONNET_JOB_USD=${result.sonnetJobUsd.toFixed(6)}`);
  console.log(`HAIKU_JOB_USD=${result.haikuJobUsd.toFixed(7)}`);
  console.log(`REPORT_WRITTEN=${result.reportPath}`);
}
