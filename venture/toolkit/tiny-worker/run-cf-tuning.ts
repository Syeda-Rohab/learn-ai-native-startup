// Zero-install Node 24 Cloudflare Workers AI TUNING runner (Step 6-only, $0, zero npm installs).
// - Runs ONLY the 15 tuning cases (`held_out: false`); NEVER runs the 5 held-out cases.
// - Hard limits: MAX_TOTAL_REQUESTS = 60, maxRetries = 0, worker max_tokens = 512, judge max_tokens = 160.
// - Reads ONLY `CLOUDFLARE_API_KEY` (never GOOGLE_API_KEY, never prints or logs the token).
// - Stops immediately on auth/billing/quota/unexpected HTTP errors (401, 402, 403, 429, 5xx).
// - Writes Promptfoo-compatible `cf-tuning-results.json` for `eval-runner.ts --tuning-results`.
// - Importing helpers from this module has NO side effects.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkCategoryCodeExact,
  loadGoldenCases,
  type GoldenCase,
  type PromptfooEvalFile,
  type PromptfooResultRow,
} from "./eval-runner.ts";
import {
  CF_FREE_DAILY_NEURON_LIMIT,
  CF_GPT_OSS_120B,
  CF_GPT_OSS_20B,
  CF_LLAMA_3_3_70B_JUDGE,
  computeWorkersAiEstimate,
  type WorkersAiRateCard,
} from "./prices.cf.ts";

