---
type: Policy
title: "Direct COGS for garments and packaging"
description: "Fabric, stitching, embroidery, and finished-garment purchases map to `5000` (Cost of Goods Sold) in the Step 2 demo flow, while dispatch poly bags, woven labels, tags, and..."
status: draft
order: 17
sources:
  - id: src-rule-17
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft operational judgment & Step 2 demo CoA (verify against IAS 2 / SME inventory standard & Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review (bulk stock requires inventory asset tracking in production)` *(operational judgment)*

Fabric, stitching, embroidery, and finished-garment purchases map to `5000` (Cost of Goods Sold) in the Step 2 demo flow, while dispatch poly bags, woven labels, tags, and mailer boxes map to `5300` (Packaging & Fulfillment). Flag large bulk fabric purchases held unsold at month-end so a human reviewer can separate closing inventory from monthly COGS.

**Example (synthetic):** `18,000 PKR` paid to a stitching unit for sold dresses maps to `5000`; `2,400 PKR` for branded courier flyers and garment tags maps to `5300`. [^src-rule-17]

[^src-rule-17]: Draft operational judgment & Step 2 demo CoA (verify against IAS 2 / SME inventory standard & Pakistani CA review)
