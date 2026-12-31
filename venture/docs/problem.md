# Problem Hypothesis — Ledger Desk (Step 9)

*Status: **TESTABLE HYPOTHESIS (UNVALIDATED)** (`2026-12-31`, `$0`). Zero customer interviews, surveys, or revenue exist yet. Every number below is a **guess written to be tested and proved wrong** in Step 12 — NOT a fact.*

---

## 1. The Problem Statement (Final Sharpened Version — v4)

> **Who:** Owners of small Pakistani online clothing brands selling primarily through Instagram, Facebook, or WhatsApp on Cash on Delivery (COD) with roughly 50–500 orders per month and no full-time in-house accountant.
>
> **How often:** At every courier payout cycle and at month-end close (at least once per month).
>
> **How badly (past events a stranger can check):** Within the last 60 days, the owner spent **4+ hours in one month** matching courier CSV/WhatsApp settlement sheets against bank deposits and order chats, **spotted at least one missing/short COD payout, unrecorded RTO fee, or unexpected deduction** (or could not state their actual net profit after returns, courier fees, packaging, ads, and garment cost within 15 minutes).
>
> **What they do today (current alternative):** Track orders in WhatsApp/Instagram DMs and Excel/Google Sheets/notebooks, check bank alerts manually against courier portals, guess profit from cash left in the bank, or leave reconciliation undone — rather than hiring a dedicated bookkeeper.

*Note on wording:* Every clause can be **confirmed or refuted** by asking about the **last 30–60 days** in a stranger interview. Nothing mentions "AI", "software", or "Ledger Desk".

---

## 2. Version History (Sharpening Rounds — Gilsdorf Testability Out of 10)

| Version | Statement | Testability (/10) | What Was Vague / What Changed |
| --- | --- | --- | --- |
| **v1** *(raw draft)* | "Small online businesses struggle with accounting and tracking their COD orders and profit, and need an easier financial tool." | **2.5/10** | Names an industry ("online businesses"), uses untestable words ("struggle", "easier"), omits frequency, cost/loss, and current alternative, and pitches a solution ("tool"). |
| **v2** *(narrowed vertical)* | "Small Pakistani online clothing sellers on Instagram, Facebook, and WhatsApp using COD have trouble reconciling courier payments, returns, and monthly profit every month." | **5.0/10** | Fixes *who* and *how often*, but still says "have trouble" (unmeasurable), gives no order band, no hours/loss threshold, and no current alternative. |
| **v3** *(added effort & alternative)* | "Pakistani online clothing brands doing 50–500 COD orders/month spend several hours each month matching courier sheets to bank credits in Excel or notebooks, losing track of returns and actual profit." | **7.0/10** | Adds order band and current alternative, but "several hours" and "losing track" are still fuzzy; a polite owner could say "yes" without recounting a real recent event. |
| **v4** *(final testable hypothesis)* | See Section 1 above: specifies **last 60 days**, **4+ hours in one month**, **at least one missed/short payout, unrecorded RTO fee, or inability to state net profit within 15 minutes**, and explicit **current alternatives** (WhatsApp/Sheets/bank alerts/doing nothing). | **9.0/10** | Every clause maps to a concrete past event an owner can confirm or deny; removes all solution language. *(Held at 9.0, not 10, until real sellers confirm natural phrasing in Step 12 — e.g., they may say "payout short aaya" or "RTO ka charge kat gaya", not "reconciliation".)* |

---

## 3. Facts, Assumptions, and Unknowns

| Category | Item | Basis |
| --- | --- | --- |
| **Fact** | Finalized target vertical is small Pakistani online clothing sellers (Instagram/Facebook/WhatsApp COD). | Founder decision (`step-07-done`, `25d5428`). |
| **Fact** | Ledger Desk's demo prototype (`tiny-worker`) missed unreceipted `GC-16` (`5000` vs `5999`) and net credit `GC-18` (`5100` vs `5999`), and Llama `3.3 70B` judge approved wrong answers. | Step 6 measured Cloudflare Workers AI runs (`eval-report.md`). |
| **Fact** | Courier settlements in Pakistan now involve Finance Act 2025 withholding (§6A / §153(2A)) and circular cash limits (§21(s)) — PDF details still pending CA confirmation. | Step 8 research (`ksor-source-verification.md`, rules kept `draft`). |
| **Assumption** | Target sellers actually spend 4+ hours/month reconciling COD and experience unexplained shortfalls or profit blindness. | Unvalidated hypothesis (tested in Step 12). |
| **Assumption** | Target sellers will voluntarily export and share **redacted** CSV/PDF courier and bank files with an outside service. | Unvalidated hypothesis (tested in Step 12). |
| **Assumption** | Target sellers lose enough PKR or time to pay a recurring monthly fee covering human review time. | Unvalidated hypothesis (tested in Steps 12–13). |
| **Unknown** | Real courier CSV column formats, adjustment codes, RTO charge timing, and WHT lines across PostEx/TCS/Leopards/Trax. | Must collect anonymized real samples in Step 12. |
| **Unknown** | Whether sellers care more about *missing courier payouts* vs. *knowing true net profit* vs. *tax/NTN compliance*. | Must observe in Step 12 interviews. |
| **Unknown** | Exact willingness-to-pay band (PKR/month) and trust barrier for remote bookkeeping help. | Must test in Steps 12–13. |

