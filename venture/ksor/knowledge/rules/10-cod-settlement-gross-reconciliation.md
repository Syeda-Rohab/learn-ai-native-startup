---
type: Control
title: "Gross COD settlement reconciliation formula"
description: "Never record a net courier bank payout alone as sales revenue."
status: draft
order: 10
sources:
  - id: src-rule-10
    resource: "https://www.fbr.gov.pk/Orders/Income-Tax-Circulars/231"
    title: "Draft COD operational judgment (confirm with Pakistani CA & real courier sheets in Step 12)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review & real courier CSV statements` *(operational judgment)*

Never record a net courier bank payout alone as sales revenue. Always reconcile: `Gross COD collected − shipping/COD fees − RTO charges − returns − WHT deducted at source − adjustments = Bank settlement payout`. Under **Finance Act 2025** (**effective 1 July 2025**; **ITO 2001 §6A, First Schedule Part I Div IVA, & §153(2A)**; reporting & mandatory NTN under **§165C**), payment intermediaries and couriers withhold tax on gross receipts inclusive of sales tax: **1% digital / 2% COD** (final tax under §8, subject to turnover threshold; under **§100BA read with Rule 1 of the Tenth Schedule**, PwC/FBR guidance indicates **§153(2A)** is not blanket-excluded, so Non-ATL rates double to **2% digital / 4% COD** — **retain `draft` until confirmed in the consolidated official PDF by a Pakistani CA**). Track courier-deducted **WHT** separately as a tax/withholding line (**not** inside `5100 Courier & COD Fees`). Any unexplained variance stays open as a settlement difference. Also flag any single COD invoice exceeding **Rs. 200,000** cash (**§21(s)** & **FBR Circular No. 02 of 2025-26**, dated 12 Aug 2025 — confirm 50% expense disallowance wording with CA) for human review.

**Example (synthetic — verified in `step-08-the-founding-pair/synthetic-cod-fixture.csv`):** Order `SYN-ORD-01`: `4,000.00` gross COD − `250.00` courier fee − `80.00` illustrative 2% ATL WHT = `3,670.00 PKR` bank payout (`0.00 PKR` variance; WHT kept outside `5100`). [^src-rule-10]

[^src-rule-10]: Finance Act 2025 (ITO 2001 §6A, §153(2A), §165C, §21(s)), FBR Circular No. 02 of 2025-26 (12 Aug 2025; https://www.fbr.gov.pk/Orders/Income-Tax-Circulars/231 | https://download1.fbr.gov.pk/Docs/2025813148592598CircularNo.02-2025.pdf), and synthetic fixture `step-08-the-founding-pair/synthetic-cod-fixture.csv` (confirm exact consolidated PDF & real courier CSVs in Step 12; updated 2026-12-29)
