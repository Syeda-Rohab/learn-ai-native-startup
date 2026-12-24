---
type: Policy
title: "Cash salary payment warning"
description: "Salaries paid in cash above the current Section 21(m) statutory threshold risk disallowance unless paid via crossed cheque, bank transfer, or digital channel."
status: draft
order: 5
sources:
  - id: src-rule-05
    resource: "https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
    title: "FBR Income Tax Ordinance 2001 portal (Section 21(m) — verify latest Finance Act PDF): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`

Salaries paid in cash above the current Section 21(m) statutory threshold risk disallowance unless paid via crossed cheque, bank transfer, or digital channel. Flag for human review and check the latest Finance Act PDF.

**Example (synthetic):** Monthly packing-helper salary `38,000.00 PKR` paid in cash with no bank transfer -> flag `Needs Human Review`. [^src-rule-05]

[^src-rule-05]: FBR Income Tax Ordinance 2001 portal (Section 21(m) — verify latest Finance Act PDF): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153
