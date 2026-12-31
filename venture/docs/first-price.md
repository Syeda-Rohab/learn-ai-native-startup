# First Price & Unit Economics — Ledger Desk (Step 13)

*Status: **PAPER MODEL ONLY (`2027-01-01`, `$0`) — ZERO REAL INTERVIEW QUOTES YET.** Every unmeasured number below is honestly labelled **`guessed`** (or **`unknown`**) until Step 12 interviews supply **`quoted`** buyer spend and pilots supply **`measured`** review minutes.*

*Source code & tests:* [`venture/toolkit/cost-model/model.ts`](../toolkit/cost-model/model.ts) · [`model.test.ts`](../toolkit/cost-model/model.test.ts) (`6/6` tests passing, strict `tsc --noEmit` exit `0`).

---

## 1. Cost Model Inputs & Evidence Labels (`200 orders/month` Baseline, `PKR 276 = $1 USD`)

*Label taxonomy note:* `model.ts` enforces the three academy labels **`measured`** (live-counted/timed in repo), **`quoted`** (published external rate or real interviewee figure), and **`guessed`** (assumption needing testing). In this memo only, **`unknown`** marks missing inputs that do **not** yet have a verified figure (e.g., real Step 12 buyer spend and fixed monthly overhead).

| Input | Value | Label | Source / Caveat |
| --- | --- | --- | --- |
| Exchange rate (`fxPkrPerUsd`) | `PKR 276 / USD` | **`quoted`** *(rounded)* | Published SBP interbank close `2026-12-31` (`276.05` rounded to `276` as a planning FX assumption) |
| `categorize_transactions` tokens/item | `202.93 in / 203.93 out` | **`measured`** | Live Step 6 `eval-report.md` (`cf-tuning-results-v2.json`, `gpt-oss-120b`: `3,044 in / 3,059 out` over 15 items) |
| `match_cod_settlements` tokens | `0 in / 0 out` | **`measured`** | Deterministic integer-paisa matcher (`plain_code`, Step 3 pattern) |
| `draft_monthly_report_narrative` tokens | `1,200 in / 157 out` | **`guessed`** | Derived from Step 2 `trace.json` (`"mode": "recorded_fixture_not_live"` — **NOT** a live model measurement) |
| `categorize_transactions` items/mo | `40` lines | **`guessed`** | Unvalidated estimate for a 200-order/mo clothing brand |
| `draft_exception_questions` items & tokens | `8` items (`450 in / 180 out`) | **`guessed`** | Unvalidated assumption |
| `runtimeUsdPerJob` | `$0.02 / mo` | **`guessed`** | Paid-tier Workers + Neon share (`$0` while inside free caps) |
| `reviewMinutesPerJob` | `45 min / mo` | **`guessed`** | **Critical unknown** — must be timed in real pilot |
| `reviewerHourlyUsd` | `$5.00/hr` (junior) · `$15.00/hr` (CA) | **`guessed`** *(unverified)* | No confirmed Pakistani CA retainer quote yet (actual CA rate is **`unknown`** and may be higher) |
| Buyer spend today (`INT-NN` quotes) | **`unknown` (`0` real quotes)** | **`unknown`** *(prose-only)* | Step 12 interviews NOT yet conducted — **zero quotes invented** |
| Monthly fixed overhead (support, compliance, admin) | **`unknown`** *(illustrative `PKR 100,000/mo` used solely for break-even math)* | **`unknown`** *(illustrative `guessed`)* | Shown solely to demonstrate break-even formula; not in `model.ts` |

---

## 2. Monthly Cost Per Closed Customer Across Rate Cards (`45 min` Review at `$5/hr` Junior)

| Model Rate Card *(Dated)* | Tokens (in / out) | Model Cost | Runtime | Review (`45m @ $5/hr`) | Total Cost / Job | Contribution at `PKR 5,000/mo` | Margin % |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **CF Workers AI `gpt-oss-120b`** *(read `2026-12-24`, modeled paid)* | `12,917 / 9,754` | `$0.011837` *(0.3%)* | `$0.02` | `$3.75` *(99.2%)* | **`$3.7818` (`PKR 1,043.79`)** | **`PKR 3,956.21`** | **`79.1%`** |
| **Anthropic Sonnet ref** *(read `2026-12-23`)* | `12,917 / 9,754` | `$0.123378` *(3.2%)* | `$0.02` | `$3.75` *(96.3%)* | **`$3.8934` (`PKR 1,074.57`)** | **`PKR 3,925.43`** | **`78.5%`** |
| **Anthropic Haiku ref** *(read `2026-12-23`)* | `12,917 / 9,754` | `$0.006169` *(0.2%)* | `$0.02` | `$3.75` *(99.3%)* | **`$3.7762` (`PKR 1,042.22`)** | **`PKR 3,957.78`** | **`79.2%`** |

