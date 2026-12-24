---
type: Control
title: "Credit inflows never post to expense accounts"
description: "A bank credit inflow (`CR`) must never be booked into an expense account (`5xxx`)."
status: draft
order: 9
sources:
  - id: src-rule-09
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Standard double-entry sign discipline & Step 6 GC-18 held-out failure evidence (venture/toolkit/tiny-worker/eval-report.md)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against standard double-entry accounting & qualified CA review` *(operational judgment)*

A bank credit inflow (`CR`) must never be booked into an expense account (`5xxx`). If a credit combines gross sales with fee/RTO deductions, route to neutral `Needs Human Review` suspense for split-line reconciliation.

**Example (synthetic):** `COURIER ADJUSTMENT NET CREDIT 7,450.00 CR` -> escalate to `Needs Human Review` suspense (never `5100 Courier & COD Fees`, which both models wrongly picked in Step 6 held-out). [^src-rule-09]

[^src-rule-09]: Standard double-entry sign discipline & Step 6 GC-18 held-out failure evidence (venture/toolkit/tiny-worker/eval-report.md)
