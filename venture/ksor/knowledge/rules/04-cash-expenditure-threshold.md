---
type: Policy
title: "Banking-channel warning for cash expenditures"
description: "Flag cash supplier payments above the current statutory Finance Act threshold for `Needs Human Review`, even when clearly business-related, because payment outside banking..."
status: draft
order: 4
sources:
  - id: src-rule-04
    resource: "https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
    title: "FBR Income Tax Ordinance 2001 portal (Section 21(l) banking-channel rules — verify latest Finance Act PDF): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326`

Flag cash supplier payments above the current statutory Finance Act §21(l) threshold for `Needs Human Review`, even when clearly business-related, because payment outside banking channels risks tax disallowance. Research pointers (`2026-12-29`, **unverified — confirm against latest Finance Act PDF**): aggregate **Rs. 250,000** per single account head, single-transaction cash exception up to **Rs. 25,000**, and statutory exceptions (utility bills, freight, travel fares, postage, and taxes/duties/fees/fines).

**Example (synthetic):** Large cash payment to a wholesale fabric vendor without crossed cheque/bank transfer -> flag `Needs Human Review` and verify current Finance Act §21(l) threshold. [^src-rule-04]

[^src-rule-04]: FBR Income Tax Ordinance 2001 portal (Section 21(l) banking-channel / cash rules — verify latest Finance Act PDF): https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326 (audit note 2026-12-29: Rs. 250k aggregate / Rs. 25k single-transaction pointers unverified until CA checks PDF)
