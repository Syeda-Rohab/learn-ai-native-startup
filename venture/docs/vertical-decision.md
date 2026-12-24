# Vertical decision — Ledger Desk

*Status: Vertical finalized by founder (`2026-12-24`, `$0`); eight-test evidence and Idea gate finalized in Step 15. Zero customer interviews, revenue, or market research claimed yet.*

## 1. The body of work

**Monthly COD reconciliation and a reviewed net-profit report for small Pakistani online clothing sellers and Instagram/Facebook/WhatsApp-based clothing brands selling through Cash on Delivery (COD).**

- **What is done:** (1) Reconcile COD orders with courier settlements; (2) track delivered, returned, and cancelled orders; (3) identify missing payments and settlement differences; (4) calculate actual monthly net profit; (5) generate clear, easy-to-understand financial reports — flagging unreceipted/mixed/personal items for human review.
- **For whom:** Small Pakistani online clothing sellers and Instagram/Facebook/WhatsApp-based clothing brands using COD (do **not** target every type of business yet).
- **How often:** Monthly close (with weekly payout checks where real seller cadence confirms it in Step 12).
- **What the buyer gets:** One clear, reviewed monthly financial operations pack showing delivered/returned/cancelled orders, missing courier payments, settlement differences, categorized expenses, items needing review, and actual net profit.

## 2. The eight tests

Scale: `0` (fails), `1` (unclear — open question for Steps 9, 10, or 12), `2` (passes with concrete evidence).

