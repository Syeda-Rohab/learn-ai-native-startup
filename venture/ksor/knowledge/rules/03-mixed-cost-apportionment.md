---
type: Policy
title: "Shared/mixed costs require documented apportionment"
description: "When one bill covers both home/personal and clothing-store use (electricity, internet, fuel), never claim 100% automatically."
status: draft
order: 3
sources:
  - id: src-rule-03
    resource: "https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
    title: "FBR Income Tax Ordinance 2001 portal (Sections 20, 21(h), 67): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326`

When one bill covers both home/personal and clothing-store use (electricity, internet, fuel), never claim 100% automatically. Mark `Mixed (Needs Apportionment)` and require a documented, reasonable business-use basis taking into account the relative nature and size of the activities (ITO 2001 §67; verify Income Tax Rules 2002 Rule 13 interaction and case law with a qualified Pakistani CA — Rule 13 is not automatically exclusive where another reasonable basis fits).

**Example (synthetic):** `HOME ELECTRICITY BILL 22,000.00 DR` on shared home meter (1 packing room) -> hold in `Needs Human Review` until a reasonable split basis is approved. [^src-rule-03]

[^src-rule-03]: FBR Income Tax Ordinance 2001 portal (Sections 20, 21(h), 67): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326 (audit note updated 2026-12-29; confirm consolidated PDF & Rule 13 with Pakistani CA)
