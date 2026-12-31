# Review Contract — Version 1 (Draft, Step 8)

*For: **Ledger Desk** — Monthly COD reconciliation and reviewed net-profit report for small Pakistani online clothing sellers (Instagram / Facebook / WhatsApp COD brands).*

*Status: **INTERIM FOUNDER ACKNOWLEDGED / NO QUALIFIED CA SIGN-OFF** (`2026-12-24`). **Zero customers may rely on worker outputs until a qualified person signs this contract.** Who must sign before customer reliance: a committed Pakistani CA / ACCA / tax practitioner (`human:expert`), a paid qualified professional reviewer, or the customer's own accountant at the first pilot.*

## 1. Pass / Fail Checks (Deterministic — All Must Pass)

1. **Tenant & source check:** Only this seller's own uploaded/redacted exports and receipts were used; zero data from another seller appears.
2. **COD reconciliation balance:** Total courier gross COD collected − courier fees − RTO charges − returns − WHT deducted at source − adjustments = bank settlement payout (courier WHT tracked separately, not inside `5100`; any unexplained difference is flagged, never hidden).
3. **Order status completeness:** Every order in the period is accounted for as `Delivered`, `Returned/RTO`, `Cancelled`, or `In Transit / Pending Settlement`.
4. **DR / CR sign sanity:** A credit inflow (`CR`, e.g., net settlement `GC-18`) is **never** posted to an expense account (`5xxx`).
5. **Personal / equity wall:** Known personal spending (§21(h), e.g., `GC-20`) and unreceipted owner withdrawals (e.g., `GC-19`) are **never** booked as deductible business expense.
6. **Receipt / evidence check:** Unreceipted or vague-vendor debits (e.g., `GC-16`) are escalated to `Needs Human Review`, never guessed into `COGS`.
7. **Approved-rule citation only:** Every rule cited by the worker is an **admitted, approved version** from `venture/ksor/` — zero `draft` rules leaked into output.
8. **Exact totals:** Money totals are verified deterministically in code (not summed by the LLM).

## 2. Judgment Checks (Human Reviewer Verifies)

1. **Mixed-cost apportionment:** Home electricity, internet, or fuel (`GC-17`) uses a documented, reasonable business-use basis.
2. **Cash vs. accrual consistency:** COD receivable clearing (`GC-06`) matches the seller's stated accounting basis.
3. **Cash-payment tax warnings:** Cash salaries or supplier payments above statutory thresholds carry a §21(m) / banking-channel review flag checked against the latest Finance Act PDF on `fbr.gov.pk`.
4. **Report clarity:** Summary explains net profit, missing payments, settlement differences, and open review items in plain language the shop owner understands.

## 3. What Happens When Output Is Rejected

1. The report is **not sent** to the customer.
2. Each failed line is routed to `Needs Human Review` with the exact failed check number, reason, and missing document requested.
3. After correction, the reviewer re-runs **all** Section 1 checks before signing.
4. Any recurring worker mistake is logged (anonymized, no customer data) as a candidate golden-set case and a **draft** KSoR rule update — never auto-approved.

## 4. Signature Block (Blank — Never Signed by AI)

- **Interim founder acknowledgment (`human:founder`):** Role: `human:founder` · Date: `2026-12-24` · Status: `ACKNOWLEDGED (interim only — NOT qualified CA approval)`
- **Qualified professional sign-off before any customer reliance (`human:expert` / CA / customer's accountant):** Role & qualification (no personal details in Git): `________` · Date: `________` · Status: `UNSIGNED`