| # | Test | Score | Evidence or open question |
| --- | --- | --- | --- |
| 1 | It is one body of work you can name, not an industry | 2 | Founder finalized one narrow vertical and 5-part body of work: COD reconciliation, delivered/returned/cancelled tracking, missing-payment detection, actual monthly net profit, and clear reports for small Pakistani online clothing sellers. |
| 2 | It recurs, often enough to matter | 1 | Open question (Step 12): COD sellers receive courier settlements regularly and close monthly, but real cadence and urgency must be confirmed with real sellers. |
| 3 | It costs the buyer real time or money today | 1 | Open question (Steps 9 & 12): No customer interviews or revenue claimed yet; measure exact monthly hours lost and PKR lost to missing payments, deductions, and returns. |
| 4 | A buyer with a budget can say yes without a committee | 1 | Open question (Step 12): Small Instagram/Facebook/WhatsApp clothing brand owners likely decide directly, but willingness to pay is unverified. |
| 5 | You can reach at least twenty buyers in a month | 1 | Open question (Steps 11–12): Zero real seller contacts logged yet. Outreach plan below targets 20 public Pakistani clothing pages and seller communities. |
| 6 | A person can check the output, so the work can be reviewed and signed | 2 | Step 6 (`venture/toolkit/tiny-worker/eval-report.md`) demonstrated deterministic exact-code checks + human review on 20 synthetic bank lines (`GC-01`–`GC-20`); courier payouts and receipts can be verified line by line. |
| 7 | You can get the data the work needs, with the rights to use it | 1 | Open question (Steps 12–14): Synthetic data only so far; confirm sellers will voluntarily share redacted CSV/PDF exports with permission. |
| 8 | Committed domain expert (or AI-expert draft route + signature path) | 1 | No human CA committed yet. Using AI draft rules against official FBR primary sources (`venture/skills/business-or-personal/`) with named route to qualified sign-off: [Panaversity Issue #4](https://github.com/panaversity/learn-ai-native-startup/issues/4) (`PENDING`) and unpaid volunteer CA packet (`step-06-measure-an-ai-worker/accounting-expert-review-request.md`) before any customer relies on outputs. |

**Provisional total:** `10 / 16` (`2` twos, `6` ones, `0` zeros — **approved as provisional by founder, `2026-12-24`**). *No score of `2` relies on opinion or uncompleted research; all six `1`s are explicit discovery questions for Steps 9–15.*

## 3. The beachhead

**Small Pakistani online clothing sellers and Instagram/Facebook/WhatsApp-based clothing brands selling through COD (~50–500 orders/month).** *(Finalized by founder — do not change without a strong evidence-based reason.)*

- **Why narrow first:** Shared order lifecycle (garment COGS, packaging, ads, courier COD fees, deductions, returns, cancellations) keeps workflows and reconciliation rules reusable.
- **What we do NOT target yet:** Large retail chains, non-clothing businesses, or unrelated industries — kept out of scope until this beachhead is validated.
- **Existing alignment:** Our Step 4 draft tax rules and Step 6 20-case golden set are already tailored to Pakistani clothing COD sellers.

**Realistic zero-cost outreach plan (20 attempts in 1 month — zero fake contacts logged):** Reach out to 20 public Pakistani Instagram/Facebook/WhatsApp clothing brands and seller communities asking strictly for 15-minute discovery chats (no selling), plus referrals from initial interviewees.

## 4. Work or software

**Delivery choice: Finished Work First** *(approved by founder, `2026-12-24`; human-reviewed monthly close powered by the Ledger Desk financial operations tool — not yet validated with buyers; revisited in Steps 12–13).*

- **Who pays & how:** Clothing brand owners pay per monthly close/result (reviewed reconciliation + net-profit report), not per-seat access while rules are still unproven.
- **What the AI & human expert do:** Ledger Desk parses exports, tracks delivered/returned/cancelled orders, flags missing payments and settlement differences, and drafts categories; a human reviewer signs off flagged items (`GC-16`–`GC-20`-style cases) before delivery.
- **Why first:** Step 6 proved even strong models miss unreceipted vendors (`GC-16`) and bundled net credits (`GC-18`). Delivering a reviewed result protects accuracy while teaching us real edge cases.
- **What scales later:** Once rules stabilize and held-out accuracy clears our quality bar, Ledger Desk can also be offered as a low-touch/self-serve financial operations tool.

**What would change my mind:** If Step 12–13 seller interviews show buyers strongly prefer running Ledger Desk directly as self-serve software, refuse human review of exports, or cannot pay enough to cover review time.

## 5. Claude's case against, and my answer

Five sceptical-investor objections (most serious first), heard *before* scoring:

1. **Thin margins & weak willingness to pay** among small COD clothing sellers using free spreadsheets or cheap junior clerks. *Answer / evidence needed:* Measure real PKR lost to missing payments, courier deductions, and returns in Steps 12–13; adjust pricing or scope if pain is weak.
2. **No committed Pakistani CA / tax expert yet.** Step 6 proved models miss `GC-16` and `GC-18`, and the Llama judge approved wrong answers. *Answer / evidence needed:* Keep Test 8 at `1`, never ship unreviewed tax advice, and wait for Panaversity Issue `#4` or a qualified CA sign-off.
3. **Messy, fragmented courier data.** Bundled net settlements, cancellations, WhatsApp screenshots, and unreceipted rider cash slow reconciliation. *Answer / evidence needed:* Collect anonymized sample exports from 2–3 real sellers in Step 12 to test deterministic parsing first.
4. **Scope creep across all business types or too many features.** *Answer / evidence needed:* Stay strictly locked to small Pakistani online clothing sellers and the 5-part COD reconciliation + net-profit core. Do not widen without strong evidence.
5. **Low trust handing bank statements to a new startup.** *Answer / evidence needed:* Start pilots strictly from **redacted CSV imports** (zero bank logins) with clear privacy rules.

**Strongest objection:** Without a committed Pakistani CA/expert **and** verified proof that small clothing sellers will pay enough to cover human review time, offering "reviewed monthly closes" risks inaccurate outputs or negative margins. *(Top discovery priority for Steps 8–15.)*

## 6. The entry route (PPP)

Four PPP questions ([docs/piggyback-protocol-pivot.md](../../docs/piggyback-protocol-pivot.md)) for the systems Pakistani Instagram/Facebook/WhatsApp clothing COD sellers actually run (WhatsApp, Excel/Google Sheets, local courier portals such as PostEx/TCS/Leopards/Trax, optional Shopify/WooCommerce, and later QuickBooks/Xero):

1. **API maturity:** **Mostly No (mixed).** Global platforms (Shopify, WooCommerce, QuickBooks Online, Xero) have mature APIs, while local Pakistani social-commerce COD workflows live in WhatsApp, spreadsheets, and courier portals with inconsistent/restricted exports and no common standard.
2. **Marketplace presence:** **No for the core local workflow.** Small Instagram/Facebook/WhatsApp clothing brands do not shop in one unified Pakistani courier/accounting app store. Global adjacent platforms do have app marketplaces (**Shopify App Store**, **WooCommerce Marketplace**, **QuickBooks App Store**, and **Xero App Store**), but those only reach the subset of sellers who already run those systems.
3. **Fragmentation:** **Yes.** Multiple couriers, wallets, cancellations, and spreadsheet formats differ — one standard internal contract (DSoR port) adds real value.
4. **AI applicability:** **Yes (with human review).** Monthly COD reconciliation and net-profit reporting are recurring and checkable against courier settlements and receipts (Step 6 measured `14/15` tuning, `4/5` held-out with exact-code checks and explicit failure separation).

**Route: Native First** *(approved by founder, `2026-12-24`; awaiting Step 12–15 validation).* Building our own native Neon records first (pilots via redacted CSV import) avoids incumbent app-review delays when most target sellers lack one standardized system. External adapters (e.g., Shopify, QuickBooks Online, Xero) can be added later behind the same DSoR port when customer evidence justifies it.
