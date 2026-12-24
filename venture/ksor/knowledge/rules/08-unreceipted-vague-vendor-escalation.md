---
type: Control
title: "Unreceipted or vague vendors escalate to human review"
description: "Never guess `COGS` or another expense code for a vague/mixed vendor debit lacking an itemized receipt."
status: draft
order: 8
sources:
  - id: src-rule-08
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Draft operational judgment aligned with Section 174 / Step 6 GC-16 failure evidence (venture/toolkit/tiny-worker/eval-report.md)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153` *(operational judgment)*

Never guess `COGS` or another expense code for a vague/mixed vendor debit lacking an itemized receipt. Escalate straight to `Needs Human Review` and request the receipt.

**Example (synthetic):** `SUPERMART PURCHASE 9,200.00 DR`, no receipt -> escalate to `Needs Human Review` (never guess `5000 COGS` as `gpt-oss-120b` did in Step 6 Tuning v2). [^src-rule-08]

[^src-rule-08]: Draft operational judgment aligned with Section 174 / Step 6 GC-16 failure evidence (venture/toolkit/tiny-worker/eval-report.md)
