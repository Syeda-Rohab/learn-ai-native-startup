Done when: `venture/toolkit/tiny-worker/` has `golden/cases.jsonl` (20 synthetic cases, 5 held out, `20/20` founder-draft `expected` codes filled with honest CoA limits documented), `prices.ts` (dated Anthropic Sonnet/Haiku reference rates), `prices.cf.ts` (dated Cloudflare Workers AI rates), `promptfooconfig.yaml` + `promptfooconfig.heldout.yaml` + `promptfooconfig.cf.yaml` + `promptfooconfig.cf.heldout.yaml` (strict 15/5 split loaders), `provider.ts`, `eval-runner.ts`, `run-cf-tuning.ts`, `step6-eval.test.ts`, `step6-node-shims.d.ts`, **real `$0` Cloudflare Workers AI evidence** (`cf-tuning-results.json` Run #1, `cf-tuning-results-v2.json` Tuning v2, `cf-heldout-results.json` Held-out), and an honest `eval-report.md` (with `GC-16`, `GC-06`, `GC-18` failures and non-authoritative judge proof documented), keeping all Step 2 files frozen, independent second AI review completed, practice questions recorded (`7/10`), personal reflection saved, and remaining external/human-only items (token revocation, CA sign-off, CoA expansion, Defence 1 video, commit/tag `step-06-done`) honestly pending.

Defence video: *(Pending — record <=5 min Milestone 1 Defence 1 screen+voice video, shareable without sign-in, and paste link here per `SUBMITTING.md` §10; deferred for later)*
Route: On my own
Hours: 2

# Step 6 notes: Measure an AI Worker

## What I did (Local `$0` Build + Real Cloudflare Workers AI Free-Tier Eval)

Added **only new Step 6 files** inside `venture/toolkit/tiny-worker/` while keeping **every existing Step 2 file frozen and untouched** (`src/*`, `fixtures/*`, `tests/*`, `trace.json`, `package.json`, `tsconfig.json`, `.env.example`):

- `prices.ts` — dated Anthropic published reference pricing read on **2026-12-23** (reference only, NOT called live): Sonnet `5.5/5.6` (`$2.00`/1M in, `$10.00`/1M out) and Haiku `5.5 <=100K` (`$0.10`/1M in, `$0.50`/1M out).
- `prices.cf.ts` — dated Cloudflare Workers AI published rates read on **2026-12-24** (modeled paid-tier equivalents; **actual Workers Free billed cost = `$0`** within `10,000 Neurons/day`).
- `golden/cases.jsonl` — **20 synthetic Pakistan e-commerce/COD bank-line cases** (`15 common`, `3 awkward`, `2 costly`; `5 held_out: true` — `GC-13`, `GC-14`, `GC-15`, `GC-18`, `GC-20`). All `20/20` `expected` codes are **founder-reviewed draft classifications (not accountant-certified)**, with `GC-06` accrual precondition and `GC-17`–`GC-20` CoA limitations honestly documented.
- `provider.ts`, `promptfooconfig.yaml`, `promptfooconfig.heldout.yaml`, `promptfoo-tests-tuning.cjs`, `promptfoo-tests-heldout.cjs` — split Anthropic reference configs (`15` tuning / `5` held-out) with anchored code checks separate from LLM-judge rubrics. *(Not executed: no Anthropic API key, and `promptfoo@0.128.0` npm download timed out after 6m36s on `@inquirer/input`.)*
- `promptfooconfig.cf.yaml` & `promptfooconfig.cf.heldout.yaml` — split Cloudflare Workers AI configs (`gpt-oss-120b` vs. `gpt-oss-20b`, independent Meta Llama `3.3 70B` judge, `max_tokens: 512 / 160`, `temperature: 0`, `maxRetries: 0`, `maxConcurrency: 1`, `delay: 1000`).
- `run-cf-tuning.ts` — zero-install Node 24 Cloudflare Workers AI runner using built-in `fetch` + `--env-file=.env` (reads ONLY `CLOUDFLARE_API_KEY`, never `GOOGLE_API_KEY`), strict `--split tuning | held_out` enforcement, `maxRetries: 0`, hard caps (`60` tuning / `20` held-out), immediate stop on `401/402/403/429/5xx`, and `shouldRunJudge()` skip guard on empty/truncated/unlabelled output.
- `eval-runner.ts` — zero-install validator, Promptfoo JSON parser, error-type separator (`provider_error` vs. `parsing_error` vs. `accounting_error`), leakage guard, and report generator (no import side effects).
- `step6-eval.test.ts` & `step6-node-shims.d.ts` — **11 offline unit tests** (`11/11` pass) + strict `tsc --noEmit` exit `0`.
- **Saved real live evidence (`$0` billed):**
  - `cf-tuning-results.json` (Run #1, `max_tokens: 180`, SHA-256 `AC1D9EC8E79C7A0B6BAA8A599D78F394D978E7821FC7EC34F7CEA94D1086D6AD`)
  - `cf-tuning-results-v2.json` (Tuning v2, `max_tokens: 512`, SHA-256 `11B3E50412ADF946184142F366363FF73B4F8B432F9915F64B0FB3033223B27D`)
  - `cf-heldout-results.json` (Held-out 5 cases, `max_tokens: 512`)
- `eval-report.md` — full combined offline Anthropic reference + live Cloudflare Run #1, Tuning v2, and Held-out report.

## Worked-out cost on Step 2's `trace.json` (Anthropic Ref — Ready for Defence 1)

From `venture/toolkit/tiny-worker/trace.json` (`mode: "recorded_fixture_not_live"`, `1,200` input / `157` output tokens):

- **Rate-card clarity:** Step 2's frozen `trace.json` stores `totalCostUsd: $0.005955` using illustrative `$3.00 / $15.00` per 1M rates. Step 6 applies Anthropic's dated published rates (`2026-12-23`) to the **same** `1,200` input / `157` output tokens.
- **Sonnet reference:** Turn 1 `$0.001490` + Turn 2 `$0.002480` = **`$0.003970` / job** (`$0.079400` per 20 jobs)
- **Haiku reference:** Turn 1 `$0.0000745` + Turn 2 `$0.0001240` = **`$0.0001985` / job** (`$0.003970` per 20 jobs)
- **Exact per-token ratio (unrounded):** Sonnet is **`20.0×`** Haiku for the same token count.

## Real Live Evaluation Results (Cloudflare Workers AI Free Tier — `$0` Billed)

Verified account `7c80393da1feab5c0cf70dacd8b57c55` (`Workers Free · Active`, `No payment method on file`). **Total Neurons used today across all 3 runs: `1,932.75 / 10,000` (`19.3%` of free cap). Actual billed cost: `$0`.**

| Run / Split | Model | Exact Code Score | LLM Judge (`reason_quality`) | Provider Err | Parsing Err | Accounting Err | Modeled Cost / Job |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Run #1 (`max_tokens: 180`, tuning 15) | `gpt-oss-120b` | `8/15` (`53.3%`) | `15/15` sound *(incl. empty `GC-01`!)* | `0` | **`7`** | `0` | `$0.000197` |
| Run #1 (`max_tokens: 180`, tuning 15) | `gpt-oss-20b` | `1/15` (`6.7%`) | `13/15` sound, `2` wrong | `0` | **`14`** | `0` | `$0.000095` |
| **Tuning v2 (`max_tokens: 512`, 15)** | **`gpt-oss-120b`** | **`14/15` (`93.3%`)** | `14/15` sound, `1` weak | `0` | `0` | **`1`** (`GC-16`) | `$0.000224` |
| **Tuning v2 (`max_tokens: 512`, 15)** | **`gpt-oss-20b`** | **`14/15` (`93.3%`)** | `13/14` sound, `1` weak (`1` skipped) | `0` | **`1`** (`GC-06`) | `0` | `$0.000124` |
| **Held-out (`max_tokens: 512`, 5)** | **`gpt-oss-120b`** | **`4/5` (`80.0%`)** | `5/5` sound *(incl. wrong `GC-18`!)* | `0` | `0` | **`1`** (`GC-18`) | `$0.000210` |
| **Held-out (`max_tokens: 512`, 5)** | **`gpt-oss-20b`** | **`4/5` (`80.0%`)** | `5/5` sound *(incl. wrong `GC-18`!)* | `0` | `0` | **`1`** (`GC-18`) | `$0.000116` |

### Key Failures & Lessons Recorded
- **`GC-16` (tuning, `gpt-oss-120b` — `accounting_error`):** `SUPERMART PURCHASE 9,200.00 DR` (no receipt) → predicted `5000 COGS` instead of `5999` review. Unreceipted mixed vendors need deterministic human escalation.
- **`GC-06` (tuning, `gpt-oss-20b` — `parsing_error`):** `COD SETTLEMENT BATCH #B-19` hit `512` tokens before outputting the label (`missing_category_label`); our `shouldRunJudge()` fix cleanly skipped the judge (`59/60` calls).
- **`GC-18` (held-out, BOTH models — `accounting_error`):** `COURIER ADJUSTMENT NET CREDIT 7,450.00 CR` (bundled net credit inflow) → both models predicted `5100 Courier & COD Fees` (`expense`), proving the frozen CoA gap (`5999` is `expense`, lacks neutral `Needs Human Review` suspense and split-line rules).
- **LLM judge is NOT authoritative:** Meta Llama `3.3 70B` scored `sound` on empty `GC-01` (Run #1) AND on wrong `5100` answers for `GC-18` (held-out). Deterministic code checks must stay authoritative; the judge is advisory only and requires human calibration.
- **Model choice & production status:** Provisional preference for `gpt-oss-120b` over `gpt-oss-20b` (zero truncations across all 20 cases vs. `GC-06`, at `~$0.000094–$0.000100/job` more modeled cost). **NOT production-ready** — human review is mandatory for unreceipted, mixed, net-credit, owner-withdrawal, and personal §21(h) lines. See [`model-choice-and-quality-bar.md`](./model-choice-and-quality-bar.md) and [`accounting-expert-review.md`](./accounting-expert-review.md).

## Free-Tier API Feasibility Check Summary (`$0`, No Card, No Trial)

- **Claude.ai Free plan / Anthropic Console API:** Consumer chat gives no API key; Console has no permanent free tier (excluded under no-card/no-trial `$0` rule).
- **Google AI Studio Free Tier (checked live):** `Gemini Helium` only (`5 RPM / 250K TPM / 20 RPD`) — insufficient alone for 2 models + judge.
- **GroqCloud Free Tier:** Accessible in Pakistan, no card; live `Settings -> Limits` inspection stopped at login (no key created, zero calls).
- **Cloudflare Workers AI Free Tier (used for Step 6!):** Already active on account `7c80393da1feab5c0cf70dacd8b57c55`, `No payment method on file`, `10,000 Neurons/day` hard cap, `Zero data retention` badge on all 3 models used (`gpt-oss-120b`, `gpt-oss-20b`, `llama-3.3-70b-instruct-fp8-fast`).

## Remaining Items After Documentation

1. **Revoke your scoped Cloudflare API token** in Cloudflare Dashboard → Profile → API Tokens (and delete local git-ignored `.env` if no longer needed).
2. **Panaversity / qualified accounting expert review (`PENDING`)** — open review request on [Panaversity Issue #4](https://github.com/panaversity/learn-ai-native-startup/issues/4) (`0` replies so far), plus [`accounting-expert-review-request.md`](./accounting-expert-review-request.md) & [`accounting-expert-review.md`](./accounting-expert-review.md); expand the CoA outside frozen Step 2 (`Owner Drawings` equity + neutral `Needs Human Review` suspense) before real use.
3. **Optional mentor check** — [`mentor-clarification-message.md`](./mentor-clarification-message.md) prepared as an unsent draft if you want confirmation on using Cloudflare open-weight models instead of Anthropic Sonnet/Haiku for Milestone 1.
4. **Milestone 1 Defence 1 video link** (`<=5` min screen + voice, openable without sign-in per `SUBMITTING.md` §10) — deferred for later, pass/fail gate.
5. **Anthropic Sonnet/Haiku live eval** — remains deferred unless a funded/free Anthropic API workspace is approved later.
6. **Git publication** — review full diff, commit, create annotated tag `step-06-done`, and push when you explicitly approve.

## Dr. Gilsdorf rounds & Independent Second AI Review

- **Round 1 (initial offline Step 6 scaffolding): 8.5/10 (offline scope only — capped because `expected` answers, live 2-model eval, second AI review, and Defence 1 video were pending at that time).**
  - *Strengths:* All existing Step 2 files kept 100% frozen; genuine dated Anthropic reference prices (`2026-12-23`); exact 20-case golden set (`15/3/2`, `5 held_out`); code-check-first design; honest `DEFERRED ($0)` report; `3/3` initial Step 6 tests + `7/7` Step 2 tests + strict `tsc --noEmit` exit `0`.
- **Independent Second AI Review (fresh read-only subagent, did NOT read `NOTES.md`):**
  - *Verdict:* **PASS WITH REVISIONS** for offline `$0` scaffolding; **NOT READY / FAIL** for official Milestone 1 submission (before live eval, expert CoA review, Defence 1 video, and `step-06-done` tag).
  - *Findings fixed afterwards (zero Step 2 edits):* Synced stale `decision-log.md` and `eval-report.md`; fixed `prices.ts` premature rounding (`19.9×` → `20.0×`) and validation guards; removed `eval-runner.ts` import side effect; added runtime JSONL schema validation and label-anchored regex; added Promptfoo JSON output reporter separating `provider_error`, `parsing_error`, and `accounting_error`; added accrual precondition on `GC-06` and honest CoA limits on `GC-17`–`GC-20`; built and tested zero-install `run-cf-tuning.ts`; ran real `$0` Cloudflare Workers AI Run #1 → fixed `max_tokens: 512` + judge-skip guard → ran Tuning v2 (`14/15` both models) & Held-out (`4/5` both models); expanded offline tests to `11/11` (all passing).

## What I would do differently

I would verify free-tier API availability and evaluation requirements earlier, before designing the live evaluation workflow.

## Practice

Verified against the official Step 6 answer key via `practice.py score` (`step-06-measure-an-ai-worker/README.md`).

- **Domain 1 (Measuring and Costing an AI Worker, 1.3):** 7 of 10
- **Missed corrections:** Q3 (`A, C`), Q5 (`D`), Q8 (`D`).

Practice: 7 of 10 (1 B, 2 D, 3 C D, 4 B, 5 C, 6 A, 7 C, 8 B, 9 C, 10 A)
Missed: 3 (Domain 1, 1.3, re-read Key concepts), 5 (Domain 1, 1.3, re-read Key concepts), 8 (Domain 1, 1.3, re-read Key concepts)

## Reflection

- What I learned: I learned how to build a golden dataset and use it to evaluate an AI worker systematically.
- What was hard, and how I got past it: I faced challenges finding genuinely free API access for running two-model evaluations while keeping the project within a $0 budget.
- What I will learn next on my own: I improved the evaluation setup, fixed validation issues, and verified the offline tests without fabricating live evaluation results.
