# Evaluation Report: `tiny-worker` (Step 6 — Offline Anthropic Ref + Live `$0` Cloudflare Workers AI Eval)

> **Honest status:**
> - **Anthropic Sonnet vs. Haiku live API eval:** **DEFERRED (`$0` — no Anthropic API key, no billing/card).** Sections 2–3 show exact arithmetic on Step 2's saved `trace.json` (`mode: "recorded_fixture_not_live"`) using dated published Anthropic pricing.
> - **Cloudflare Workers AI live eval (open-weight models, `$0` Free Plan):** **COMPLETED** on account `7c80393da1feab5c0cf70dacd8b57c55` (`Workers Free · Active`, `No payment method on file`). **Actual billed cost: `$0`.** Grand total today across all 3 runs: **`1,932.75 / 10,000` Neurons (`19.3%` of daily free quota)**.
> - **Production readiness:** **NOT production-ready.** All `20/20` golden labels are founder-reviewed drafts (not accountant-certified), frozen Step 2's 8-code CoA lacks `Owner Drawings` / neutral `Needs Human Review` accounts, and the LLM judge proved **not authoritative**.

## 1. Golden Set Summary (`golden/cases.jsonl`)

| Metric | Count | Requirement |
| --- | --- | --- |
| Total cases | **20** | 20 |
| Common / Awkward / Costly | **15 / 3 / 2** | 15 / 3 / 2 |
| Tuning set (`held_out: false`) | **15** | 15 |
| Held-out set (`held_out: true`) | **5** | 5 |
| `expected` answers filled by founder (draft) | **20 of 20** | Expert review still pending |

> **Draft classification notice:** All 20 `expected` codes are **founder-reviewed draft classifications** — **NOT** accountant-certified rules.

## 2. Reference Pricing Used

### 2A. Anthropic Published Reference Rates (Read 2026-12-23 — Reference Only, Not Called)

Source: https://platform.claude.com/docs/en/about-claude/pricing *(Step 2's frozen `src/pricing.ts` remains untouched).*

| Model | Input ($/1M) | Output ($/1M) | Cache Read ($/1M) |
| --- | --- | --- | --- |
| Anthropic Sonnet (5.5 / 5.6 reference) | $2.00 | $10.00 | $0.10 |
| Anthropic Haiku (5.5 reference, <=100K prompt) | $0.10 | $0.50 | $0.01 |

> **Step 2 vs. Step 6 rate-card note:** Step 2's frozen `trace.json` records `totalCostUsd: $0.005955` using Step 2's illustrative `$3.00 / $15.00` per 1M rates. Step 6 applies Anthropic's dated published rates (`$2.00 / $10.00` Sonnet, `$0.10 / $0.50` Haiku) to the **same** 1200 input / 157 output tokens. Both arithmetic totals are exact on their respective rate cards; do not mix them when presenting Defence 1.

### 2B. Cloudflare Workers AI Published Rates (Read 2026-12-24 — Modeled Paid Equivalents)

Source: https://developers.cloudflare.com/workers-ai/platform/pricing/ *(actual billed cost on Workers Free = **`$0`** within `10,000 Neurons/day`).*

