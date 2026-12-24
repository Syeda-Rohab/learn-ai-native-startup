---
type: Policy
title: "Banking-channel warning for cash expenditures"
description: "Flag cash supplier payments above the current statutory Finance Act threshold for `Needs Human Review`, even when clearly business-related, because payment outside banking..."
status: draft
order: 4
sources:
  - id: src-rule-04
    resource: "https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
    title: "FBR Income Tax Ordinance 2001 portal (Section 21 banking-channel / cash rules — verify latest Finance Act PDF): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`

Flag cash supplier payments above the current statutory Finance Act threshold for `Needs Human Review`, even when clearly business-related, because payment outside banking channels risks tax disallowance.

**Example (synthetic):** Large cash payment to a wholesale fabric vendor without crossed cheque/bank transfer -> flag `Needs Human Review` and verify current Finance Act threshold. [^src-rule-04]

[^src-rule-04]: FBR Income Tax Ordinance 2001 portal (Section 21 banking-channel / cash rules — verify latest Finance Act PDF): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153
