---
type: Control
title: "Deterministic monthly net-profit formula"
description: "Monthly net profit must always be calculated by deterministic code over reconciled decimal amounts—never by LLM arithmetic."
status: draft
order: 19
sources:
  - id: src-rule-19
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Academy architecture rule & draft financial-reporting judgment (verify against Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review` *(engineering control + operational judgment)*

Monthly net profit must always be calculated by deterministic code over reconciled decimal amounts—never by LLM arithmetic. Formula: `Net Profit = Delivered Gross Sales − Returns/Refunds − COGS (5000) − Courier & RTO Fees (5100) − Packaging (5300) − Marketing (5400) − Verified Operating Expenses`. Exclude owner drawings, personal expenses, cancelled orders, `In Transit / Pending Settlement` orders, and courier-deducted **WHT** (tracked separately as tax/withholding, not `5100`); list unresolved variances below the profit line.

**Example (synthetic):** If delivered sales are `100,000 PKR`, refunds `5,000`, COGS `45,000`, courier/RTO `8,000`, packaging `3,000`, marketing `9,000`, and verified ops `4,000`, code computes `26,000 PKR` net profit (excluding an `8,000 PKR` personal draw). [^src-rule-19]

[^src-rule-19]: Academy architecture rule & draft financial-reporting judgment (verify against Pakistani CA review)
