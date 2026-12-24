---
type: Policy
title: "Owner cash withdrawals are equity movements, not expenses"
description: "ATM cash withdrawals and transfers to the owner's personal account are owner drawings (equity movement), never business expenses."
status: draft
order: 6
sources:
  - id: src-rule-06
    resource: "https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
    title: "FBR Income Tax Ordinance 2001 portal (Section 20) & standard double-entry principle: https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`

ATM cash withdrawals and transfers to the owner's personal account are owner drawings (equity movement), never business expenses. Only reclassify part to expense if itemized business receipts are attached.

**Example (synthetic):** `ATM CASH WITHDRAWAL SELF 15,000.00 DR` with no receipt -> hold in `Needs Human Review` (default `Owner Drawings`, never deductible expense). [^src-rule-06]

[^src-rule-06]: FBR Income Tax Ordinance 2001 portal (Section 20) & standard double-entry principle: https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153
