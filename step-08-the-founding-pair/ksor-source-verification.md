# KSoR Primary-Source Verification Workbook — Step 8 (`rule-01` to `rule-20`)

**Venture:** Ledger Desk (small Pakistani online clothing sellers & Instagram/Facebook/WhatsApp COD brands)

**Date prepared:** `2026-12-25` · **Cost:** `$0` · **Rule approval status:** **ALL 20 REMAIN `status: draft` (0 approvals recorded)**

> **CRITICAL HONESTY RULE:** Web search summaries below are **pointers to help you read the primary sources**, **not** proof of verification and **not** legal/tax advice. Per [Step 8 README](README.md#L107), **a person (never AI)** must open each primary PDF/source directly before ticking `[x]` and recording `"AI expert, verified against [source]"`. Customers may **not** rely on any rule until a qualified Pakistani CA / ACCA / tax practitioner (`human:expert`) reviews and signs off.

---

## 1. Free, Safe Way to Run `ksor build` (`$0`, No Cards, No Billing)

- **Tool:** Open-source Panaversity [`@panaversity/ksor`](https://github.com/panaversity/ksor) (free npm package, zero paid tier).
- **Local prerequisite:** Node.js `>=24` — **already satisfied (`v24.18.0` installed)**.
- **Important schema check before running:** Our `venture/ksor/.ksor/governance.yaml` and frontmatter were drafted offline before running `ksor init`. When you approve downloading `@panaversity/ksor`, follow this zero-risk 4-step sequence:
  1. Run `npx @panaversity/ksor@latest init ksor-schema-ref` in a **temporary scratch folder** outside `venture/` so your 20 draft rules cannot be overwritten.
  2. Diff the real `.ksor/governance.yaml`, `instance.md`, and sample frontmatter against `venture/ksor/` (especially `audiences`, `approvers`, `status`, and `build.lock.json`).
  3. Align `venture/ksor/.ksor/governance.yaml` (keeping `human:founder` interim authority and `drafts_admitted: false` / zero AI approvals).
  4. Run `npx @panaversity/ksor@latest build` inside `venture/ksor/` and verify:
     - While all 20 rules are `draft`: **`0` rules admitted** to machine surfaces.
     - Test unauthorized approval rejection (with a temporary copy) — `ksor build` must refuse it.
     - Only **after** genuine human verification/CA approvals are recorded: re-run `ksor build` and confirm admitted count rises.
- **Status right now:** **VERIFIED (`2026-12-25`, `@panaversity/ksor@0.0.84`, `$0`)!**
  - Schema aligned (`.ksor/governance.yaml`, `.ksor/people.yaml`, `instance.md` `format: 2`, and all 20 rules in `knowledge/rules/` using real KSoR OKF profile frontmatter).
  - `ksor build --allow-unverifiable-ledger` exit **`0`** (`shallow clone` note): **`20 document(s), 0 approved and current for everyone, 0 for internal`** (`build.lock.json`: `build_id sha256:c34c17442f364f82544ca4e3fa49d0b809e92c129464ab8b929e95d6b3f79d86`).
  - Temp-copy unauthorized-approval test (`ksor.approval.by: human:unauthorized-ai`): exit **`1`** (`error: ksor-approver-unauthorised`, `nothing written`). Temp folders deleted.
  - **Remaining step:** Only *after* genuine human source verification / CA approvals (`ksor approve ... --by human:founder` or `human:expert`), re-run `ksor build` to watch admitted count rise to `20`.

---

## 2. All 20 Rules — Primary-Source Verification Checklist

*(Leave every `[ ]` unchecked until **you** personally open the cited source or a qualified CA verifies it.)*

| ID | Rule Title | Type | Primary Source / Basis to Open | Key Detail Noted (`2026-12-25` web pointer — verify in PDF!) | Human Check |
| --- | --- | --- | --- | --- | --- |
| `rule-01` | Wholly and exclusively for business | Statute (FBR) | Income Tax Ordinance 2001 §20(1) ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Permits business deductions wholly & exclusively incurred for business, subject to §21 bars | `[ ]` Unverified |
| `rule-02` | Personal & household expenses disallowed | Statute (FBR) | Income Tax Ordinance 2001 §21(h) ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Bars personal, living, or family expenses from tax deduction | `[ ]` Unverified |
| `rule-03` | Mixed/shared costs require apportionment | Statute (FBR) | Income Tax Ordinance 2001 §20, §21(h), §67 ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Shared home/business bills require documented apportionment | `[ ]` Unverified |
| `rule-04` | Banking-channel warning for cash expenses | Statute (FBR) | Income Tax Ordinance 2001 §21(l) ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Web pointer cites **Rs. 250,000** aggregate cash limit per account head (exceptions apply — check latest Finance Act PDF!) | `[ ]` Unverified |
| `rule-05` | Cash salary payment warning | Statute (FBR) | Income Tax Ordinance 2001 §21(m) ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Web pointer cites **Rs. 32,000/month** salary cash limit; rule example (`38,000 PKR`) sits above threshold — verify latest Finance Act PDF & §149 WHT note! | `[ ]` Unverified |
| `rule-06` | Owner withdrawals are equity, not expense | Statute + Double-entry | ITO 2001 §20 + double-entry equity principle | Verify CoA adds `Owner Drawings` (equity) in production outside frozen Step 2 | `[ ]` Unverified |
| `rule-07` | Six-year record retention & receipt evidence | Statute (FBR) | Income Tax Ordinance 2001 §174 ([fbr.gov.pk](https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153)) | Web pointer confirms **6-year** retention & §174(2) disallowance authority without verifiable evidence | `[ ]` Unverified |
| `rule-08` | Unreceipted / vague vendor escalation | Operational + Step 6 | §174(2) + Step 6 `GC-16` (`eval-report.md`) | Operational control: escalate vague debits (`Needs Human Review`), never guess `5000` | `[ ]` Unverified |
| `rule-09` | Credit inflows never post to expense (`5xxx`) | Double-entry + Step 6 | Standard DR/CR discipline + Step 6 `GC-18` (`eval-report.md`) | Deterministic wall against Step 6 failure (`7,450.00 CR` → `5100`) | `[ ]` Unverified |
| `rule-10` | Gross COD settlement reconciliation formula | Operational judgment | Courier CSV sheets (Step 12) + CA review | `Gross COD − fees − RTO − returns − adjustments = payout` | `[ ]` Unverified |
| `rule-11` | COD order lifecycle statuses | Operational judgment | Courier scan lifecycle (Step 12) + CA review | 4 mutually exclusive states (`Delivered`, `Returned/RTO`, `Cancelled`, `In Transit`) | `[ ]` Unverified |
| `rule-12` | RTO return courier fees separate from refunds | Operational + Step 2 CoA | Step 2 CoA (`5100` vs. `5200`) + CA review | Keep courier return fee (`5100`) distinct from buyer refund (`5200`) | `[ ]` Unverified |
| `rule-13` | Customer returns & refunds handling | Accounting standard | IFRS 15 B20–B27 (refund liability / right to recover) + CA review | Production CoA should evaluate contra-revenue / refund liability (vs. demo `5200`) | `[ ]` Unverified |
| `rule-14` | Cancelled orders never book revenue/COGS | Accounting standard | IFRS 15 (no performance obligation transferred) + CA review | Cancel before dispatch = `0` revenue / `0` COGS | `[ ]` Unverified |
| `rule-15` | Prepaid orders & revenue timing | Accounting standard | IFRS 15 (contract liability / deferred revenue) + CA review | Advance before dispatch = **Contract Liability**, not revenue (`4000`) yet | `[ ]` Unverified |
| `rule-16` | Accrual COD receivable clearing precondition | Double-entry + Step 6 | Step 6 `GC-06` (`eval-report.md`) + CA review | Clear `1200` only if prior `DR 1200 / CR 4000` exists | `[ ]` Unverified |
| `rule-17` | Direct COGS for garments & packaging | Accounting standard | IAS 2 (inventories vs. COGS) + Step 2 CoA (`5000`/`5300`) | Bulk unsold fabric belongs in closing Inventory asset, not monthly COGS | `[ ]` Unverified |
| `rule-18` | Marketing ads, influencer reels & shoots | Operational + Tax check | Step 2 CoA (`5400`) + Pakistani tax advisor | Flag foreign Meta/Instagram ads & influencer payouts for WHT/tax check | `[ ]` Unverified |
| `rule-19` | Deterministic monthly net-profit formula | Engineering + Reporting | Academy rule (no LLM arithmetic) + CA review | Code sums reconciled decimals; unresolved variances shown below line | `[ ]` Unverified |
| `rule-20` | Human review & non-authoritative LLM judge | Engineering + Step 6 | Step 6 `cf-tuning-results.json` & `cf-heldout-results.json` | Llama `3.3 70B` passed empty `GC-01` & wrong `GC-18`; code checks rule | `[ ]` Unverified |

### Additional Statutory Check Found During `2026-12-25` Research (Ask CA Before Adding!)
- **Income Tax Ordinance 2001 §21(s) — Cash receipts / sales threshold:** Web pointers cite **Rs. 200,000** per invoice (50% of related claimed expenditure disallowed if received in cash/non-digital means above threshold; FBR circulars also apply to e-commerce COD). **Not yet a rule in `01..20` — flagged in `ca-review-request-step8.md` for CA confirmation against the latest Finance Act PDF.**

---

## 3. Approval Note Format (ONLY After Founder Personally Opens Each Source)

Do **not** let AI paste this into any rule file. When *you* finish opening a rule's source PDF and confirm it matches:

```yaml
status: approved
approval:
  by: human:founder
  date: YYYY-MM-DD
  note: "AI expert, verified against [exact document, URL, section/page, Finance Act year]"
```

Once a qualified Pakistani CA / ACCA / tax practitioner (`human:expert`) joins, transfer approval authority in `venture/ksor/.ksor/governance.yaml` and have **them** re-approve all rules before any customer relies on Ledger Desk.
