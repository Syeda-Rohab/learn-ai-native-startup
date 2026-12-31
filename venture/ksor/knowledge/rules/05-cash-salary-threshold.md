---
type: Policy
title: "Cash salary payment warning"
description: "Salaries paid in cash above the current Section 21(m) statutory threshold risk disallowance unless paid via crossed cheque, bank transfer, or digital channel."
status: draft
order: 5
sources:
  - id: src-rule-05
    resource: "https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
    title: "FBR Income Tax Ordinance 2001 portal (Section 21(m) — verify latest Finance Act PDF): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326`

Under ITO 2001 **§21(m)**, no deduction is allowed for *"any salary paid or payable exceeding thirty-two thousand rupees per month to an individual other than by a crossed cheque or direct transfer of funds to the employee's bank account or through digital means."* Also check salary withholding tax obligations (**§149**, disallowance risk under **§21(c)**) if an employee crosses the annual taxable salary threshold. Verify against the latest consolidated Finance Act PDF on `fbr.gov.pk` (Rs. 37,000/40,000 figures appeared only as proposals in retrieved sources).

**Example (synthetic):** Monthly packing-helper salary `38,000.00 PKR` paid in cash with no bank transfer -> flag `Needs Human Review`. [^src-rule-05]

[^src-rule-05]: FBR Income Tax Ordinance 2001 portal (Section 21(m) exact text verified via web pointer 2026-12-29; confirm latest consolidated Finance Act PDF): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326
