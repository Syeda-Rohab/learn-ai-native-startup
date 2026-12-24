---
type: Policy
title: "Cancelled orders never book revenue or COGS"
description: "An order cancelled before dispatch never creates sales revenue (`4000`) or cost of goods sold (`5000`)."
status: draft
order: 14
sources:
  - id: src-rule-14
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft accounting judgment (verify against applicable revenue-recognition standard & Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review` *(operational judgment)*

An order cancelled before dispatch never creates sales revenue (`4000`) or cost of goods sold (`5000`). Keep the record only for order-funnel counts. If the buyer paid in advance and the advance is returned, reverse the prepaid liability directly against cash with no income or expense impact.

**Example (synthetic):** A WhatsApp buyer orders a `3,000 PKR` kurti, cancels before courier pickup, and never pays -> `0 PKR` revenue, `0 PKR` COGS, order status `Cancelled`. [^src-rule-14]

[^src-rule-14]: Draft accounting judgment (verify against applicable revenue-recognition standard & Pakistani CA review)
