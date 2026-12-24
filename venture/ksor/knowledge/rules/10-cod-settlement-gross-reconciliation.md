---
type: Control
title: "Gross COD settlement reconciliation formula"
description: "Never record a net courier bank payout alone as sales revenue."
status: draft
order: 10
sources:
  - id: src-rule-10
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft COD operational judgment (confirm with Pakistani CA & real courier sheets in Step 12)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review & real courier CSV statements` *(operational judgment)*

Never record a net courier bank payout alone as sales revenue. Always reconcile: `Gross COD collected − shipping/COD fees − RTO charges − returns − adjustments = Bank settlement payout`. Any unexplained variance stays open as a settlement difference.

**Example (synthetic):** Courier shows `32,000` gross COD − `2,200` fees − `900` RTO = `28,900` payout; bank received `27,900` -> flag `1,000 PKR` unexplained missing payment. [^src-rule-10]

[^src-rule-10]: Draft COD operational judgment (confirm with Pakistani CA & real courier sheets in Step 12)