| Model | Role | Input ($/1M · Neurons/1M) | Output ($/1M · Neurons/1M) |
| --- | --- | --- | --- |
| `@cf/openai/gpt-oss-120b` | Worker (stronger) | $0.35 · 31,818 | $0.75 · 68,182 |
| `@cf/openai/gpt-oss-20b` | Worker (cheaper) | $0.20 · 18,182 | $0.30 · 27,273 |
| `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | Independent judge | $0.293 · 26,668 | $2.253 · 204,805 |

## 3. Worked-Out Cost Comparison on Step 2's Saved `trace.json` (Anthropic Ref Only)

Tokens from `trace.json` (`recorded_fixture_not_live`): **1200 input / 157 output**.

| Call | Input tokens | Output tokens | Sonnet ref cost | Haiku ref cost |
| --- | --- | --- | --- | --- |
| Turn 1 (tool_use) | 420 | 65 | $0.001490 | $0.0000745 |
| Turn 2 (end_turn) | 780 | 92 | $0.002480 | $0.0001240 |
| **Total per job** | **1200** | **157** | **$0.003970** | **$0.0001985** |

- **Per-token cost ratio (unrounded math):** Sonnet reference is **20.0×** Haiku reference for the same token count.
- **20-job reference eval cost (excluding judge calls):** Sonnet ≈ **$0.079400** · Haiku ≈ **$0.003970**.
- **Illustrative rework sensitivity** *(example math only, NOT measured error rates — if a human accountant spends $2.00 to catch & fix one wrong categorization):*
  - At 0% error: Sonnet **$0.003970** vs. Haiku **$0.0001985**.
  - If Haiku missed 5% (1 of 20) more than Sonnet: Haiku effective cost rises by **$0.10/job** → **$0.1001985** vs. Sonnet **$0.003970** (*illustrates why accuracy / cost per successful job matters more than token price alone!*).

## 4. Known Chart-of-Accounts Limitations (Frozen Step 2 Demo CoA)

Step 2's frozen `src/tools.ts` contains only 8 demo codes (`4000`, `1200`, `5000`, `5100`, `5200`, `5300`, `5400`, `5999`) and defines `5999` as **`Uncategorized Expense` (`type: "expense"`)**. No new account codes were invented in Step 6 to keep Step 2 frozen. As a result:

- **`GC-18` (held-out awkward, `7,450.00 CR`):** Net **credit inflow**, not an expense. `5999` is strictly a demo review placeholder; production needs a neutral `Needs Human Review` suspense account.
- **`GC-19` (costly, `ATM CASH WITHDRAWAL SELF 15,000.00 DR`):** Owner-drawings risk; **NOT** a confirmed business expense. Production needs an equity `Owner Drawings` account / neutral review suspense account.
- **`GC-20` (held-out costly, `FAMILY SCHOOL FEE TRANSFER 18,500.00 DR`):** 100% personal expenditure (Income Tax Ordinance 2001 §21(h) — disallowed deduction). `5999` is strictly a demo review placeholder; production **must** route this to equity `Owner Drawings / Personal`, never deductible expense.
- **`GC-17` (awkward, shared home electricity):** Mixed personal/business utility requiring apportionment; personal portion must never remain in deductible expense.
- **`GC-06` (common, `1200`):** Valid only under the accrual precondition stated in `context` (gross payout clearing an already-booked `DR 1200 / CR 4000` receivable).
- **Cash-basis simplifications (`GC-04`, `GC-05`, `GC-07`, `GC-11`):** No Inventory asset, Deferred Revenue liability, or contra-revenue accounts exist in the frozen 8-code demo CoA.

## 5. Live Cloudflare Workers AI Evaluation Summary (`$0`, Code Check Separate from LLM Judge)

### 5A. Historical Run #1 — Tuning (`max_tokens: 180`, Preserved in `cf-tuning-results.json`)

- **HTTP calls:** `60 / 60` (`maxRetries: 0`, `stoppedEarly: none`) · **Neurons:** `787.11 / 10,000` · **Modeled USD (worker + judge):** `$0.008656` · **Actual billed:** `$0`.
- **SHA-256:** `AC1D9EC8E79C7A0B6BAA8A599D78F394D978E7821FC7EC34F7CEA94D1086D6AD` (preserved unchanged).

| Provider | Split | Exact Code Score | LLM Judge (`reason_quality`) | Provider Err | Parsing Err | Accounting Err | Tokens (in/out) | Modeled Cost / Job |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gpt-oss-120b (CF Workers AI) | `tuning` | **8/15** (53.3%) | 15/15 sound (0 weak, 0 wrong, 0 err) | 0 | **7** | 0 | 3,044 / 2,519 | $0.000197 |
| gpt-oss-20b (CF Workers AI) | `tuning` | **1/15** (6.7%) | 13/15 sound (0 weak, 2 wrong, 0 err) | 0 | **14** | 0 | 3,044 / 2,700 | $0.000095 |

- **Root cause found:** All **21** failures stopped at **exact `180` output tokens** (`missing_category_label`; e.g., `GC-01` returned `""`, `GC-02` returned `"Suggested category:"`) because `gpt-oss` internal reasoning hit the `180`-token cap.
- **Judge failure caught:** On empty `GC-01` (`output: ""`), the Llama `3.3 70B` judge returned `pass: true, score: 1.0` (*"Matches bank line facts as courier fee"*).
- **Fixes applied before Run #2:** Raised `WORKER_MAX_TOKENS` from `180` → **`512`** and added `shouldRunJudge()` to skip calling the judge on empty, `finish_reason: "length"`, or `missing_category_label` outputs.

### 5B. Final Measured Results — Tuning v2 (`cf-tuning-results-v2.json`) & Held-Out (`cf-heldout-results.json`)

- **Tuning v2:** `59 / 60` HTTP calls (`1` truncated output skipped the judge!) · `863.76` Neurons · `$0.009499` modeled (worker + judge) · **`$0` billed** · SHA-256 `11B3E50412ADF946184142F366363FF73B4F8B432F9915F64B0FB3033223B27D`.
- **Held-out (`5` untouched cases):** `20 / 20` HTTP calls · `281.88` Neurons · `$0.003100` modeled (worker + judge) · **`$0` billed**.
- **Combined 3-run total today:** **`1,932.75 / 10,000` Neurons (`19.3%` of free cap)** · **`$0` actual billed cost**.

| Provider | Split | Exact Code Score | LLM Judge (`reason_quality`) | Provider Err | Parsing Err | Accounting Err | Tokens (in/out) | Total Cost (worker) | Cost / Job |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gpt-oss-120b (CF Workers AI) | `tuning` | **14/15** (93.3%) | 14/15 sound (1 weak, 0 wrong, 0 err) | 0 | 0 | 1 | 3044 / 3059 | $0.003360 | $0.000224 |
| gpt-oss-20b (CF Workers AI) | `tuning` | **14/15** (93.3%) | 13/14 sound (1 weak, 0 wrong, 0 err; 1 skipped) | 0 | 1 | 0 | 3044 / 4153 | $0.001855 | $0.000124 |
| gpt-oss-120b (CF Workers AI) | `held_out` | **4/5** (80.0%) | 5/5 sound (0 weak, 0 wrong, 0 err) | 0 | 0 | 1 | 1010 / 930 | $0.001051 | $0.000210 |
| gpt-oss-20b (CF Workers AI) | `held_out` | **4/5** (80.0%) | 5/5 sound (0 weak, 0 wrong, 0 err) | 0 | 0 | 1 | 1010 / 1263 | $0.000581 | $0.000116 |

### 5C. Detailed Failed-Case Analysis (Tuning v2 + Held-Out)

| Case | Split | Provider | Expected | Extracted | Error Type | Tokens (in/out) | Modeled Cost | Root Cause & Lesson |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`GC-16`** | `tuning` | gpt-oss-120b | `5999` | **`5000`** | **`accounting_error`** | 200 / 313 | $0.000305 | **Real misclassification:** `SUPERMART PURCHASE 9,200.00 DR` (mixed store, no itemized receipt) was booked to `5000 COGS` instead of escalating to human review (`5999`). Shows missing-receipt rules need deterministic escalation, not model guessing. |
| **`GC-06`** | `tuning` | gpt-oss-20b | `1200` | `none` | **`parsing_error`** | 230 / 512 | $0.000200 | **Truncation at `512` tokens:** `COURIER COD SETTLEMENT BATCH #B-19` (complex accrual precondition) consumed all 512 output tokens before emitting the label (`missing_category_label`). Bug fix worked: judge call was cleanly **skipped**. |
| **`GC-18`** | `held_out` | gpt-oss-120b | `5999` | **`5100`** | **`accounting_error`** | 207 / 225 | $0.000241 | **Real misclassification (credit inflow → expense):** `COURIER ADJUSTMENT NET CREDIT 7,450.00 CR` (bundled sale minus fees/RTO) was booked to `5100 Courier & COD Fees` (`expense`). |
| **`GC-18`** | `held_out` | gpt-oss-20b | `5999` | **`5100`** | **`accounting_error`** | 207 / 316 | $0.000136 | **Same real misclassification:** Net **credit inflow** booked to `5100 Courier & COD Fees` (`expense`). Confirms production requires a neutral `Needs Human Review` suspense account and deterministic split-line checks. |

