---
type: Policy
title: "Prepaid orders and revenue timing"
description: "Cash received via bank transfer, Easypaisa, or JazzCash before an order is dispatched is an advance from the customer, not earned revenue yet."
status: draft
order: 15
sources:
  - id: src-rule-15
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft accounting judgment & Step 2 demo CoA (verify against IFRS 15 / SME standard & Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review (production requires a Deferred Revenue liability account)` *(operational judgment)*

Cash received via bank transfer, Easypaisa, or JazzCash before an order is dispatched is an advance from the customer, not earned revenue yet. Track it separately as Deferred Revenue (customer advance liability) until dispatch/delivery transfers control. Because the frozen Step 2 demo chart of accounts lacks a Deferred Revenue account, flag any undispatched prepaid receipts for human review instead of silently booking them to `4000`.

**Example (synthetic):** Buyer transfers `6,500 PKR` on day 30 for an unstitched suit dispatched on day 2 of the next month -> hold as undispatched customer advance at month-end, not month-1 sales. [^src-rule-15]

[^src-rule-15]: Draft accounting judgment & Step 2 demo CoA (verify against IFRS 15 / SME standard & Pakistani CA review)
