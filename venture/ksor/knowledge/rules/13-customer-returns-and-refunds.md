---
type: Policy
title: "Customer returns and refunds handling"
description: "Cash refunded to a customer after a delivered order is returned must be linked to the original order ID and flagged as a refund, never logged as a new supplier expense or..."
status: draft
order: 13
sources:
  - id: src-rule-13
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft accounting judgment & Step 2 demo CoA (verify against IFRS 15 / SME standard & Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review (demo CoA uses 5200; production CoA should evaluate contra-revenue)` *(operational judgment)*

Cash refunded to a customer after a delivered order is returned must be linked to the original order ID and flagged as a refund, never logged as a new supplier expense or deleted from history. In the frozen Step 2 demo chart of accounts, refunds map to `5200`; confirm with a qualified accountant whether production reports should show `5200` as contra-revenue under net sales.

**Example (synthetic):** Customer returns a `4,200 PKR` stitched suit and receives a bank refund; record `4,200 PKR` against the original order in `5200` (refund) and restore the garment check for inventory separately. [^src-rule-13]

[^src-rule-13]: Draft accounting judgment & Step 2 demo CoA (verify against IFRS 15 / SME standard & Pakistani CA review)