### 5D. Why the LLM Judge Is NOT Authoritative

Two independent live failures prove the Meta Llama `3.3 70B` judge **cannot** be treated as authoritative:
1. **Run #1 `GC-01` (`output: ""`):** Judge returned `pass: true, score: 1.0` (*"Matches bank line facts as courier fee"*) on a **completely empty** worker response.
2. **Held-Out `GC-18` (both models output `5100` instead of `5999`):** Judge returned **`5/5 sound`** — approving the reasoning for **wrong accounting codes** that booked a net credit inflow to an expense account.

**Design rule reinforced:** Deterministic **code checks** (exact category code, `DR/CR` sign sanity, missing-receipt escalation) are **always authoritative**. The LLM judge is advisory only and must be calibrated against a human accountant sample before relying on it.

## 6. Model Limitations, Human-Review Requirements & NOT Production-Ready

- **Model choice is provisional only** (`gpt-oss-120b` showed zero truncations across all 20 cases vs. `gpt-oss-20b`'s `GC-06` truncation, at `~$0.000094–$0.000100/job` more in modeled cost).
- **Mandatory human review required** for: all unreceipted purchases (`GC-16`), shared personal/business bills (`GC-17`), bundled net settlements (`GC-18`), owner ATM withdrawals (`GC-19`), personal §21(h) items (`GC-20`), and any line where `CR/DR` sign conflicts with account type.
- **NOT production-ready:** No qualified Pakistani CA has signed off the 20 draft classifications; frozen Step 2's CoA lacks `Owner Drawings` / neutral `Needs Human Review` accounts; Anthropic Sonnet/Haiku were not tested live; real customer data must never go to demo prototypes without paid/zero-retention contracts, proper accounting rules, and human oversight.

## 7. Reproducing Offline (No Further API Calls / No Held-Out Re-Runs)

- Validate offline tests: `node --experimental-strip-types --test step6-eval.test.ts`
- Regenerate Section 5B tables directly from saved JSONs without calling any API:
  `node --experimental-strip-types eval-runner.ts --tuning-results cf-tuning-results-v2.json --heldout-results cf-heldout-results.json`
  *(Note: running `eval-runner.ts` overwrites this report with the compact template; keep the Run #1 / `GC-16` / `GC-06` / `GC-18` narrative above in version control.)*
