# Local Runtime Audit, Provisional Model Choice & Quality Bar (Step 6)

> **Honest status (updated 2026-12-24):**
> - **Cloudflare Workers AI live eval (open-weight models, `$0` Free Plan):** **COMPLETED** — Run #1 (`max_tokens: 180`), Tuning v2 (`15` cases, `max_tokens: 512`), and Held-out (`5` cases, `max_tokens: 512`) ran against `Workers Free` (`No payment method on file`, **`1,932.75 / 10,000` Neurons**, **`$0` billed**).
> - **Anthropic Sonnet vs. Haiku live API eval:** **NOT RUN** (deferred under strict `$0` / no-card rule; arithmetic only on Step 2's `trace.json`).
> - **Production readiness:** **NOT production-ready.** No model has passed all pre-charging quality gates, and no qualified Pakistani CA has approved the 20 draft classifications.

---

## 1. Local Machine & Free-Tier Audit (`$0`, Read-Only)

Checked on **2026-12-23** without installing local models or enabling billing:

| Item | Verified Result |
| --- | --- |
| **CPU / RAM / Disk** | `i3-1115G4` (4 cores) · `15.75 GB` RAM (`7.28 GB` free) · `66.1 GB` free disk (`C:\`) |
| **Local LLM runtimes / weights** | **None installed** (`ollama`, `lms`, `llama-cli`, `llama-server`, `llamafile`, `vllm`, `jan`, `gpt4all`, `koboldcpp`, `mlx_lm` all missing; all model dirs absent) |
| **Claude.ai Free / Anthropic API** | Consumer chat has no API key; Console API has no permanent free tier (blocked under no-card/no-trial rule) |
| **Google AI Studio Free Tier** | Checked live: `Gemini Helium` only (`5 RPM / 250K TPM / 20 RPD`) — insufficient for 2 models + judge |
| **GroqCloud Free Tier** | Accessible in Pakistan, no card; live `Settings → Limits` stopped at login gate (zero keys/calls) |
| **Cloudflare Workers AI Free Tier** | **Verified & USED:** account `7c80393da1feab5c0cf70dacd8b57c55`, `Workers Free · Active`, `No payment method on file`, `10,000 Neurons/day` hard cap, `Zero data retention` badge on all 3 models used |

---

## 2. Verified Live Results vs. Reference Calculations vs. Assumptions

### 2A. Live Measured Cloudflare Workers AI Results (`$0` Actual Cost)

| Run / Split | Model | Exact Code | LLM Judge (`reason_quality`) | Provider / Parsing / Accounting Err | Tokens (in/out) | Modeled Cost / Job |
| --- | --- | --- | --- | --- | --- | --- |
| Run #1 (`max_tokens: 180`, tuning 15) | `gpt-oss-120b` | `8/15` (`53.3%`) | `15/15` sound *(incl. empty `GC-01`!)* | `0 / 7 / 0` | `3,044 / 2,519` | `$0.000197` |
| Run #1 (`max_tokens: 180`, tuning 15) | `gpt-oss-20b` | `1/15` (`6.7%`) | `13/15` sound, `2` wrong | `0 / 14 / 0` | `3,044 / 2,700` | `$0.000095` |
| **Tuning v2 (`max_tokens: 512`, 15)** | **`gpt-oss-120b`** | **`14/15` (`93.3%`)** | `14/15` sound, `1` weak | `0 / 0 / 1` (`GC-16`) | `3,044 / 3,059` | `$0.000224` |
| **Tuning v2 (`max_tokens: 512`, 15)** | **`gpt-oss-20b`** | **`14/15` (`93.3%`)** | `13/14` sound, `1` weak (`1` skipped) | `0 / 1 / 0` (`GC-06`) | `3,044 / 4,153` | `$0.000124` |
| **Held-out (`max_tokens: 512`, 5)** | **`gpt-oss-120b`** | **`4/5` (`80.0%`)** | `5/5` sound *(incl. wrong `GC-18`!)* | `0 / 0 / 1` (`GC-18`) | `1,010 / 930` | `$0.000210` |
| **Held-out (`max_tokens: 512`, 5)** | **`gpt-oss-20b`** | **`4/5` (`80.0%`)** | `5/5` sound *(incl. wrong `GC-18`!)* | `0 / 0 / 1` (`GC-18`) | `1,010 / 1,263` | `$0.000116` |

- **Observed failure modes:**
  - **`GC-16` (`accounting_error`, `gpt-oss-120b`, tuning):** Booked unreceipted `SUPERMART PURCHASE 9,200.00 DR` to `5000 COGS` instead of escalating to human review (`5999`).
  - **`GC-06` (`parsing_error`, `gpt-oss-20b`, tuning):** Complex accrual prompt consumed all `512` output tokens before outputting a category label; `shouldRunJudge()` cleanly skipped the judge (`59/60` calls).
  - **`GC-18` (`accounting_error`, BOTH models, held-out):** Booked bundled net **credit inflow** (`7,450.00 CR`) to `5100 Courier & COD Fees` (`expense`), confirming that production needs a neutral `Needs Human Review` suspense account and split-line rules.
- **Judge reliability (proven NOT authoritative):** Meta Llama `3.3 70B` returned `sound` on empty `GC-01` (Run #1) and on both wrong `5100` answers for `GC-18` (held-out). Code checks are always authoritative; judge output is advisory only.

### 2B. Reference Math & Unmeasured Assumptions (Separate From Live Runs)

| Category | Item | Exact Value / Status |
| --- | --- | --- |
| **Recorded fixture** | Step 2 `trace.json` (`1,200` in / `157` out) | `$0.005955` at illustrative `$3/$15` rate |
| **Published ref math** | Anthropic Sonnet vs. Haiku (`2026-12-23`, NOT run live) | Sonnet **`$0.003970`/job** vs. Haiku **`$0.0001985`/job** (`20.0×` ratio) |
| **Assumption** | Human fix cost per wrong category | `$2.00` / error (unmeasured placeholder for sensitivity math) |
| **Assumption** | Real Pakistan customer bank-line error rate | **UNMEASURED** (20 synthetic cases is a small pilot benchmark, not production stats) |
| **Assumption** | Human-vs-judge agreement % | **UNMEASURED** (not yet calibrated against a Pakistani accountant sample) |

---

## 3. Provisional Model Choice (NOT Final / NOT Production-Ready)

- **Provisional preference (open-weight Cloudflare Workers AI tested):** **`@cf/openai/gpt-oss-120b`** over `@cf/openai/gpt-oss-20b`.
  - **Why:** Both scored `14/15` tuning and `4/5` held-out (`GC-18` failed on both), **but** `gpt-oss-120b` had **zero truncations (`0` parsing errors)** across all 20 cases, while `gpt-oss-20b` hit `512` tokens and truncated on `GC-06` (`missing_category_label`).
  - **Cost trade-off:** `gpt-oss-120b` costs `~$0.000094–$0.000100/job` more in modeled paid-tier rate (`$0.000210–$0.000224` vs. `$0.000116–$0.000124`). At an illustrative `$2.00` human fix cost per error, avoiding even **1 extra failure per 20,000 jobs** pays for the entire difference.
- **Still provisional because:** Neither model passed `GC-18` (held-out), `gpt-oss-120b` missed `GC-16` (unreceipted vendor), the sample size is only 20 synthetic cases, no CA has signed off, and Anthropic Sonnet/Haiku remain untested live.
- **Mandatory human-review requirements (even in pilot):** Always route to a human when (a) no itemized receipt exists (`GC-16`), (b) personal/business spending is mixed (`GC-17`), (c) a courier line is a bundled net credit (`GC-18`), (d) cash withdrawal / owner draw risk appears (`GC-19`), (e) personal §21(h) spending appears (`GC-20`), or (f) `CR/DR` sign conflicts with the suggested account type.

---

## 4. Measurable Pre-Charging Quality Bar (Pass / Fail Gates)

Before Ledger Desk charges any customer for automated bank-line categorization, **all six gates** must pass on **expert-approved** data:

| # | Gate | Metric & Threshold (Provisional) | Current Measured Status |
| --- | --- | --- | --- |
| **1** | **CoA safety** | Equity `Owner Drawings` & neutral `Needs Human Review` suspense replace frozen Step 2 `5999` expense bucket | **NOT MET** (frozen demo CoA) |
| **2** | **Expert-verified golden set** | `100%` of golden cases signed by qualified Pakistani CA/tax practitioner | **NOT MET** (volunteer packet pending) |
| **3** | **Common-case accuracy (held-out)** | **≥ 90%** exact code match on held-out `common` cases (expanded set) | **PARTIAL** (`3/3` on tiny synthetic sample; overall held-out `4/5` = `80%`, failed `GC-18`) |
| **4** | **Zero costly errors** | **0%** tolerance for booking personal §21(h) or owner draws as deductible expense | **PARTIAL** (`GC-20` flagged on held-out; `GC-18` net credit wrongly hit `5100` expense) |
| **5** | **Judge calibration (Step 6 Q3)** | Independent judge agrees with human grader on **≥ 85%** of a sample | **NOT MET** (Llama `3.3 70B` passed empty `GC-01` & wrong `GC-18` — **not authoritative**) |
| **6** | **Effective unit economics** | `(API cost/job + measured error rate × measured human fix cost)` leaves positive margin | **NOT MET** (real pilot rework unmeasured; modeled CF token cost only `~$0.00022/job`) |

> **Final verdict:** **NOT production-ready (`0` of `6` gates formally closed).** Step 6's offline scaffolding, real `$0` two-model + judge comparison, failure analysis, and documentation are complete; external CA sign-off, production CoA expansion, token revocation, Defence 1 video, and `step-06-done` commit/tag remain open.
