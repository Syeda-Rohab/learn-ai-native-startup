---
type: Control
title: "COD order lifecycle statuses"
description: "Every Cash on Delivery order must be assigned exactly one lifecycle status before monthly closing: `Delivered`, `Returned/RTO`, `Cancelled`, or `In Transit / Pending Settlement`."
status: draft
order: 11
sources:
  - id: src-rule-11
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft COD operational judgment (confirm with Pakistani CA & real courier sheets in Step 12)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review & real courier CSV statements` *(operational judgment)*

Every Cash on Delivery order must be assigned exactly one lifecycle status before monthly closing: `Delivered`, `Returned/RTO`, `Cancelled`, or `In Transit / Pending Settlement`. Orders still `In Transit / Pending Settlement` stay out of settled cash and are reported separately as open parcels, never guessed as paid.

**Example (synthetic):** An order dispatched on day 29 of the month with no courier delivery scan by month-end is tagged `In Transit / Pending Settlement` (`3,500 PKR`), not `Delivered`. [^src-rule-11]

[^src-rule-11]: Draft COD operational judgment (confirm with Pakistani CA & real courier sheets in Step 12)
