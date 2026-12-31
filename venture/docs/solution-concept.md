# Solution Concept — Ledger Desk (Step 14, v1 — Pre-Session Draft)

*Status: **DRAFT BEFORE REAL SESSIONS (`0` of `5` sessions completed, `2027-01-01`, `$0`).** A new version (v2) will be written ONLY after watching five real people from our target profile use the prop.*

## The Solution in One Paragraph
Ledger Desk closes the monthly books for small Pakistani online clothing brands selling on Cash on Delivery (50–500 orders/month). Instead of asking an owner to learn accounting software or dump everything into spreadsheets, deterministic code reconciles courier payouts against orders first, then sends the owner a single mobile-friendly card containing only the **unclear transactions** (e.g., an unexpected RTO charge, an unreceipted rider cash payout, or a personal transfer inside the business account). The owner answers those few questions in under a minute, any uncertain/tax-sensitive lines stay held for human review rather than guessed, and the owner receives a clear monthly net-profit & exceptions summary.

## The Single Core Interaction *(What the Prop Tests)*
> **"You receive 3 unclear synthetic COD transactions on your phone screen, pick what each one is in ~1 minute, and immediately see your draft monthly net profit, unrecovered courier deductions, and items held for human review update live."**

- **Workflow or agent (Book 27.1)?** **Deterministic workflow first** for the prop and math (integer-paisa arithmetic, zero rounding bugs, zero hallucinations); AI assists *only* later in drafting plain-language explanations or flagging ambiguous rows — never deciding the ledger math or approving rules.

## What the Prop Leaves Out *On Purpose*
- No sign-in, passwords, or multi-tenant accounts.
- No database, backend server, cloud deploy, or Neon connection.
- No live CSV upload, bank login, or real customer/courier API integrations.
- No AI API calls (zero cost, zero latency, zero hallucinated numbers).
- No tax filing, FBR rate calculations, or full 23-module ERP screens.
- **Strictly synthetic data only** (`10` made-up Pakistani clothing COD rows, `7` pre-matched + `3` unclear).

## Planned v2 Update Log *(Empty Until Real Sessions `P1`–`P5` Complete)*
| Date | Change Made to v1 | Triggering Observed Behaviour (`P1`–`P5`) | Evidence Link |
| --- | --- | --- | --- |
| *(pending)* | *(none yet — do NOT invent changes before watching 5 real users)* | *(pending)* | [`prototype-sessions.md`](../evidence/prototype-sessions.md) |
