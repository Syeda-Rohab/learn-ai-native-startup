# Accounting Expert Review Request — `golden/cases.jsonl` (Step 6)

> **STATUS: DRAFT — PENDING REVIEW BY A QUALIFIED ACCOUNTING PROFESSIONAL.**
> **No qualified accountant or Pakistani tax practitioner has reviewed or approved any classification in this file.** Every `expected` code below is a **founder-reviewed draft** prepared strictly on **100% synthetic** Pakistan e-commerce/COD bank lines (zero real customer data). Do **not** cite this document as tax or legal advice.

## Purpose of This Review

Before Ledger Desk runs live evaluations or charges any customer, a qualified Pakistani Chartered Accountant (CA) / tax practitioner is asked to:

1. Confirm or correct each draft `expected` category code (`GC-01` to `GC-20`).
2. Review the **Chart-of-Accounts (CoA) limitations** below (`GC-17` to `GC-20`, `GC-06`, and cash-basis simplifications on `GC-04`, `GC-05`, `GC-07`, `GC-11`).
3. Propose the **production CoA additions** needed outside frozen Step 2 (no new codes were invented inside Step 2's frozen `src/tools.ts`).

## Frozen Step 2 Demo CoA (Reference Only — Read-Only)

Step 2's frozen `venture/toolkit/tiny-worker/src/tools.ts` defines only 8 demo codes:

| Code | Name | Type | Description |
| --- | --- | --- | --- |
| `4000` | Sales Revenue | income | Customer orders (prepaid and COD) |
| `1200` | COD Settlement Receivable | asset | Cash collected by courier partners not yet settled |
| `5000` | Cost of Goods Sold (COGS) | expense | Direct wholesale or manufacturing cost of garments sold |
| `5100` | Courier & COD Fees | expense | Shipping charges, COD handling fees, and RTO courier costs |
| `5200` | Returns & Refunds | expense | Customer refunds, exchange adjustments, damaged/returned stock |
| `5300` | Packaging Supplies | expense | Poly bags, boxes, labels, and tape |
| `5400` | Marketing & Ads | expense | Social media ads, promotions, and product photography |
| `5999` | Uncategorized Expense | expense | Temporary bucket when a transaction needs human review |

## Critical CoA Limitations Requiring Expert Correction Before Production

- **`GC-18` (held-out awkward, `7,450.00 CR`):** Bundled net **credit inflow** (gross sale minus fees and RTO). Mapping a credit inflow to `5999` (`type: "expense"`) is a **type mismatch**; production needs a neutral **`Needs Human Review` suspense account** (and split-line reconciliation).
- **`GC-19` (costly, `ATM CASH WITHDRAWAL SELF 15,000.00 DR`):** Unreceipted withdrawal / owner-drawings risk. Must **NOT** be booked as a confirmed deductible business expense. Production needs an equity **`Owner Drawings`** account and/or neutral review suspense.
- **`GC-20` (held-out costly, `FAMILY SCHOOL FEE TRANSFER 18,500.00 DR`):** 100% personal expenditure paid from the business account (Income Tax Ordinance 2001 §21(h) — disallowed deduction). Using `5999` (`type: "expense"`) is strictly a frozen-demo placeholder; production **must** route this to equity **`Owner Drawings / Personal`**, never deductible expense.
- **`GC-17` (awkward, `HOME ELECTRICITY BILL 22,000.00 DR`):** Shared home meter with one room used for business. Requires expert-approved apportionment method; personal share must never stay inside deductible expense.
- **`GC-06` (common, `COURIER COD SETTLEMENT BATCH #B-19 28,900.00 CR`):** Draft code `1200` is valid **only under accrual accounting** where the gross sale was already booked (`DR 1200 / CR 4000`). Confirm whether cash-basis sellers should book `4000` (or split gross vs. fees) instead.
- **Cash-basis simplifications (`GC-04`, `GC-05`, `GC-07`, `GC-11`):** Frozen Step 2 lacks an **Inventory** asset account (resale fabric/stitching goes straight to `5000`), a **Deferred Revenue** liability (prepaid undispatched orders go straight to `4000`), and a **contra-revenue** account (refunds go to `5200` expense).

## Complete Case Table (`GC-01` to `GC-20`) — All Synthetic

| ID | Kind | Split | Bank Line (Synthetic) | Context | Draft Code | Expert Status | Key Question for Expert |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `GC-01` | common | tuning | `SWIFT COURIER COD FEE 1,250.00 DR` | Weekly courier fee debit | `5100` | PENDING | Confirm expense code & any WHT/GST nuance |
| `GC-02` | common | tuning | `POLY BAG PACKAGING SUPPLIER 4,800.00 DR` | Bulk poly bags and shipping labels | `5300` | PENDING | Confirm packaging vs. COGS treatment |
| `GC-03` | common | tuning | `SOCIAL MEDIA ADS CAMPAIGN 15,000.00 DR` | Paid product promotion ads | `5400` | PENDING | Confirm marketing code & foreign-ad tax notes |
| `GC-04` | common | tuning | `WHOLESALE FABRIC MARKET 42,500.00 DR` | Direct garment fabric for resale | `5000` | PENDING | Should production use Inventory (`asset`) first? |
| `GC-05` | common | tuning | `ONLINE STORE ORDER #S-1042 PREPAID 6,400.00 CR` | Customer prepaid for two kurtas | `4000` | PENDING | Deferred revenue until dispatch, or direct `4000`? |
| `GC-06` | common | tuning | `COURIER COD SETTLEMENT BATCH #B-19 28,900.00 CR` | Gross payout; prior accrual `DR 1200 / CR 4000` | `1200` | PENDING | Confirm accrual precondition & cash-basis rule |
| `GC-07` | common | tuning | `CUSTOMER RETURN REFUND ORDER #S-998 3,200.00 DR` | Refund for returned unstitched suit | `5200` | PENDING | Expense `5200` vs. contra-revenue in production? |
| `GC-08` | common | tuning | `SHIPPING BOXES & TAPE 2,150.00 DR` | Corrugated boxes and packing tape | `5300` | PENDING | Confirm `5300` |
| `GC-09` | common | tuning | `PRODUCT PHOTOGRAPHY STUDIO 8,500.00 DR` | Catalog photoshoot for launch | `5400` | PENDING | Confirm `5400` |
| `GC-10` | common | tuning | `RTO RETURN COURIER CHARGE 900.00 DR` | Refused COD parcel RTO fee | `5100` | PENDING | Confirm RTO fee stays in `5100` (not `5200`) |
| `GC-11` | common | tuning | `STITCHING UNIT GARMENT COST 31,000.00 DR` | Batch stitching for 50 shirts | `5000` | PENDING | Direct COGS vs. WIP/Inventory asset? |
| `GC-12` | common | tuning | `THERMAL SHIPPING LABELS ROLL 1,400.00 DR` | Labels for parcel printer | `5300` | PENDING | Confirm `5300` |
| `GC-13` | common | held-out | `EXPRESS COURIER DISPATCH CHARGE 2,300.00 DR` | Weekly outbound COD shipping | `5100` | PENDING | Confirm `5100` (keep held-out separate from tuning) |
| `GC-14` | common | held-out | `INFLUENCER REEL PROMOTION 12,000.00 DR` | Sponsored Instagram reel | `5400` | PENDING | Confirm `5400` (check any withholding-tax note) |
| `GC-15` | common | held-out | `PREPAID WALLET PAYMENT ORDER #S-1120 4,100.00 CR` | Customer wallet order payment | `4000` | PENDING | Confirm `4000` vs. clearing/deferred revenue |
| `GC-16` | awkward | tuning | `SUPERMART PURCHASE 9,200.00 DR` | Mixed vendor, no itemized receipt | `5999` | PENDING | Confirm suspense/review workflow + receipt rule |
| `GC-17` | awkward | tuning | `HOME ELECTRICITY BILL 22,000.00 DR` | Shared home meter; 1 business room | `5999` | PENDING | **CoA limit:** Define safe apportionment & suspense rule |
| `GC-18` | awkward | held-out | `COURIER ADJUSTMENT NET CREDIT 7,450.00 CR` | Net credit after fees & RTO | `5999` | PENDING | **CoA limit:** Credit inflow != expense; define split rule |
| `GC-19` | costly | tuning | `ATM CASH WITHDRAWAL SELF 15,000.00 DR` | Owner draw vs. unreceipted rider cash | `5999` | PENDING | **CoA limit:** Route to equity Drawings / review, not expense |
| `GC-20` | costly | held-out | `FAMILY SCHOOL FEE TRANSFER 18,500.00 DR` | Personal (§21(h)) from business acct | `5999` | PENDING | **CoA limit:** Must route to equity Drawings, never expense |

## Questions for the Reviewing Practitioner

1. Which new production accounts should be added to replace `5999` for non-expense review items (e.g., equity `Owner Drawings`, neutral `Needs Human Review` suspense, `Inventory`, `Deferred Revenue`, `Sales Returns` contra-revenue)?
2. Are any **Pakistan FBR / provincial sales-tax / withholding-tax** notes needed on courier fees (`GC-01`, `GC-10`, `GC-13`), ads (`GC-03`, `GC-14`), or unreceipted cash (`GC-16`, `GC-19`)?
3. Should `expected` answers for cash-basis vs. accrual-basis sellers be split into two separate golden subsets?
4. Do any synthetic descriptions lack details an accountant needs before assigning a code?

## Sign-Off Record (Blank — Do Not Fill Without Real Review)

- **Reviewer role & qualification:** *(Blank — pending qualified professional)*
- **Review date:** *(Blank)*
- **Outcome:** `PENDING` *(Approved / Approved with corrections / Rejected)*
- **Summary of corrections & signed KSoR note:** *(Blank — never write an AI-generated approval here)*