### Full Candidate Assumption List (From `vertical-decision.md` & `venture/ksor/`)
1. Pain happens frequently enough (monthly/weekly) to matter.
2. Time lost (4+ hrs/mo) or money lost (short payouts/RTO/returns) is genuinely costly.
3. Owners cannot already solve it cleanly using free courier dashboards + Google Sheets.
4. Owners trust an outside startup/service enough to share redacted order/courier/bank CSVs.
5. Owners are the solo budget holders (no committee needed) and will pay recurring PKR/month.
6. We can actually reach 20 target clothing sellers within a month at `$0`.
7. Required accounting/tax rules can be verified & signed off by a qualified Pakistani CA (`human:expert`) at affordable cost.
8. Human review time per monthly close fits inside a price small sellers can afford (positive unit economics).

### The Three Riskiest Assumptions (Decided Before Step 12 Interviews)

*(Ranked by cost of being wrong: if any one fails, the current business model breaks.)*

| Rank | Riskiest Assumption | What Must Be True | Past-Tense Step 12 Interview Question | Measurable Kill Criterion *(Pre-Committed)* | Action If False |
| --- | --- | --- | --- | --- | --- |
| **RA-1** *(highest)* | **Costly, frequent pain & active problem-solving** — Sellers experience real recurring COD errors or profit blindness severe enough to pay for help. | Sellers recount concrete recent losses/hours and already tried *some* fix (spreadsheet, part-time clerk, courier ticket, or lost money). | *"Walk me through the last time a courier settlement landed in your bank account. How did you check it, how long did it take, and when was the last time an amount looked wrong or missing?"* | **Fewer than 5 of 10** interviewed target sellers report spending **4+ hours/month** OR spotting a **short/missing payout, unrecorded RTO deduction, or profit gap in the last 60 days** (or **fewer than 3 of 10** currently pay/attempt a workaround). | **Pause building.** Change either the problem (e.g., focus only on courier-claim recovery or tax prep) or the buyer segment (larger 300–2,000+ order/mo stores). |
| **RA-2** *(second)* | **Data-sharing trust** — Sellers will share **redacted** order/courier CSV exports and bank credit lines with an outside service (zero bank logins). | Sellers already export CSVs from courier portals and are comfortable sharing redacted monthly files under a written privacy/confidentiality note. | *"The last time you asked someone — a friend, accountant, or VA — to help check your orders or accounts, what files did you actually send them, and was there anything you refused to share?"* | **Fewer than 4 of 10** target sellers can show/describe an exportable courier statement AND say they have shared (or agree to share a **redacted** sample in a pilot) without refusing on privacy grounds. | Pivot delivery away from hosted remote review toward **local/in-host self-serve tools** (e.g., zero-upload client-side CSV matcher) or require CA-firm partnership for trust. |
| **RA-3** *(third)* | **Willingness to pay covers human review** — Sellers value a finished monthly close enough to pay a fee covering review time (remembering Step 6 showed AI cannot run unreviewed). | Target sellers already spend PKR on bookkeeping/clerks/tools OR suffered a concrete PKR loss large enough that a monthly close fee is clearly smaller than the loss. | *"In the last six months, have you paid anyone — a munshi, freelancer, accountant, or app — to track your orders, courier payouts, or profit? How much did you pay, and what stopped you from paying more?"* | **Fewer than 3 of 10** report either paying **>= PKR 5,000/month** today OR losing **>= PKR 10,000 in the last 90 days** to tracked COD/return/deduction mistakes. *(Threshold is provisional; recalibrated with real PKR quotes in Step 13.)* | Drop "human-reviewed monthly close" for tiny 50–150 order sellers; shift upmarket to **higher-volume Shopify/WooCommerce clothing brands** OR switch to **software-assisted self-serve** once CA-reviewed rules stabilize. |

---

## 4. Devil's-Advocate Case Against (And What Changed)

### Strongest Case Against Solving This Problem
> *"Small Pakistani Instagram/WhatsApp clothing sellers (50–500 orders/mo) run on razor-thin margins, already see payout summaries inside PostEx/Trax/TCS dashboards, and are used to free Google Sheets or a cheap family helper. They rarely keep formal accrual books or file full company accounts, so 'reconciliation and net profit' feels like a nice-to-have chore, not a burning bill. Worse, your own Step 6 tests proved AI makes costly errors (`GC-16`, `GC-18`) — so you need a human accountant to review every close. Small sellers won't pay enough PKR/month to cover a CA's time. You're building an unviable, low-margin manual service disguised as AI."*