*Note:* Actual billed CF Workers AI cost under the `10,000 Neurons/day` free cap is **`$0`**; paid-tier rate above is used for honest scaling economics.

---

## 3. Pricing Options & First-Price Recommendation *(Provisional — Anchor After Step 12!)*

| Price per Closed Month | Junior Review (`$5/hr`, cost `PKR 1,043.79`) | CA Review (`$15/hr`, cost `PKR 3,113.79`) | Break-Even Customers *(illustrative `PKR 100k/mo` fixed: Junior / CA)* | Market Anchor Check (Step 10) |
| --- | --- | --- | --- | --- |
| **`PKR 3,000 / mo`** | `+PKR 1,956.21` (`65.2%`) | **`-PKR 113.79` (`-3.8%` LOSS!)** | `52` / **`N/A (loss)`** | Slightly above ShipOps (`$9.99 ≈ PKR 2,757`) & Zoho Global (`$10 annual ≈ PKR 2,760`) |
| **`PKR 5,000 / mo` *(provisional anchor)*** | **`+PKR 3,956.21` (`79.1%`)** | **`+PKR 1,886.21` (`37.7%`)** | **`26` / `54`** | Matches Step 9 `RA-3` test floor; **MUST be confirmed in Step 12!** |
| **`PKR 10,000 / mo`** *(upmarket 500–1,500 orders)* | `+PKR 8,956.21` (`89.6%`) | `+PKR 6,886.21` (`68.9%`) | `12` / **`15`** | Half of NavoBook ERP (`PKR 20,000/mo`) |
| **`PKR 15,000 / mo`** *(full close + tax pack)* | `+PKR 13,956.21` (`93.0%`) | `+PKR 11,886.21` (`79.2%`) | `8` / **`9`** | Below NavoBook ERP (`PKR 20,000/mo`) |

- **Provisional first-price recommendation (price per result = 1 accepted closed month):** **`PKR 5,000 / closed month`** *if* Step 12 confirms `50–500` order sellers spend/lose enough to justify it — **or pivot upmarket to `PKR 10,000 / mo` for `501–1,500` order brands** if CA-level review is mandatory on every close. **Never price at `PKR 3,000 / mo` with `$15/hr` CA review (`-3.8%` negative margin!).**

---

## 4. Sensitivity — The Line That Matters Most (`CF 120B`, `PKR 5,000/mo`, `45 min @ $5/hr`)

| Parameter | Base Contribution (`USD`) | At `0.5×` (`USD`) | At `2×` (`USD`) | Total Swing (`0.5×` ↔ `2×`) |
| --- | --- | --- | --- | --- |
| **`reviewMinutesPerJob`** | **`$14.3341`** | `$16.2091` | `$10.5841` | **`$5.6250`** (**`#1`**) |
| **`reviewerHourlyUsd`** | **`$14.3341`** | `$16.2091` | `$10.5841` | **`$5.6250`** (**`#1` tied**) |
| `runtimeUsdPerJob` | `$14.3341` | `$14.3441` | `$14.3141` | `$0.0300` |
| `aiTokensMultiplier` | `$14.3341` | `$14.3400` | `$14.3223` | `$0.0178` |

> **THE LINE THAT MATTERS MOST:** **Human review cost (`reviewMinutesPerJob × reviewerHourlyUsd`) moves Contribution I by `$5.6250` — approximately `317×` more than AI tokens (`$0.0178`, exact unrounded ratio `316.81×`).** Optimizing model choice saves pennies; cutting review time (better deterministic rules + owner self-clarification prop in Step 14) makes or breaks the business.

### Next Question to Test in Step 12 & Pilot
1. **Buyer spend (`Q7`, verbatim from `interview-guide.md`):** *"In the last six months, have you paid anyone — a munshi, freelancer, accountant, or app — to track your orders, courier payouts, or accounts? Roughly how much did you pay, and why did you keep or stop using them?"*
2. **Real review time (first 3 pilots):** Time every minute a human spends checking flagged lines (`GC-16`–`GC-20`-style items) and replace `45 min` (`guessed`) with **`measured`**.
