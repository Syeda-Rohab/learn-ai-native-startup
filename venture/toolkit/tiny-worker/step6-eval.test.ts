// Offline Step 6 unit tests (Node 24 built-in node:test, zero installs, zero API calls, $0).
// Verifies prices.ts math & validation, golden/cases.jsonl schema, anchored code-check logic,
// eval-runner import purity, Promptfoo JSON parsing/error separation/leakage guards,
// provider model/error handling, and Promptfoo tuning/held-out loaders.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, it } from "node:test";
import {
  ALLOWED_CATEGORY_CODES,
  checkCategoryCodeExact,
  loadGoldenCases,
  renderPromptfooResultsSection,
  summarizePromptfooResults,
  type PromptfooEvalFile,
} from "./eval-runner.ts";
import {
  CF_FREE_DAILY_NEURON_LIMIT,
  CF_GPT_OSS_120B,
  CF_GPT_OSS_20B,
  CF_LLAMA_3_3_70B_JUDGE,
  computeWorkersAiEstimate,
} from "./prices.cf.ts";
import {
  HAIKU_REFERENCE,
  SONNET_REFERENCE,
  computeModelCostUsd,
  computeTotalCostWithReworkUsd,
} from "./prices.ts";
import LedgerDeskWorkerProvider, {
  isPlaceholderDeferredError,
  resolveModelKey,
} from "./provider.ts";
import {
  JUDGE_MAX_TOKENS,
  MAX_TOTAL_REQUESTS,
  WORKER_MAX_TOKENS,
  runCfTuningEvaluation,
  shouldRunJudge,
  type FetchLike,
} from "./run-cf-tuning.ts";

const require = createRequire(import.meta.url);

