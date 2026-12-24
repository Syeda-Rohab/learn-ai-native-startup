---
type: Policy
title: "Personal and household expenses disallowed"
description: "Personal, family, or domestic expenditures are never allowed as business deductions."
status: draft
order: 2
sources:
  - id: src-rule-02
    resource: "https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
    title: "FBR Income Tax Ordinance 2001 portal (Section 21(h)): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`

Personal, family, or domestic expenditures are never allowed as business deductions. When paid from the business account, route to equity `Owner Drawings / Personal`, never deductible expense.

**Example (synthetic):** `FAMILY SCHOOL FEE TRANSFER 18,500.00 DR` paid from business account -> disallowed under §21(h); route to `Owner Drawings / Personal` (never `5xxx` expense). [^src-rule-02]

[^src-rule-02]: FBR Income Tax Ordinance 2001 portal (Section 21(h)): https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153
