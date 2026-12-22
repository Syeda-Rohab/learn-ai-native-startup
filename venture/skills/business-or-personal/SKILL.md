---
name: business-or-personal
description: Classify a single transaction for a Pakistan e-commerce or COD seller as Business, Personal, Mixed (Needs Apportionment), or Needs Human Review using draft FBR rules, worked examples, and primary-source citations. Use when deciding whether a spending line belongs to the business or the owner personally. Do NOT use for choosing chart-of-accounts codes, matching bank lines to recorded invoices, calculating monthly net profit totals, filing tax returns, or giving final legal or tax advice.
---

# Business or Personal Expense Classification (Pakistan E-Commerce / COD)

Draft expert method for **Ledger Desk**. Helps a small online/COD seller sort one spending line into `Business`, `Personal`, `Mixed (Needs Apportionment)`, or `Needs Human Review`.

> **Important status:** Every rule below is marked **`draft: verify against [source]`** because no human accountant has signed this skill yet. Before any customer relies on tax or accounting output, a **qualified Pakistani Chartered Accountant (CA) / tax practitioner** must verify and sign the rules against the latest consolidated Finance Act PDFs on `fbr.gov.pk`.

## Output Format (For Each Transaction)

- **Classification:** `Business` | `Personal` | `Mixed (Needs Apportionment)` | `Needs Human Review`
- **Rule(s) applied:** Rule ID and status (`draft: verify against [source]`)
- **Reasoning:** 1–2 plain sentences tying facts to the rule
- **Evidence still needed:** receipt, invoice, split ratio, or payment-method proof (or `None for draft classification`)
- **Human sign-off note:** Always remind the user that draft rules do not replace a qualified CA/tax advisor.

## Decision Rules (All Draft — Verify Primary Sources)

1. **R1 — Wholly and exclusively for business** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`
   - *Rule:* Under Section 20(1) of the Income Tax Ordinance, 2001, an expenditure is deductible as a business expense only when incurred wholly and exclusively for business purposes (e.g., courier COD fees, packaging supplies, product ads, wholesale inventory).
   - *Stop and ask when:* the receipt is missing, the vendor sells both household and store items, or the description is vague (e.g., "Mart Purchase").

2. **R2 — Personal or household spending is disallowed** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`
   - *Rule:* Under Section 21(h) of the Income Tax Ordinance, 2001, any personal, family, or domestic expenditure is not allowed as a business deduction. If paid from a business account or card, record it as **owner drawings / personal**, never as a business expense.
   - *Stop and ask when:* it is unclear whether a garment, meal, or fuel purchase was for resale/delivery or personal/family use.

3. **R3 — Shared/mixed costs require reasonable apportionment** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`
   - *Rule:* Under Section 67 (apportionment of deductions) read with Sections 20 and 21(h), when one bill covers both business and home/personal use (e.g., home-based seller's internet, electricity, or motorbike fuel), **do not** claim 100% as business. Mark `Mixed (Needs Apportionment)` and ask for a documented, reasonable business-use basis.
   - *Stop and ask when:* no floor-area, meter, mileage, or usage log exists.

4. **R4 — Payment-method / cash threshold warning (Pakistan)** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`
   - *Rule:* Even if an expense is genuinely business-related, Section 21 banking-channel rules disallow certain cash payments above statutory thresholds (check the **latest Finance Act PDF** on FBR's portal for the current general expenditure threshold and Section 21(m) salary threshold, as Finance Acts update amounts). Flag large cash payments for `Needs Human Review` even when clearly business-purpose.
   - *Stop and ask when:* the transaction shows a cash withdrawal or cash salary/supplier payment above the threshold without crossed cheque, bank transfer, or digital-payment proof.

5. **R5 — Keep verifiable business records (6-year retention)** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153` and `https://www.fbr.gov.pk/sales-tax-acts/131154`
   - *Rule:* Under Income Tax Ordinance Section 174 and (for sales-tax registered sellers) Sales Tax Act, 1990 Sections 22 and 24, keep invoices, bank statements, courier COD settlement sheets, and expense bills for **six years**. Without supporting evidence, mark `Needs Human Review`.
   - *Stop and ask when:* a bank debit has no invoice, courier statement, or purpose description.

6. **R6 — Owner cash withdrawals and capital transfers are not expenses** — `draft: verify against https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153`
   - *Rule:* ATM withdrawals or transfers to the owner's personal bank account are owner drawings (balance-sheet equity movement), **not** business expenses under Section 20. Unless backed by itemized business receipts, classify as `Personal` (or `Needs Human Review` if the owner claims cash was spent on packaging/riders).

## Five Worked Examples (100% Synthetic)

1. **Packaging poly bags & courier thermal labels (PKR 4,800, bank transfer, supplier invoice attached)**
   - **Classification:** `Business`
   - **Rules:** R1, R5 (`draft: verify against FBR Income Tax Ordinance, 2001 portal`)
   - **Why:** Used wholly and exclusively to pack COD clothing orders; invoice and bank transfer exist.

2. **Family grocery bill paid using the business debit card (PKR 9,200, "Supermart")**
   - **Classification:** `Personal`
   - **Rules:** R2 (`draft: verify against FBR Income Tax Ordinance, 2001 portal`)
   - **Why:** Domestic household spending paid from the business account must be treated as owner drawings, not deducted from business profit.

3. **Home electricity bill where one spare room stores inventory and handles order packing (PKR 22,000, shared meter)**
   - **Classification:** `Mixed (Needs Apportionment)`
   - **Rules:** R3, R5 (`draft: verify against FBR Income Tax Ordinance, 2001 portal`)
   - **Why:** Serves both family living and store operations. Needs a documented split basis (e.g., floor area/usage estimate) reviewed by an accountant; never claim 100% automatically.

4. **Monthly cash salary paid to a packing helper (PKR 38,000, cash, no bank transfer)**
   - **Classification:** `Needs Human Review`
   - **Rules:** R1, R4, R5 (`draft: verify against FBR Income Tax Ordinance, 2001 portal`)
   - **Why:** Purpose appears to be business, **but** cash salary above the current Section 21(m) statutory threshold risks tax disallowance unless paid through crossed cheque, bank transfer, or digital means. Verify the exact current-year threshold in the latest Finance Act PDF with a tax practitioner.

5. **ATM cash withdrawal by the owner labelled only "Self" (PKR 15,000, no receipt)**
   - **Classification:** `Needs Human Review` (default to `Personal` / owner drawings if no business receipts are produced)
   - **Rules:** R6, R5 (`draft: verify against FBR Income Tax Ordinance, 2001 portal`)
   - **Why:** Withdrawal itself is not an expense; ask whether it was for personal use or unreceipted rider/packaging costs, and collect receipts before booking any business expense.

## Primary Sources (Verify Latest Consolidated Text Directly)

- **FBR — Income Tax Ordinance, 2001 Portal (Sections 20, 21(h), 21(m), 67, 174):** https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153
- **FBR — Sales Tax Act, 1990 Portal (Sections 22, 24):** https://www.fbr.gov.pk/sales-tax-acts/131154

*Note: Exact statutory cash/salary thresholds change via annual Finance Acts. Always confirm current-year amounts in the latest official PDF on `fbr.gov.pk` before relying on them.*