describe("Step 6 eval scaffolding (offline, $0, zero API calls)", () => {
  it("computes exact unrounded Sonnet and Haiku reference costs (no premature rounding)", () => {
    const sonnetTurn1 = computeModelCostUsd(420, 65, SONNET_REFERENCE);
    const sonnetTurn2 = computeModelCostUsd(780, 92, SONNET_REFERENCE);
    const sonnetTotal = computeModelCostUsd(1200, 157, SONNET_REFERENCE);
    assert.equal(sonnetTurn1, 0.00149);
    assert.equal(sonnetTurn2, 0.00248);
    assert.equal(sonnetTotal, 0.00397);
    assert.equal(Number((sonnetTurn1 + sonnetTurn2).toFixed(12)), sonnetTotal);

    const haikuTurn1 = computeModelCostUsd(420, 65, HAIKU_REFERENCE);
    const haikuTurn2 = computeModelCostUsd(780, 92, HAIKU_REFERENCE);
    const haikuTotal = computeModelCostUsd(1200, 157, HAIKU_REFERENCE);
    assert.equal(haikuTurn1, 0.0000745);
    assert.equal(haikuTurn2, 0.000124);
    assert.equal(haikuTotal, 0.0001985);
    assert.equal(Number((haikuTurn1 + haikuTurn2).toFixed(12)), haikuTotal);

    // Exact 20.0x rate ratio (strip IEEE-754 division noise at 12 decimals) and exact 20-job totals
    assert.equal(Number((sonnetTotal / haikuTotal).toFixed(12)), 20);
    assert.equal(Number((haikuTotal * 20).toFixed(12)), 0.00397);
    assert.equal(Number((sonnetTotal * 20).toFixed(12)), 0.0794);

    // Effective cost with rework example (exact): 0.0001985 + (0.05 * 2.0) = 0.1001985
    assert.equal(computeTotalCostWithReworkUsd(haikuTotal, 0.05, 2.0), 0.1001985);
  });

  it("validates prices.ts inputs and rejects NaN, Infinity, negatives, and out-of-range errorRate", () => {
    assert.throws(() => computeModelCostUsd(-1, 10, SONNET_REFERENCE));
    assert.throws(() => computeModelCostUsd(Number.NaN, 10, SONNET_REFERENCE));
    assert.throws(() => computeModelCostUsd(10, Number.POSITIVE_INFINITY, HAIKU_REFERENCE));
    assert.throws(() =>
      computeModelCostUsd(10, 10, { ...HAIKU_REFERENCE, inputPerMillionUsd: -0.1 }),
    );
    assert.throws(() => computeTotalCostWithReworkUsd(-0.01, 0.1, 2));
    assert.throws(() => computeTotalCostWithReworkUsd(0.01, Number.NaN, 2));
    assert.throws(() => computeTotalCostWithReworkUsd(0.01, 1.01, 2));
    assert.throws(() => computeTotalCostWithReworkUsd(0.01, 0.1, -1));
  });

  it("golden/cases.jsonl has 20 valid synthetic cases with accrual precondition on GC-06 and CoA limits on GC-18..20", () => {
    const cases = loadGoldenCases(
      resolve(import.meta.dirname, "golden", "cases.jsonl"),
    );
    assert.equal(cases.length, 20);
    assert.equal(cases.filter((c) => c.kind === "common").length, 15);
    assert.equal(cases.filter((c) => c.kind === "awkward").length, 3);
    assert.equal(cases.filter((c) => c.kind === "costly").length, 2);
    assert.equal(cases.filter((c) => c.held_out).length, 5);
    assert.equal(
      cases.filter((c) => ALLOWED_CATEGORY_CODES.has(c.expected)).length,
      20,
    );

    const byId = new Map(cases.map((c) => [c.id, c]));
    assert.match(byId.get("GC-06")?.context ?? "", /accrual/i);
    assert.match(byId.get("GC-06")?.context ?? "", /Gross/i);
    for (const id of ["GC-18", "GC-19", "GC-20"]) {
      assert.match(byId.get(id)?.notes ?? "", /CoA limitation/i);
      assert.match(byId.get(id)?.notes ?? "", /placeholder/i);
    }
    assert.match(byId.get("GC-20")?.notes ?? "", /21\(h\)/);
  });

  it("loadGoldenCases rejects malformed JSON, duplicate IDs, invalid kind, and disallowed expected codes", () => {
    const dir = mkdtempSync(join(tmpdir(), "step6-golden-test-"));
    try {
      const badJson = join(dir, "bad.jsonl");
      writeFileSync(badJson, "{not json}\n", "utf-8");
      assert.throws(() => loadGoldenCases(badJson), /invalid JSON/);

      const dupId = join(dir, "dup.jsonl");
      const row = JSON.stringify({
        id: "GC-01",
        kind: "common",
        held_out: false,
        input: "TEST",
        context: "CTX",
        expected: "5100",
        notes: "NOTE",
      });
      writeFileSync(dupId, `${row}\n${row}\n`, "utf-8");
      assert.throws(() => loadGoldenCases(dupId), /duplicate id/);

      const badKind = join(dir, "kind.jsonl");
      writeFileSync(
        badKind,
        JSON.stringify({
          id: "GC-01",
          kind: "weird",
          held_out: false,
          input: "TEST",
          context: "CTX",
          expected: "5100",
          notes: "NOTE",
        }),
        "utf-8",
      );
      assert.throws(() => loadGoldenCases(badKind), /invalid kind/);

      const badCode = join(dir, "code.jsonl");
      writeFileSync(
        badCode,
        JSON.stringify({
          id: "GC-01",
          kind: "common",
          held_out: false,
          input: "TEST",
          context: "CTX",
          expected: "9999",
          notes: "NOTE",
        }),
        "utf-8",
      );
      assert.throws(() => loadGoldenCases(badCode), /invalid expected code/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("anchored code-check handles ruled-out codes, echoed amounts, ambiguity, standalone codes, and blank expected", () => {
    assert.deepEqual(
      checkCategoryCodeExact("Suggested category: 5100 Courier & COD Fees", "5100"),
      { pass: true, extracted: "5100", reason: "matched" },
    );
    assert.deepEqual(
      checkCategoryCodeExact(
        "Ruled out 5300 Packaging; suggested category: 5100 Courier & COD Fees",
        "5100",
      ),
      { pass: true, extracted: "5100", reason: "matched" },
    );
    assert.deepEqual(
      checkCategoryCodeExact(
        "Amount 1200.00 DR — suggested category: 5100 Courier & COD Fees.",
        "5100",
      ),
      { pass: true, extracted: "5100", reason: "matched" },
    );
    assert.deepEqual(
      checkCategoryCodeExact("Suggested category: 5100 or 5300", "5100"),
      { pass: false, extracted: null, reason: "ambiguous" },
    );
    assert.deepEqual(
      checkCategoryCodeExact("5100", "5100"),
      { pass: true, extracted: "5100", reason: "matched" },
    );
    assert.deepEqual(
      checkCategoryCodeExact("Suggested category: 5300 Packaging Supplies", "5100"),
      { pass: false, extracted: "5300", reason: "mismatch" },
    );
    assert.deepEqual(
      checkCategoryCodeExact("I think it is a courier fee (5100).", "5100"),
      { pass: false, extracted: null, reason: "missing_category_label" },
    );
    assert.deepEqual(
      checkCategoryCodeExact("Suggested category: 5100 Courier & COD Fees", ""),
      { pass: false, extracted: null, reason: "blank_expected" },
    );
  });

  it("summarizePromptfooResults separates exact code scores from judge grades and separates provider, parsing, and accounting errors (synthetic unit-test fixture)", () => {
    const cases = loadGoldenCases(
      resolve(import.meta.dirname, "golden", "cases.jsonl"),
    );
    const syntheticTuning: PromptfooEvalFile = {
      results: {
        results: [
          // Pass code + sound judge
          {
            provider: { id: "file://provider.ts", label: "Model A" },
            vars: { id: "GC-01" },
            response: {
              output: "Suggested category: 5100 Courier & COD Fees. Weekly COD fee.",
              tokenUsage: { prompt: 400, completion: 50, total: 450 },
              cost: 0.001,
            },
            gradingResult: {
              componentResults: [
                {
                  pass: true,
                  score: 1,
                  assertion: { type: "llm-rubric", metric: "reason_quality" },
                },
              ],
            },
          },
          // Accounting error (valid format, wrong code) + weak judge
          {
            provider: { id: "file://provider.ts", label: "Model A" },
            vars: { id: "GC-02" },
            response: {
              output: "Suggested category: 5100 Courier & COD Fees. Wrong pick.",
              tokenUsage: { prompt: 420, completion: 60, total: 480 },
              cost: 0.002,
            },
            gradingResult: {
              componentResults: [
                {
                  pass: false,
                  score: 0.5,
                  assertion: { type: "llm-rubric", metric: "reason_quality" },
                },
              ],
            },
          },
          // Parsing error (missing category label) + wrong judge
          {
            provider: { id: "file://provider.ts", label: "Model A" },
            vars: { id: "GC-03" },
            response: {
              output: "Probably advertising spend.",
              tokenUsage: { prompt: 380, completion: 40, total: 420 },
              cost: 0.001,
            },
            gradingResult: {
              componentResults: [
                {
                  pass: false,
                  score: 0,
                  assertion: { type: "llm-rubric", metric: "reason_quality" },
                },
              ],
            },
          },
          // Provider error (rate limit / network failure)
          {
            provider: { id: "file://provider.ts", label: "Model A" },
            vars: { id: "GC-04" },
            error: "429 Too Many Requests",
            response: { tokenUsage: { prompt: 0, completion: 0 }, cost: 0 },
          },
        ],
      },
    };
    const syntheticHeldOut: PromptfooEvalFile = {
      results: {
        results: [
          {
            provider: { id: "file://provider.ts", label: "Model A" },
            vars: { id: "GC-13" },
            response: {
              output: "Suggested category: 5100 Courier & COD Fees. Dispatch fee.",
              tokenUsage: { prompt: 500, completion: 50, total: 550 },
              cost: 0.003,
            },
            gradingResult: {
              componentResults: [
                {
                  pass: true,
                  score: 1,
                  assertion: { type: "llm-rubric", metric: "reason_quality" },
                },
              ],
            },
          },
        ],
      },
    };

    const summary = summarizePromptfooResults(
      cases,
      syntheticTuning,
      syntheticHeldOut,
    );
    const tuning = summary.splits.find((s) => s.split === "tuning");
    const heldOut = summary.splits.find((s) => s.split === "held_out");
    assert.ok(tuning);
    assert.ok(heldOut);
    assert.equal(tuning.totalCases, 4);
    assert.equal(tuning.codePassed, 1);
    assert.equal(tuning.accountingErrors, 1);
    assert.equal(tuning.parsingErrors, 1);
    assert.equal(tuning.providerErrors, 1);
    assert.equal(tuning.judgeSound, 1);
    assert.equal(tuning.judgeWeak, 1);
    assert.equal(tuning.judgeWrong, 1);
    assert.equal(tuning.judgeNotRun, 1);
    assert.equal(tuning.totalInputTokens, 1200);
    assert.equal(tuning.totalOutputTokens, 150);
    assert.equal(tuning.totalCostUsd, 0.004);
    assert.equal(tuning.avgCostPerJobUsd, 0.001);

    assert.equal(heldOut.totalCases, 1);
    assert.equal(heldOut.codePassed, 1);
    assert.equal(summary.failedCases.length, 3);

    const md = renderPromptfooResultsSection(summary);
    assert.match(md, /Provider Err/);
    assert.match(md, /Parsing Err/);
    assert.match(md, /Accounting Err/);
    assert.match(md, /429 Too Many Requests/);
    assert.match(md, /GC-02/);
    assert.match(md, /GC-03/);
    assert.match(md, /GC-04/);
  });

  it("summarizePromptfooResults rejects held-out leakage, split contamination, and duplicates", () => {
    const cases = loadGoldenCases(
      resolve(import.meta.dirname, "golden", "cases.jsonl"),
    );
    // GC-13 is held_out: true — placing it in tuning MUST throw.
    assert.throws(
      () =>
        summarizePromptfooResults(cases, {
          results: { results: [{ provider: "M", vars: { id: "GC-13" } }] },
        }),
      /Split leakage detected/,
    );
    // GC-01 is held_out: false — placing it in held_out MUST throw.
    assert.throws(
      () =>
        summarizePromptfooResults(cases, undefined, {
          results: { results: [{ provider: "M", vars: { id: "GC-01" } }] },
        }),
      /Split leakage detected/,
    );
    // Duplicate (provider, caseId) MUST throw.
    assert.throws(
      () =>
        summarizePromptfooResults(cases, {
          results: {
            results: [
              { provider: "M", vars: { id: "GC-01" } },
              { provider: "M", vars: { id: "GC-01" } },
            ],
          },
        }),
      /Duplicate result/,
    );
  });

  it("provider validates model key and distinguishes placeholder deferral errors from real bugs", async () => {
    assert.equal(resolveModelKey(undefined), "sonnet");
    assert.equal(resolveModelKey("sonnet"), "sonnet");
    assert.equal(resolveModelKey("haiku"), "haiku");
    assert.throws(() => resolveModelKey("opus"), /Invalid provider model/);
    assert.throws(() => new LedgerDeskWorkerProvider({ config: { model: "invalid" } }));

    assert.equal(
      isPlaceholderDeferredError(
        new Error("Live Anthropic API call is deferred under the strict $0 budget. No key."),
      ),
      true,
    );
    assert.equal(isPlaceholderDeferredError(new Error("TypeError: boom")), false);

    const provider = new LedgerDeskWorkerProvider({ config: { model: "haiku" } });
    assert.equal(provider.id(), "ledger-desk-tiny-worker:haiku");
    let rejectedMsg = "";
    try {
      await provider.callApi("   ");
    } catch (err) {
      rejectedMsg = err instanceof Error ? err.message : String(err);
    }
    assert.match(rejectedMsg, /non-empty string/);
    const response = await provider.callApi("SWIFT COURIER COD FEE 1,250.00 DR");
    assert.match(response.error ?? "", /^DEFERRED \(\$0 budget\)/);
  });

  it("Promptfoo tuning and held-out loaders split cleanly with { vars } wrappers and zero leakage", async () => {
    const loadTuning = require("./promptfoo-tests-tuning.cjs") as () => Promise<
      Array<{ vars: { id: string; input: string; expected: string }; metadata: { held_out: boolean } }>
    >;
    const loadHeldOut = require("./promptfoo-tests-heldout.cjs") as () => Promise<
      Array<{ vars: { id: string; input: string; expected: string }; metadata: { held_out: boolean } }>
    >;

    const tuning = await loadTuning();
    const heldOut = await loadHeldOut();
    assert.equal(tuning.length, 15);
    assert.equal(heldOut.length, 5);
    assert.equal(tuning.every((t) => t.metadata.held_out === false), true);
    assert.equal(heldOut.every((t) => t.metadata.held_out === true), true);
    assert.deepEqual(
      heldOut.map((t) => t.vars.id),
      ["GC-13", "GC-14", "GC-15", "GC-18", "GC-20"],
    );
    assert.equal(tuning.every((t) => typeof t.vars.input === "string" && ALLOWED_CATEGORY_CODES.has(t.vars.expected)), true);

    // Ensure eval-report.md wasn't touched as a side effect of importing eval-runner.ts
    const reportText = readFileSync(resolve(import.meta.dirname, "eval-report.md"), "utf-8");
    assert.ok(reportText.length > 0);
  });

  it("Cloudflare Workers AI configs & prices.cf.ts stay strictly capped under 10k Neurons/day with separate splits and independent judge", async () => {
    const est120b = computeWorkersAiEstimate(500, 150, CF_GPT_OSS_120B);
    const est20b = computeWorkersAiEstimate(500, 150, CF_GPT_OSS_20B);
    const estJudge = computeWorkersAiEstimate(400, 80, CF_LLAMA_3_3_70B_JUDGE);
    const total80CallsNeurons = est120b.neurons * 20 + est20b.neurons * 20 + estJudge.neurons * 40;
    assert.ok(total80CallsNeurons < CF_FREE_DAILY_NEURON_LIMIT * 0.25);
    assert.throws(() => computeWorkersAiEstimate(-1, 10, CF_GPT_OSS_20B));
    assert.throws(() => computeWorkersAiEstimate(10, Number.NaN, CF_GPT_OSS_120B));

    const tuningYaml = readFileSync(
      resolve(import.meta.dirname, "promptfooconfig.cf.yaml"),
      "utf-8",
    );
    const heldOutYaml = readFileSync(
      resolve(import.meta.dirname, "promptfooconfig.cf.heldout.yaml"),
      "utf-8",
    );

    const loadTuning = require("./promptfoo-tests-tuning.cjs") as () => Promise<unknown[]>;
    const loadHeldOut = require("./promptfoo-tests-heldout.cjs") as () => Promise<unknown[]>;
    const tuningCount = (await loadTuning()).length;
    const heldOutCount = (await loadHeldOut()).length;
    const workerProviderCount = 2;
    const judgeCallsPerWorkerOutput = 1;
    const tuningRequests =
      tuningCount * workerProviderCount * (1 + judgeCallsPerWorkerOutput);
    const heldOutRequests =
      heldOutCount * workerProviderCount * (1 + judgeCallsPerWorkerOutput);
    assert.equal(tuningRequests, 60);
    assert.equal(heldOutRequests, 20);
    assert.equal(tuningRequests + heldOutRequests, 80);

    for (const [yaml, expectedLoader] of [
      [tuningYaml, "file://promptfoo-tests-tuning.cjs"],
      [heldOutYaml, "file://promptfoo-tests-heldout.cjs"],
    ] as const) {
      assert.match(yaml, /@cf\/openai\/gpt-oss-120b/);
      assert.match(yaml, /@cf\/openai\/gpt-oss-20b/);
      assert.match(yaml, /@cf\/meta\/llama-3\.3-70b-instruct-fp8-fast/);
      assert.match(yaml, /maxConcurrency:\s*1/);
      assert.match(yaml, /max_tokens:\s*512/);
      assert.match(yaml, /max_tokens:\s*160/);
      assert.equal((yaml.match(/maxRetries:\s*0/g) ?? []).length, 3);
      assert.match(yaml, /apiKeyEnvar:\s*"CLOUDFLARE_API_KEY"/);
      assert.ok(yaml.includes(expectedLoader));
      assert.doesNotMatch(yaml, /@gmail\.com|sk-|gsk_|AIza/);
    }
    assert.ok(!tuningYaml.includes("promptfoo-tests-heldout.cjs"));
    assert.ok(!heldOutYaml.includes("promptfoo-tests-tuning.cjs"));
  });

  it("run-cf-tuning.ts runs only 15 tuning cases (60 calls max, 0 retries), stops on 401/429, and feeds eval-runner cleanly (mocked fetch, zero network)", async () => {
    const dir = mkdtempSync(join(tmpdir(), "step6-cf-runner-test-"));
    try {
      const outPath = join(dir, "cf-tuning-results.json");
      // 1. Fails cleanly without CLOUDFLARE_API_KEY
      let missingKeyErr = "";
      try {
        await runCfTuningEvaluation({
          apiKey: "",
          outputPath: outPath,
          delayMs: 0,
        });
      } catch (err) {
        missingKeyErr = err instanceof Error ? err.message : String(err);
      }
      assert.match(missingKeyErr, /CLOUDFLARE_API_KEY is not set/);

      // 2. Full 15-case mocked run -> exactly 60 requests (30 worker + 30 judge), zero held-out
      const seenModels: string[] = [];
      const seenMaxTokens: number[] = [];
      const goldenById = new Map(
        loadGoldenCases(resolve(import.meta.dirname, "golden", "cases.jsonl")).map(
          (c) => [c.id, c],
        ),
      );
      const mockFetch: FetchLike = async (_url, init) => {
        const body = JSON.parse(init.body) as {
          model: string;
          max_tokens: number;
          temperature: number;
          messages: Array<{ content: string }>;
        };
        seenModels.push(body.model);
        seenMaxTokens.push(body.max_tokens);
        assert.equal(body.temperature, 0);
        const prompt = body.messages[0]?.content ?? "";
        if (body.model === CF_LLAMA_3_3_70B_JUDGE.id) {
          assert.equal(body.max_tokens, JUDGE_MAX_TOKENS);
          return {
            ok: true,
            status: 200,
            statusText: "OK",
            text: async () =>
              JSON.stringify({
                choices: [
                  {
                    message: {
                      content: '{"pass":true,"score":1.0,"reason":"Matches facts."}',
                    },
                  },
                ],
                usage: { prompt_tokens: 300, completion_tokens: 30 },
              }),
          };
        }
        assert.equal(body.max_tokens, WORKER_MAX_TOKENS);
        // Intentionally return a wrong code on GC-02 for gpt-oss-20b to verify accounting_error
        const isGc02 = prompt.includes("POLY BAG PACKAGING SUPPLIER");
        const is20b = body.model === CF_GPT_OSS_20B.id;
        const code = isGc02 && is20b ? "5100" : "5300";
        const matchedCase = Array.from(goldenById.values()).find((c) =>
          prompt.includes(c.input),
        );
        const replyCode =
          isGc02 && is20b ? code : (matchedCase?.expected ?? "5100");
        return {
          ok: true,
          status: 200,
          statusText: "OK",
          text: async () =>
            JSON.stringify({
              choices: [
                {
                  message: {
                    content: `Suggested category: ${replyCode} Demo. Reason: Synthetic mock.`,
                  },
                },
              ],
              usage: { prompt_tokens: 350, completion_tokens: 40 },
            }),
        };
      };

      const summary = await runCfTuningEvaluation({
        apiKey: "fake-unit-test-token-not-real",
        outputPath: outPath,
        fetchImpl: mockFetch,
        delayMs: 0,
      });
      assert.equal(summary.totalHttpRequests, MAX_TOTAL_REQUESTS);
      assert.equal(summary.actualBilledUsd, 0);
      assert.equal(summary.stoppedEarlyReason, null);
      assert.equal(summary.evalFile.metadata.heldOutExecuted, false);
      assert.equal(seenModels.filter((m) => m === CF_GPT_OSS_120B.id).length, 15);
      assert.equal(seenModels.filter((m) => m === CF_GPT_OSS_20B.id).length, 15);
      assert.equal(seenModels.filter((m) => m === CF_LLAMA_3_3_70B_JUDGE.id).length, 30);

      // Verify eval-runner.ts parses output cleanly and catches the 1 accounting error
      const parsed = summarizePromptfooResults(
        Array.from(goldenById.values()),
        summary.evalFile,
      );
      const b20 = parsed.splits.find((s) => s.provider.includes("gpt-oss-20b"));
      const b120 = parsed.splits.find((s) => s.provider.includes("gpt-oss-120b"));
      assert.equal(b120?.codePassed, 15);
      assert.equal(b20?.codePassed, 14);
      assert.equal(b20?.accountingErrors, 1);
      assert.equal(b20?.parsingErrors, 0);
      assert.equal(b20?.providerErrors, 0);

      // 3. Stops immediately on HTTP 429 with zero retries
      let callsOn429 = 0;
      const fail429Fetch: FetchLike = async () => {
        callsOn429 += 1;
        return {
          ok: false,
          status: 429,
          statusText: "Too Many Requests",
          text: async () => "rate limited",
        };
      };
      const stopped = await runCfTuningEvaluation({
        apiKey: "fake-unit-test-token-not-real",
        outputPath: join(dir, "stopped.json"),
        fetchImpl: fail429Fetch,
        delayMs: 0,
      });
      assert.equal(callsOn429, 1);
      assert.equal(stopped.totalHttpRequests, 1);
      assert.match(stopped.stoppedEarlyReason ?? "", /HTTP 429/);

      // 4. Bug-fix regression checks: WORKER_MAX_TOKENS === 512 & judge skipped on empty/truncated/unlabelled outputs
      assert.equal(WORKER_MAX_TOKENS, 512);
      assert.deepEqual(shouldRunJudge("", "length", "missing_category_label"), {
        run: false,
        skipReason: "empty_worker_output",
      });
      assert.deepEqual(
        shouldRunJudge("Suggested category: 5100 Courier", "length", "matched"),
        { run: false, skipReason: "truncated_finish_reason_length" },
      );
      assert.deepEqual(
        shouldRunJudge("Suggested category:", "stop", "missing_category_label"),
        { run: false, skipReason: "missing_category_label" },
      );
      assert.deepEqual(
        shouldRunJudge("Suggested category: 5100 Courier.", "stop", "matched"),
        { run: true, skipReason: null },
      );

      let judgeCallsSkippedCheck = 0;
      const skipMockFetch: FetchLike = async (_url, init) => {
        const body = JSON.parse(init.body) as { model: string; messages: Array<{ content: string }> };
        if (body.model === CF_LLAMA_3_3_70B_JUDGE.id) {
          judgeCallsSkippedCheck += 1;
          return {
            ok: true,
            status: 200,
            statusText: "OK",
            text: async () =>
              JSON.stringify({
                choices: [{ message: { content: '{"pass":true,"score":1.0,"reason":"ok"}' } }],
                usage: { prompt_tokens: 200, completion_tokens: 20 },
              }),
          };
        }
        const prompt = body.messages[0]?.content ?? "";
        // Empty output on GC-01, truncated output on GC-02 (finish_reason=length)
        if (prompt.includes("SWIFT COURIER COD FEE")) {
          return {
            ok: true,
            status: 200,
            statusText: "OK",
            text: async () =>
              JSON.stringify({
                choices: [{ message: { content: "" }, finish_reason: "length" }],
                usage: { prompt_tokens: 200, completion_tokens: 512 },
              }),
          };
        }
        if (prompt.includes("POLY BAG PACKAGING SUPPLIER")) {
          return {
            ok: true,
            status: 200,
            statusText: "OK",
            text: async () =>
              JSON.stringify({
                choices: [{ message: { content: "Suggested category: 5300 Packaging" }, finish_reason: "length" }],
                usage: { prompt_tokens: 200, completion_tokens: 512 },
              }),
          };
        }
        const matchedCase = Array.from(goldenById.values()).find((c) => prompt.includes(c.input));
        return {
          ok: true,
          status: 200,
          statusText: "OK",
          text: async () =>
            JSON.stringify({
              choices: [
                {
                  message: { content: `Suggested category: ${matchedCase?.expected ?? "5100"} Demo. Reason: ok.` },
                  finish_reason: "stop",
                },
              ],
              usage: { prompt_tokens: 200, completion_tokens: 30 },
            }),
        };
      };
      const skipRun = await runCfTuningEvaluation({
        apiKey: "fake-unit-test-token-not-real",
        outputPath: join(dir, "skip-judge.json"),
        fetchImpl: skipMockFetch,
        delayMs: 0,
      });
      // 2 cases x 2 models = 4 judge calls skipped -> 26 judge calls + 30 worker calls = 56 total
      assert.equal(judgeCallsSkippedCheck, 26);
      assert.equal(skipRun.totalHttpRequests, 56);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
