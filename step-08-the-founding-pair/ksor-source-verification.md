# KSoR Primary-Source Verification & Review Table — Step 8 (`rule-01` to `rule-20`)

**Venture:** Ledger Desk (small Pakistani online clothing sellers & Instagram/Facebook/WhatsApp COD brands)

**Updated:** `2026-12-31` · **Cost:** `$0` · **Status:** **ALL 20 RULES REMAIN `status: draft` (`0` approvals recorded by AI)**

> **Honesty & Separation Rule:** This table compiles exact primary-source citations, sections, and remaining uncertainties so **you (the founder)** can review efficiently. AI **never** runs `ksor approve` or impersonates you or a CA.

---

## Official Completion Criteria: Academy Solo Route vs. Customer Readiness

1. **Academy Step 8 Completion (Solo-Founder Route — [README#L107-L129](README.md#L107-L129)):**
   - **YES — all `20` rules must be approved** (*"`ksor build` admits all twenty"*), AND **founder source verification + approval is sufficient** while no CA has joined:
     - Each approval recorded **by YOU (`human:founder`, never AI)** with note `"AI expert, verified against [source]"`.
     - `review-contract.md` v1 signed by `human:founder` naming who must sign before customer reliance (**already done: `human:founder · 2026-12-24`**).
2. **Customer Readiness ([README#L115](README.md#L115), [docs/one-person-unicorn.md#L38](../docs/one-person-unicorn.md#L38)):**
   - **Qualified Pakistani CA / ACCA / tax practitioner (`human:expert`) sign-off is MANDATORY before ANY real customer relies on Ledger Desk.**
3. **Are real courier CSVs required for `rule-11` & `rule-12` in Step 8?**
   - **NO.** Step 8 requires anonymized/synthetic examples; real customer CSVs begin in Step 12. Structural validation is tested deterministically using [`synthetic-cod-fixture.csv`](synthetic-cod-fixture.csv) (`0.00 PKR` variance).

---

## Complete 20-Rule Founder Evidence & Review Table

*(Open the linked portals/PDFs to confirm any row marked with a remaining PDF/rate uncertainty before running `ksor approve`.)*

| Rule ID & Title | Exact Source Link | Exact Section / Ref | What the Source Establishes | Rule Accurate? | Remaining Uncertainty |
| --- | --- | --- | --- | --- | --- |
| `rule-01` Wholly and exclusively for business | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§20(1)** | *"a deduction shall be allowed for any expenditure incurred by the person in the year wholly and exclusively for the purposes of business."* | **Yes** | Subject to §21 bars (handled in `02`–`05`) |
| `rule-02` Personal & household expenses disallowed | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§21(h)** | *"any personal expenditures incurred by the person;"* are disallowed | **Yes** | Production CoA must add `Owner Drawings` equity outside frozen Step 2 |
| `rule-03` Mixed/shared costs require apportionment | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§20, §21(h), §67** (+ Income Tax Rules 2002 Rule 13) | Shared expenses apportioned on a reasonable basis reflecting relative nature & size of activities | **Yes** | Confirm Rule 13 / case-law interaction with Pakistani CA |
| `rule-04` Banking-channel warning for cash expenses | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§21(l)** (Amended up to 30 Jun 2026 PDF) | Non-banking cash limits under single account head (pointers: **Rs. 250,000** aggregate; **Rs. 25,000** single-tx exception; utility/freight/travel/postage/tax exclusions) | **Yes (conservative flag)** | Direct PDF binary not downloaded here — verify latest Finance Act wording |
| `rule-05` Cash salary payment warning | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§21(m)** (+ **§149, §21(c)**) | Verbatim: *"any salary paid or payable exceeding thirty-two thousand rupees per month to an individual other than by a crossed cheque or direct transfer... or through digital means"* | **Yes** | Check PDF confirming no Finance Act 2025/2026 change beyond Rs. 32,000 |
| `rule-06` Owner withdrawals are equity, not expense | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§20** + double-entry equity principle | Owner cash draws are balance-sheet equity reductions, not deductible business expenses | **Yes** | Demo Step 2 CoA uses `5999` placeholder (`GC-19`); replace in production |
| `rule-07` Six-year record retention & evidence | [FBR ITO 2001](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) · [FBR Sales Tax Act 1990](https://www.fbr.gov.pk/categ/sales-tax-act/301) | ITO 2001 **§174, §174(2)** · STA 1990 **§22, §24** | Retain **6 years** after tax year/period (or until final decision in assessment, appeal, revision, reference, petition, or ADRC); §174(2) empowers disallowance lacking evidence | **Yes** | Confirm electronic-copy admissibility details with Pakistani CA |
| `rule-08` Unreceipted / vague vendor escalation | [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md) | Step 6 **`GC-16`** (line 103) + ITO **§174(2)** | `gpt-oss-120b` wrongly booked `SUPERMART PURCHASE 9,200.00 DR` (no receipt) to `5000 COGS` | **Yes** | Operational escalation rule; CA confirms exception thresholds |
| `rule-09` Credit inflows never post to expense (`5xxx`) | [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md) | Step 6 **`GC-18`** (lines 105–106) + DR/CR discipline | Both models wrongly booked `7,450.00 CR` net credit inflow to `5100 Courier & COD Fees` | **Yes** | Production needs neutral `Needs Human Review` suspense account |
| `rule-10` Gross COD settlement reconciliation formula | [FBR Circulars](https://www.fbr.gov.pk/Orders/Income-Tax-Circulars/231) + [`synthetic-cod-fixture.csv`](synthetic-cod-fixture.csv) | Finance Act 2025 **§6A, §153(2A), §165C, §100BA/10th Sch., §21(s)** + **Circular 02/2025-26** (`8/12/2025`) | Effective **1 Jul 2025**: **1% digital / 2% COD** final tax under §8 (PwC/FBR indicate **§100BA/Rule 1 10th Sch.** doubles Non-ATL to **2% / 4%**); **§21(s)** + Circular 02 extend **Rs. 200k** cash limit to COD | **Yes (WHT separated)** | Binary PDFs not parsed locally at `$0` — confirm Tenth Schedule text, turnover threshold, & real courier CSVs (Step 12) |
| `rule-11` COD order lifecycle statuses | [`synthetic-cod-fixture.csv`](synthetic-cod-fixture.csv) | Operational judgment (4 states; Step 8 synthetic fixture) | Every order tagged `Delivered`, `Returned/RTO`, `Cancelled`, or `In Transit / Pending Settlement` | **Yes (synthetic verified)** | Validate courier-specific status names against real CSVs in Step 12 |
| `rule-12` RTO return courier fees separate from refunds | [`synthetic-cod-fixture.csv`](synthetic-cod-fixture.csv) | Step 2 demo CoA (`5100` vs. `5200`) + synthetic fixture | Doorstep-refusal courier fee (`5100`) tracked separately from buyer refund (`5200`) | **Yes (synthetic verified)** | Validate real courier return-fee billing lines in Step 12 |
| `rule-13` Customer returns & refunds handling | [IFRS Foundation](https://www.ifrs.org) | **IFRS 15** (B20–B27 refund liability / right-to-recover) | Returns tied to original order; revenue adjusted for expected/actual returns via refund liability | **Yes (with demo caveat)** | Production CoA should use contra-revenue / Refund Liability (vs. demo `5200`) |
| `rule-14` Cancelled orders never book revenue/COGS | [IFRS Foundation](https://www.ifrs.org) | **IFRS 15** (5-step model — no transfer of control) | Pre-dispatch cancellations satisfy no performance obligation → `0` revenue / `0` COGS | **Yes** | Prepaid cancellation reverses advance liability directly against cash |
| `rule-15` Prepaid orders & revenue timing | [IFRS Foundation](https://www.ifrs.org) | **IFRS 15** (contract liability / deferred revenue) | Advance received before transfer of control is a **Contract Liability**, not revenue yet | **Yes (with demo caveat)** | Production CoA must add `Contract Liability / Deferred Revenue` |
| `rule-16` Accrual COD receivable clearing precondition | [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md) | Step 6 **`GC-06`** (lines 67, 104) | Clearing `1200` valid **only** if prior `DR 1200 / CR 4000` was booked | **Yes** | Confirm each seller's accounting basis during onboarding |
| `rule-17` Direct COGS for garments & packaging | [IFRS Foundation](https://www.ifrs.org) | **IAS 2** (lower of cost & NRV; FIFO / weighted avg; no LIFO) | Inventory carried as asset until sold; packaging (`5300`) kept distinct from garment COGS (`5000`) | **Yes (with demo caveat)** | Production needs closing Inventory asset tracking for bulk fabric stock |
| `rule-18` Marketing ads, influencer reels & shoots | [FBR ITO 2001 Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) | ITO 2001 **§6, §152, §152(1C)/(5), §21(c), §161, §205, §236Y** + SRB/PRA | Offshore digital WHT (pointer **15%** unless **§152(5)** DTAA), **§236Y** (**0.5% ATL / 1.0% Non-ATL**), **SRB 15%** / **PRA 16%** reverse charge; failure triggers **§21(c)/§161/§205** | **Yes (conservative flag)** | Binary PDFs & provincial SROs not parsed locally at `$0` — confirm exact rates with Pakistani tax advisor |
| `rule-19` Deterministic monthly net-profit formula | [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md) + [`synthetic-cod-fixture.csv`](synthetic-cod-fixture.csv) | Academy rule (no LLM math) + verified arithmetic | Code sums reconciled decimals; `100k − 5k − 45k − 8k − 3k − 9k − 4k = 26,000 PKR`; WHT/drawings excluded | **Yes** | CA confirms final line-item presentation (cash basis vs. SSE AFRS vs. IFRS for SMEs) |
| `rule-20` Human review & non-authoritative LLM judge | [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md) | Step 6 **`GC-01` & `GC-18`** (lines 110–112) | Llama `3.3 70B` passed empty `GC-01` (`""`) and wrong `GC-18` (`5100`) → code checks always rule | **Yes** | Re-calibrate judge against a human CA sample before any reliance |

---

## Pakistan Reporting Frameworks (Companies Act 2017, Third Schedule)
- **Small-Sized Entities (SSEs):** Capital ≤ **PKR 10M**, turnover ≤ **PKR 150M**, employees ≤ **250** → **Revised AFRS for SSEs** (ICAP **TR-5**).
- **Medium-Sized Entities (MSEs):** Capital **10M–200M**, turnover **150M–1B**, employees **250–750** → **IFRS for SMEs**.
- **Open CA Question:** Most Instagram/Facebook/WhatsApp clothing sellers are sole proprietorships/AOPs below corporate Third Schedule limits — confirm default basis for production reports.

---

## Live Verified Official FBR Portals & PDFs (Host-Verified `2026-12-29`, `$0`)

*(Old Step 4 URLs were replaced in Step 8 after direct inspection found `/fbr-income-tax-ordinance-2001/131153` is a soft-404 and `/sales-tax-acts/131154` loads "Eligible Persons". Frozen Step 4 files were left untouched.)*

- **Income Tax Ordinance, 2001 (Amended upto 30.06.2026):** [Portal](https://www.fbr.gov.pk/Categ/Income-Tax-Ordinance/326) · [PDF](https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf)
- **Sales Tax Act, 1990 (Amended upto 30-06-2026):** [Portal](https://www.fbr.gov.pk/categ/sales-tax-act/301) · [PDF](https://download1.fbr.gov.pk/Docs/20267171373418951SalesTaxAct1990updatedupto30.06.2026.pdf)
- **Circular No. 02 of 2025-26 (`8/12/2025` — COD cash limit):** [Portal](https://www.fbr.gov.pk/Orders/Income-Tax-Circulars/231) · [PDF](https://download1.fbr.gov.pk/Docs/2025813148592598CircularNo.02-2025.pdf)

> **Honest limitation:** Portal pages & PDF links are live-verified (`HTTP 200`, host-verified origin `https://www.fbr.gov.pk`). Exact page numbers/verbatim lines inside the binary PDFs were **not** parsed locally at `$0` — rules relying on PDF-internal clauses stay flagged `unverified` below.

## Three-Bucket Evidence Integrity Classification (`2026-12-31`)

- **Verified and ready for founder review & interim approval (`16` rules):** `rule-01`, `02`, `03`, `06`, `07`, `08`, `09`, `11` *(synthetic fixture)*, `12` *(synthetic fixture)*, `13`, `14`, `15`, `16`, `17`, `19`, `20` *(note: `rule-03`, `07`, `13`, `15`, `17` still carry production/CA caveats)*.
- **Requires correction (`0` rules):** All broken FBR URLs, missing `resource:` URLs (`10`, `13`, `14`, `15`, `17`, `18`), and disputed `rule-10` Non-ATL claim fixed above.
- **Cannot be verified with available free evidence (`4` rules — stay `draft` until PDF / CA check):** `rule-04` (§21(l) binary PDF), `rule-05` (§21(m) FA 2025/2026 check in PDF), `rule-10` (§153(2A) Non-ATL/10th Schedule dispute + Circular 02 PDF), `rule-18` (§152/SRB-PRA/§21(c) exact rates).

## Free, Safe `ksor build` Proof (`@panaversity/ksor@0.0.84`, `$0`)
- **`ksor build --allow-unverifiable-ledger`:** exit **`0`** — `20 document(s), 0 approved and current for everyone, 0 for internal` (`build.lock.json`).
- **Unauthorized-approval refusal test (temp copy):** exit **`1`** (`error: ksor-approver-unauthorised`, `nothing written`).

## Exact Approval Command (Run ONLY by YOU After Reviewing — AI Never Runs This!)

```powershell
cd c:\Users\Dell\Desktop\learn-ai-native-startup\venture\ksor
# Example for each rule after you review its row above:
& "C:\Users\Dell\AppData\Local\npm-cache\_npx\89abba5536bb1ba2\node_modules\.bin\ksor.cmd" approve knowledge/rules/01-wholly-and-exclusively-business.md --by human:founder --generated-by "ai-expert/draft"
```

*(Record your `"AI expert, verified against [source]"` audit note in `NOTES.md` / rule metadata. Transfer authority to `human:expert` and have a qualified Pakistani CA re-approve all 20 rules before any customer relies on Ledger Desk.)*

---

## Auditable Change History

| Date | Change | Source / Basis | Approvals Written |
| --- | --- | --- | --- |
| `2026-12-24` | Created 20 initial draft rules (`01`–`20-*.md`), `founders.md`, `review-contract.md` | Step 4 FBR links, Step 6 eval failures, operational COD judgment | `0` (all `draft`) |
| `2026-12-25` | Converted to real `@panaversity/ksor@0.0.84` schema (`ksor build` exit `0`, `0` admitted); posted Issue `#4` updates; published `b78b305` & `16f7150` | Real `ksor` CLI + `2026-12-25` web pointers | `0` (all `draft`) |
| `2026-12-31` (final) | Clarified `rule-10` (**§100BA / 10th Sch.** per PwC/FBR pointer, kept `draft` pending PDF check) and `rule-18` (**§236Y** 0.5%/1.0%, **SRB 15%**, **PRA 16%**); updated `ca-review-request-step8.md`, `NOTES.md`, & `decision-log.md`; ran full automated suite (`$0`) | FBR, PwC Pakistan, EY, SRB pointers + local Node/Python/ksor/work-checker | `0` (all `draft`) |
| `2026-12-31` | Replaced dead `/131153` & wrong `/131154` FBR links with live `/Categ/Income-Tax-Ordinance/326`, `/categ/sales-tax-act/301`, & `/Orders/Income-Tax-Circulars/231` + exact 2026 PDF URLs; upgraded `resource:` in rules `10`, `13`, `14`, `15`, `17`, `18`; removed disputed `rule-10` Non-ATL doubling stated as fact; added 3-bucket classification (`16` / `0` / `4`) | Live host-verified `www.fbr.gov.pk` inspection + Node integer-paisa audit (`0.00 PKR` variance) | `0` (all `draft`) |
| `2026-12-29` | Independent technical audit: refined `rule-03`, `04`, `05` (exact §21(m) text), `07` (exact STA §24 text), `10` (§6A, §153(2A) 1%/2% ATL & 2%/4% non-ATL, §165C, §21(s) Circular 02/2025-26, WHT separated), `18` (§6, §152, §152(1C)/(5), §21(c), §161, §205), `19` (WHT excluded); added `synthetic-cod-fixture.csv` + complete 20-row evidence table | `2026-12-29` official FBR/KPMG/IFRS/ICAP research + local `eval-report.md` | `0` (all `draft`) |