### What Changed Because of This Argument
1. **Tightened RA-1 kill criterion** to require **concrete last-60-day losses/hours AND active workarounds** — polite complaints don't count.
2. **Made RA-3 explicitly test `>= PKR 5,000/month` spend or `>= PKR 10,000/90-day` loss** *before* assuming "finished work first" has viable unit economics.
3. **Removed "AI" and "full bookkeeping" jargon from the Step 12 test:** ask about real payout shortfalls, RTO charges, and bank deposits in the owner's own words.
4. **Added a clear upmarket escape hatch:** if tiny 50–150 order sellers won't pay enough to cover human review, shift to higher-volume clothing brands (300–2,000+ orders/mo) instead of subsidizing losses.

### What I Chose NOT to Change (and Why)
- **Kept the narrow vertical (small Pakistani online clothing COD sellers):** Broadening to "all SMBs" before talking to even 10 sellers breaks Steps 7–8 focus and produces conflicting interviews. Step 12 tests this exact beachhead first; the kill criteria govern any pivot afterward.

---

## 5. Post-Audit Refinements *(Founder-Approved `2027-01-01` — Original Sections 1–4 Preserved Verbatim)*

*Originally added `2026-12-31` after cross-checking Step 09 against Step 10 live market findings and Step 11's AI simulation rehearsal. All five refinements were **approved by the founder on `2027-01-01`**. **Original risk criteria and thresholds in Sections 1–4 remain preserved verbatim above**, and **all three assumptions (`RA-1`, `RA-2`, `RA-3`) remain `UNVALIDATED` (`0/10` real interviews held).***

| # | Audit Finding | Original Text (Preserved Above) | Approved Refinement | Founder Decision |
| --- | --- | --- | --- | --- |
| **1** | **Time-window mismatch (`60d` vs `90d` vs `6mo`)** | `RA-1` checks **last 60 days** (hours / gap / profit blindness); `RA-3` checks **last 6 months** spend OR **last 90 days** loss. | Keep those three windows **explicitly labelled as separate columns** in Step 12 debriefs (`last_30d_hours`, `last_60d_gap_or_profit`, `last_90d_unrecovered_loss`, `last_6mo_paid_help`) — *never merge or double-count one incident across windows*. | **Approved (`2027-01-01`)** |
| **2** | **Temporary delay vs. unrecovered loss (`RA-3`)** | *"losing **`>= PKR 10,000`** in the last 90 days to tracked COD/return/deduction mistakes."* | Keep `>= PKR 10,000` visible, and define **two separate tags**: **(a) Unrecovered loss** (never reimbursed after courier dispute / 30+ days) — counts toward `RA-3`; **(b) Temporary cashflow delay** (resolved/cleared in next payout) — logged as secondary friction only, **NOT** counted as lost PKR. | **Approved (`2027-01-01`)** |
| **3** | **Stated willingness vs. actual sharing (`RA-2`)** | *"say they have shared (or agree to share a **redacted** sample in a pilot) without refusing on privacy grounds."* | Split scoring into two tiers: **Strong behavioural pass** = actually shared redacted files before (or hands over one redacted sample during pilot); **Weak stated-only pass** = verbally *"agrees to share"* without handing over a file. Count **only strong passes** against the `4/10` kill criterion — or note stated-only clearly. | **Approved (`2027-01-01`)** |
| **4** | **Missing free software competitors in alternatives** | Section 1 mentions Sheets, WhatsApp/IG DMs, notebooks, bank alerts, and doing nothing — **omits live free tiers** found in Step 10. | Add verified **free software alternatives** to the competitive baseline (caveat: *Shopify apps require a Shopify store; IG/WhatsApp-only sellers may not qualify!*): **ShipOps** (free up to 300 orders/mo; paid from `$9.99/mo`, [shipops.app](https://shipops.app/)), **Courierify** (free up to 300 bookings/mo, [courierifyapp.com](https://courierifyapp.com/)), and **Zoho Books Global** (free micro tier; Standard `$10/mo` annual / `$12/mo` monthly, [zoho.com/books/pricing](https://www.zoho.com/books/pricing/)). | **Approved (`2027-01-01`)** |
| **5** | **Size-band gap (`50–500` vs `<30` / `>1,500`)** | `problem.md` specifies **50–500 orders/mo**, while `target-profile.md` excludes **<30** and **>1,500**. | Define exact Step 12 buckets: **`<30`** = exclude (hobbyist); **`30–49`** = interview only as **edge/context** (exclude from primary `RA-1/2/3` denominator); **`50–500`** = **Primary Target Cohort** (counts toward kill criteria); **`501–1,500`** = **Secondary Upmarket Cohort** (logged separately to test the upmarket escape hatch without diluting the beachhead!); **`>1,500`** = exclude (dedicated finance team). | **Approved (`2027-01-01`)** |
| **6** | **Validation status honesty** | Unvalidated hypothesis (`0` interviews). | **Keep `RA-1`, `RA-2`, and `RA-3` explicitly `UNVALIDATED` (`0/10` real interviews held)** until real Step 12 conversations are debriefed and logged. Neither Step 10 desk research nor Step 11's AI simulation counts as validation. | **Confirmed rail** |