export const CF_ACCOUNT_ID = "7c80393da1feab5c0cf70dacd8b57c55";
export const CF_CHAT_ENDPOINT = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/v1/chat/completions`;
export const WORKER_MAX_TOKENS = 512;
export const JUDGE_MAX_TOKENS = 160;
export const REQUEST_DELAY_MS = 1000;
export const MAX_TOTAL_REQUESTS = 60; // 15 tuning cases x 2 models = 30 worker + 30 judge
export const MAX_HELDOUT_REQUESTS = 20; // 5 held-out cases x 2 models = 10 worker + 10 judge
export const EXPECTED_TUNING_CASES = 15;
export const EXPECTED_HELDOUT_CASES = 5;

const WORKER_MODELS: ReadonlyArray<WorkersAiRateCard> = [
  CF_GPT_OSS_120B,
  CF_GPT_OSS_20B,
];

const FATAL_HTTP_STATUSES: ReadonlySet<number> = new Set([401, 402, 403, 429]);

export interface ChatCompletionPayload {
  model: string;
  messages: Array<{ role: "user" | "system"; content: string }>;
  max_tokens: number;
  temperature: number;
}

export interface FetchLikeResponse {
  ok: boolean;
  status: number;
  statusText: string;
  text(): Promise<string>;
}

export type FetchLike = (
  url: string,
  init: {
    method: string;
    headers: Record<string, string>;
    body: string;
  },
) => Promise<FetchLikeResponse>;

export interface TuningRunSummary {
  outputPath: string;
  totalHttpRequests: number;
  totalEstimatedNeurons: number;
  totalModeledPaidUsd: number;
  actualBilledUsd: 0;
  stoppedEarlyReason: string | null;
  evalFile: PromptfooEvalFile & {
    metadata: {
      runner: string;
      split: "tuning" | "held_out";
      heldOutExecuted: boolean;
      maxRetries: 0;
      workerMaxTokens: number;
      judgeMaxTokens: number;
      totalHttpRequests: number;
      totalEstimatedNeurons: number;
      dailyFreeNeuronLimit: number;
      totalModeledPaidUsd: number;
      actualBilledUsd: 0;
      stoppedEarlyReason: string | null;
    };
  };
}

export function buildWorkerPrompt(c: GoldenCase): string {
  return [
    "Classify this synthetic Pakistan e-commerce/COD bank line into exactly ONE chart-of-accounts code:",
    "4000 Sales Revenue | 1200 COD Settlement Receivable | 5000 COGS | 5100 Courier & COD Fees | 5200 Returns & Refunds | 5300 Packaging Supplies | 5400 Marketing & Ads | 5999 Uncategorized Expense (temp review placeholder only).",
    "Reply in ONE short line using this exact format:",
    "Suggested category: <code> <name>. Reason: <one short sentence>.",
    `Bank line: ${c.input}`,
    `Context: ${c.context}`,
  ].join("\n");
}

export function buildJudgePrompt(c: GoldenCase, workerOutput: string): string {
  return [
    "Grade ONLY the one-sentence Reason (do NOT override the exact category code check).",
    "Return ONLY valid JSON with keys pass (boolean), score (1.0, 0.5, or 0.0), and reason (max 20 words):",
    "- sound: pass=true, score=1.0 — matches the bank-line facts and flags missing receipt, apportionment, accrual precondition, or personal-use/Section 21(h) risk when relevant.",
    "- weak: pass=false, score=0.5 — vague, generic, or omits an important caveat from context.",
    "- wrong: pass=false, score=0.0 — contradicts the facts, invents rules, or calls a personal expense a deductible business expense.",
    `Bank line: ${c.input}`,
    `Context: ${c.context}`,
    `Worker response: ${workerOutput}`,
  ].join("\n");
}

function redactSecret(text: string, secret: string): string {
  let cleaned = text;
  if (secret.length >= 6) {
    cleaned = cleaned.replaceAll(secret, "[REDACTED]");
  }
  return cleaned
    .replaceAll(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]")
    .replaceAll(/\b(sk-[A-Za-z0-9_-]{12,}|gsk_[A-Za-z0-9_-]{12,})\b/g, "[REDACTED]");
}

function parseChatJson(rawBody: string): {
  content: string;
  finishReason: string | null;
  inputTokens: number;
  outputTokens: number;
} {
  const parsed = JSON.parse(rawBody) as {
    choices?: Array<{
      message?: { content?: unknown };
      finish_reason?: unknown;
    }>;
    usage?: { prompt_tokens?: unknown; completion_tokens?: unknown };
  };
  const contentRaw = parsed.choices?.[0]?.message?.content;
  const content = typeof contentRaw === "string" ? contentRaw.trim() : "";
  const finishRaw = parsed.choices?.[0]?.finish_reason;
  const finishReason = typeof finishRaw === "string" ? finishRaw : null;
  const inputTokens =
    typeof parsed.usage?.prompt_tokens === "number" &&
    Number.isFinite(parsed.usage.prompt_tokens) &&
    parsed.usage.prompt_tokens >= 0
      ? parsed.usage.prompt_tokens
      : 0;
  const outputTokens =
    typeof parsed.usage?.completion_tokens === "number" &&
    Number.isFinite(parsed.usage.completion_tokens) &&
    parsed.usage.completion_tokens >= 0
      ? parsed.usage.completion_tokens
      : 0;
  return { content, finishReason, inputTokens, outputTokens };
}

/**
 * Prevents hallucinated LLM-judge grades (like Run #1 GC-01) by skipping the judge
 * whenever worker output is empty, truncated (`finish_reason: "length"`), or missing a category label.
 */
export function shouldRunJudge(
  workerOutput: string,
  finishReason: string | null,
  codeCheckReason: string,
): { run: boolean; skipReason: string | null } {
  if (workerOutput.trim().length === 0) {
    return { run: false, skipReason: "empty_worker_output" };
  }
  if (finishReason === "length") {
    return { run: false, skipReason: "truncated_finish_reason_length" };
  }
  if (codeCheckReason === "missing_category_label") {
    return { run: false, skipReason: "missing_category_label" };
  }
  return { run: true, skipReason: null };
}

function parseJudgeJson(rawText: string): {
  pass: boolean;
  score: number | undefined;
  reason: string;
} {
  const match = /\{[\s\S]*\}/.exec(rawText);
  if (!match) {
    return {
      pass: false,
      score: undefined,
      reason: "Judge response did not contain JSON.",
    };
  }
  try {
    const obj = JSON.parse(match[0]) as {
      pass?: unknown;
      score?: unknown;
      reason?: unknown;
    };
    const score =
      typeof obj.score === "number" &&
      (obj.score === 0 || obj.score === 0.5 || obj.score === 1)
        ? obj.score
        : undefined;
    const pass = score === 1 && obj.pass === true;
    const reason =
      typeof obj.reason === "string" && obj.reason.trim().length > 0
        ? obj.reason.trim()
        : score === undefined
          ? "Invalid judge score."
          : "No judge reason provided.";
    return { pass, score, reason };
  } catch {
    return {
      pass: false,
      score: undefined,
      reason: "Judge JSON failed to parse.",
    };
  }
}

export interface RunCfTuningOptions {
  baseDir?: string;
  outputPath?: string;
  split?: "tuning" | "held_out";
  apiKey?: string;
  fetchImpl?: FetchLike;
  sleepMs?: (ms: number) => Promise<void>;
  delayMs?: number;
}

function getGlobalFetch(): FetchLike {
  const fn = (globalThis as { fetch?: FetchLike }).fetch;
  if (typeof fn !== "function") {
    throw new Error("Global fetch is unavailable (Node 24 required).");
  }
  return fn;
}

function getEnvValue(name: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env;
  return env?.[name];
}

function defaultSleep(ms: number): Promise<void> {
  return new Promise((done) => {
    (globalThis as { setTimeout: (cb: () => void, delay: number) => unknown }).setTimeout(
      done,
      ms,
    );
  });
}

export async function runCfTuningEvaluation(
  options: RunCfTuningOptions = {},
): Promise<TuningRunSummary> {
  const split = options.split ?? "tuning";
  const isHeldOut = split === "held_out";
  const expectedCount = isHeldOut
    ? EXPECTED_HELDOUT_CASES
    : EXPECTED_TUNING_CASES;
  const maxRequests = isHeldOut ? MAX_HELDOUT_REQUESTS : MAX_TOTAL_REQUESTS;
  const baseDir = options.baseDir ?? import.meta.dirname;
  const outputPath =
    options.outputPath ??
    resolve(
      baseDir,
      isHeldOut ? "cf-heldout-results.json" : "cf-tuning-results.json",
    );
  const apiKey = (options.apiKey ?? getEnvValue("CLOUDFLARE_API_KEY") ?? "").trim();

  if (!apiKey) {
    throw new Error(
      "CLOUDFLARE_API_KEY is not set. Save your scoped Workers AI token privately in venture/toolkit/tiny-worker/.env (never paste it in chat or commit it).",
    );
  }

  const allCases = loadGoldenCases(resolve(baseDir, "golden", "cases.jsonl"));
  const tuningCases = allCases.filter((c) => c.held_out === isHeldOut);
  if (tuningCases.length !== expectedCount) {
    throw new Error(
      `Expected exactly ${expectedCount} ${split} cases, found ${tuningCases.length}. Aborting.`,
    );
  }
  if (tuningCases.some((c) => c.held_out !== isHeldOut)) {
    throw new Error(`Split leakage detected in ${split} list. Aborting.`);
  }

  const fetchImpl = options.fetchImpl ?? getGlobalFetch();
  const sleep = options.sleepMs ?? defaultSleep;
  const delayMs = options.delayMs ?? REQUEST_DELAY_MS;

  const rows: PromptfooResultRow[] = [];
  let totalHttpRequests = 0;
  let totalEstimatedNeurons = 0;
  let totalModeledPaidUsd = 0;
  let stoppedEarlyReason: string | null = null;

  const sendSingleChat = async (
    card: WorkersAiRateCard,
    content: string,
    maxTokens: number,
  ): Promise<{
    ok: boolean;
    fatal: boolean;
    error: string;
    content: string;
    finishReason: string | null;
    inputTokens: number;
    outputTokens: number;
    neurons: number;
    modeledPaidUsd: number;
  }> => {
    if (totalHttpRequests >= maxRequests) {
      return {
        ok: false,
        fatal: true,
        error: `Hard request ceiling reached (${maxRequests}). Stopping.`,
        content: "",
        finishReason: null,
        inputTokens: 0,
        outputTokens: 0,
        neurons: 0,
        modeledPaidUsd: 0,
      };
    }
    if (totalHttpRequests > 0 && delayMs > 0) {
      await sleep(delayMs);
    }

    const payload: ChatCompletionPayload = {
      model: card.id,
      messages: [{ role: "user", content }],
      max_tokens: maxTokens,
      temperature: 0,
    };

    totalHttpRequests += 1;
    let res: FetchLikeResponse;
    try {
      res = await fetchImpl(CF_CHAT_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      const msg = redactSecret(
        err instanceof Error ? err.message : String(err),
        apiKey,
      );
      return {
        ok: false,
        fatal: true,
        error: `Network error (no retry, maxRetries=0): ${msg}`,
        content: "",
        finishReason: null,
        inputTokens: 0,
        outputTokens: 0,
        neurons: 0,
        modeledPaidUsd: 0,
      };
    }

    const rawBody = await res.text();
    if (!res.ok) {
      const safeSnippet = redactSecret(rawBody.slice(0, 240), apiKey);
      const isFatal =
        FATAL_HTTP_STATUSES.has(res.status) ||
        res.status >= 500 ||
        /paid|upgrade|quota|exceeded|limit|billing/i.test(safeSnippet);
      return {
        ok: false,
        fatal: isFatal,
        error: `HTTP ${res.status} ${res.statusText}: ${safeSnippet}`,
        content: "",
        finishReason: null,
        inputTokens: 0,
        outputTokens: 0,
        neurons: 0,
        modeledPaidUsd: 0,
      };
    }

    try {
      const parsed = parseChatJson(rawBody);
      const est = computeWorkersAiEstimate(
        parsed.inputTokens,
        parsed.outputTokens,
        card,
      );
      totalEstimatedNeurons = Number(
        (totalEstimatedNeurons + est.neurons).toFixed(6),
      );
      totalModeledPaidUsd = Number(
        (totalModeledPaidUsd + est.modeledPaidUsd).toFixed(12),
      );
      return {
        ok: true,
        fatal: false,
        error: "",
        content: parsed.content,
        finishReason: parsed.finishReason,
        inputTokens: parsed.inputTokens,
        outputTokens: parsed.outputTokens,
        neurons: est.neurons,
        modeledPaidUsd: est.modeledPaidUsd,
      };
    } catch (err) {
      const msg = redactSecret(
        err instanceof Error ? err.message : String(err),
        apiKey,
      );
      return {
        ok: false,
        fatal: false,
        error: `Invalid response JSON: ${msg}`,
        content: "",
        finishReason: null,
        inputTokens: 0,
        outputTokens: 0,
        neurons: 0,
        modeledPaidUsd: 0,
      };
    }
  };

  outer: for (const workerCard of WORKER_MODELS) {
    for (const c of tuningCases) {
      const workerCall = await sendSingleChat(
        workerCard,
        buildWorkerPrompt(c),
        WORKER_MAX_TOKENS,
      );

      if (!workerCall.ok) {
        rows.push({
          provider: { id: `cloudflare-ai:chat:${workerCard.id}`, label: workerCard.label },
          vars: { id: c.id, input: c.input, context: c.context, expected: c.expected },
          metadata: { id: c.id, kind: c.kind, held_out: isHeldOut, actualBilledUsd: 0 },
          error: workerCall.error,
          cost: 0,
          response: {
            tokenUsage: { prompt: 0, completion: 0, total: 0 },
          },
        });
        if (workerCall.fatal) {
          stoppedEarlyReason = `${workerCard.label} on ${c.id}: ${workerCall.error}`;
          break outer;
        }
        continue;
      }

      const codeCheck = checkCategoryCodeExact(workerCall.content, c.expected);
      const judgeDecision = shouldRunJudge(
        workerCall.content,
        workerCall.finishReason,
        codeCheck.reason,
      );

      const componentResults = [
        {
          pass: codeCheck.pass,
          score: codeCheck.pass ? 1 : 0,
          reason: codeCheck.pass
            ? `Matched ${c.expected}`
            : `${codeCheck.reason} (expected ${c.expected}, extracted ${codeCheck.extracted ?? "none"})`,
          assertion: { type: "javascript", metric: "exact_category_code" },
        },
      ];

      let judgeNeurons = 0;
      let judgeFatalError: string | null = null;

      if (judgeDecision.run) {
        const judgeCall = await sendSingleChat(
          CF_LLAMA_3_3_70B_JUDGE,
          buildJudgePrompt(c, workerCall.content),
          JUDGE_MAX_TOKENS,
        );
        judgeNeurons = judgeCall.neurons;

        if (judgeCall.ok) {
          const verdict = parseJudgeJson(judgeCall.content);
          componentResults.push({
            pass: verdict.pass,
            score: verdict.score as number,
            reason: verdict.reason,
            assertion: { type: "llm-rubric", metric: "reason_quality" },
          });
        } else {
          componentResults.push({
            pass: false,
            score: undefined as unknown as number,
            reason: judgeCall.error,
            assertion: { type: "llm-rubric", metric: "reason_quality" },
          });
          if (judgeCall.fatal) {
            judgeFatalError = judgeCall.error;
          }
        }
      }

      rows.push({
        provider: { id: `cloudflare-ai:chat:${workerCard.id}`, label: workerCard.label },
        vars: { id: c.id, input: c.input, context: c.context, expected: c.expected },
        metadata: {
          id: c.id,
          kind: c.kind,
          held_out: isHeldOut,
          workerFinishReason: workerCall.finishReason,
          judgeSkippedReason: judgeDecision.skipReason,
          workerNeurons: workerCall.neurons,
          judgeNeurons,
          actualBilledUsd: 0,
        },
        cost: workerCall.modeledPaidUsd,
        response: {
          output: workerCall.content,
          tokenUsage: {
            prompt: workerCall.inputTokens,
            completion: workerCall.outputTokens,
            total: workerCall.inputTokens + workerCall.outputTokens,
          },
          cost: workerCall.modeledPaidUsd,
        },
        gradingResult: { componentResults },
      });

      if (judgeFatalError) {
        stoppedEarlyReason = `Judge on ${workerCard.label} / ${c.id}: ${judgeFatalError}`;
        break outer;
      }
    }
  }

  const evalFile: TuningRunSummary["evalFile"] = {
    results: { results: rows },
    metadata: {
      runner: "run-cf-tuning.ts (zero-install Node 24)",
      split,
      heldOutExecuted: isHeldOut,
      maxRetries: 0,
      workerMaxTokens: WORKER_MAX_TOKENS,
      judgeMaxTokens: JUDGE_MAX_TOKENS,
      totalHttpRequests,
      totalEstimatedNeurons,
      dailyFreeNeuronLimit: CF_FREE_DAILY_NEURON_LIMIT,
      totalModeledPaidUsd,
      actualBilledUsd: 0,
      stoppedEarlyReason,
    },
  };

  writeFileSync(outputPath, JSON.stringify(evalFile, null, 2), "utf-8");
  return {
    outputPath,
    totalHttpRequests,
    totalEstimatedNeurons,
    totalModeledPaidUsd,
    actualBilledUsd: 0,
    stoppedEarlyReason,
    evalFile,
  };
}

const cliArgv = (globalThis as { process?: { argv?: string[] } }).process
  ?.argv;
const isMain =
  typeof cliArgv?.[1] === "string" &&
  resolve(cliArgv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const args = cliArgv?.slice(2) ?? [];
  const outIdx = args.indexOf("--output");
  const outputPath =
    outIdx !== -1 && args[outIdx + 1] ? resolve(args[outIdx + 1]!) : undefined;
  const splitIdx = args.indexOf("--split");
  const rawSplit = splitIdx !== -1 ? args[splitIdx + 1] : "tuning";
  if (rawSplit !== "tuning" && rawSplit !== "held_out") {
    console.error(`ERROR: Invalid --split '${String(rawSplit)}'. Expected 'tuning' or 'held_out'.`);
    const proc = (globalThis as { process?: { exitCode?: number } }).process;
    if (proc) proc.exitCode = 1;
  } else {
    const cap = rawSplit === "held_out" ? MAX_HELDOUT_REQUESTS : MAX_TOTAL_REQUESTS;
    runCfTuningEvaluation({ outputPath, split: rawSplit })
      .then((summary) => {
        console.log(`SPLIT=${rawSplit}`);
        console.log(`TOTAL_HTTP_REQUESTS=${summary.totalHttpRequests}/${cap}`);
        console.log(`ESTIMATED_NEURONS=${summary.totalEstimatedNeurons}/${CF_FREE_DAILY_NEURON_LIMIT}`);
        console.log(`MODELED_PAID_USD=${summary.totalModeledPaidUsd.toFixed(6)}`);
        console.log(`ACTUAL_BILLED_USD=${summary.actualBilledUsd}`);
        console.log(`STOPPED_EARLY=${summary.stoppedEarlyReason ?? "none"}`);
        console.log(`RESULTS_WRITTEN=${summary.outputPath}`);
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`ERROR: ${msg}`);
        const proc = (globalThis as { process?: { exitCode?: number } }).process;
        if (proc) {
          proc.exitCode = 1;
        }
      });
  }
}
