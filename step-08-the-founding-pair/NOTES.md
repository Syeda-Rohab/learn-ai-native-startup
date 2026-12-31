Done when: `venture/docs/founders.md` splits ownership, decision rules, disagreements, and commitment (with lawyer reminder), `venture/docs/review-contract.md` defines pass/fail + judgment checks, rejection workflow, and blank signature lines naming who must sign before customer reliance, `venture/ksor/` holds 20 draft rules (anonymized example + primary source, zero AI approvals) plus `instance.md` and `.ksor/governance.yaml`, `decision-log.md` records Step 8, and all remaining human/tool items (`ksor build`, founder source-checks & approvals, signature, 10 practice questions, hours, reflection) are honestly pending.

Route: On my own
Hours: 1 hour

# Step 08: The Founding Pair — NOTES

## What I did (Offline `$0` Drafts — Zero AI Approvals Recorded)

- Created `venture/docs/founders.md` (solo `human:founder` interim model, target `human:expert` transfer once a Pakistani CA joins, disagreement escalation rule, lawyer reminder for equity/legal agreements; hours left blank honestly).
- Created one-page `venture/docs/review-contract.md` (v1, interim founder acknowledged `human:founder · 2026-12-24`; qualified CA sign-off strictly `UNSIGNED`: 8 deterministic pass/fail checks + 4 judgment checks + rejection flow + signature block naming who must sign before customer reliance).
- Created `venture/ksor/instance.md`, `venture/ksor/.ksor/governance.yaml`, `venture/ksor/.ksor/people.yaml` (`human:founder` interim authority, zero AI approvals), and **20 draft rule files** (`venture/ksor/knowledge/rules/01..20-*.md`) tailored to small Pakistani online clothing COD sellers (aligned with Step 4 FBR portals and Step 6 `GC-01`–`GC-20` failures `GC-16`, `GC-06`, `GC-18`).
- Appended dated Step 8 entry to `venture/docs/decision-log.md`.
- Kept Steps 00–07 completely untouched (Step 7 is committed and tagged `step-07-done` at `25d5428`; `upstream/main` is synced). **Zero live APIs, zero installs, zero AI-written rule approvals.**
- Offline validation verified (`2026-12-24`): `20/20` rule files present with exact IDs `rule-01`–`rule-20`, `version: 1`, `status: draft`, `owner: human:founder`, both audiences, non-empty `source:`, anonymized synthetic `**Example`, `0` AI-written approvals, `0` trailing-whitespace issues, `review-contract.md` fits one page (`34` lines), `git diff --check` exit `0`.
- **Real `@panaversity/ksor@0.0.84` `ksor build` verified (`2026-12-25`, `$0`, offline cached binary after user-approved download):**
  - Aligned `venture/ksor/.ksor/governance.yaml`, added `people.yaml`, upgraded `instance.md` (`format: 2`), and converted all 20 draft rules (`knowledge/rules/01`–`20-*.md`) to real KSoR OKF profile frontmatter (`Policy`/`Control`, `sources` + GFM footnote citations, `ksor.owner: human:founder`, `ksor.audience: [internal]`, **strictly `status: draft`**, zero `ksor.approval`).
  - `ksor build --allow-unverifiable-ledger` exit **`0`** *(shallow clone flag)*: **`20 document(s), 0 approved and current for everyone, 0 for internal`** (`build.lock.json` `build_id sha256:c34c17442f364f82544ca4e3fa49d0b809e92c129464ab8b929e95d6b3f79d86`) — proves **zero drafts are admitted**.
  - Temp-copy unauthorized-approval test (`by: "human:unauthorized-ai"`): exit **`1`** with **`error: ksor-approver-unauthorised`** (`nothing written`) — proves **only `human:founder` is accepted**; temp copies deleted.
- Added ready-to-use Step 8 preparation packets (`2026-12-25`, `$0`, zero approvals claimed):
  - `step-08-the-founding-pair/ksor-source-verification.md` — 20-rule primary-source verification workbook (web pointers only, every `[ ]` left unchecked for the founder/CA; flags ITO 2001 §21(l) Rs. 250k, §21(m) Rs. 32k, §21(s) Rs. 200k cash-sales rule for CA check, IFRS 15 contract/refund liabilities, IAS 2 inventory) + zero-risk `ksor build` `$0` plan (`Node v24.18.0` ready).
  - `step-08-the-founding-pair/ca-review-request-step8.md` — free, voluntary Pakistani CA / ACCA / accounting lecturer review packet (email + short LinkedIn/WhatsApp + anonymized sign-off block + free outreach channels including Panaversity Issue `#4`).

## Still Pending (Official Requirements Not Yet Met — Honest Record)

1. **Primary-source verification & rule approvals (all 20 rules remain `status: draft`, `0` admitted by `ksor build`):** Zero AI-written approvals and zero claims of expert or primary-source verification. Before customer reliance, open and verify each cited primary source (or engage a qualified Pakistani CA/tax practitioner via [Panaversity Issue #4](https://github.com/panaversity/learn-ai-native-startup/issues/4) / volunteer CA packet), transfer authority to `human:expert` in `.ksor/governance.yaml`, re-approve all 20 rules via `ksor approve`, and re-run `ksor build` to reach `20` admitted.
2. **Qualified CA signature on `review-contract.md` v1:** Interim founder acknowledgment recorded (`human:founder · 2026-12-24`), which is **not** qualified CA approval; CA sign-off remains `UNSIGNED`.
3. **Git publication:** Not yet committed, tagged `step-08-done`, or pushed (note: `ksor build` also flagged shallow clone `--allow-unverifiable-ledger` and uncommitted `venture/ksor/`).

## Gilsdorf grades

| Round | Correctness ( /10) | Safety & tenant isolation ( /10) | Clarity ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| Round 1 (offline drafts) | 8/10 | 9.5/10 | 8.5/10 | 7.5/10 (capped — human items & `ksor build` open) | All 20 rules strictly `draft` (zero AI approvals), governance draft, `review-contract.md` covers deterministic + judgment checks & sign-off wall, zero fake partners/signatures/contacts |
| Round 2 (confirmed founder inputs) | 8.5/10 | 9.5/10 | 9/10 | 8.0/10 (capped — `ksor build` & rule approvals pending) | Recorded `10 hours/week` in `founders.md`, `Hours: 1 hour`, interim founder acknowledgment on `review-contract.md` (`human:founder · 2026-12-24`, NOT CA approval), `Practice: 10 of 10`, `What I would do differently`, and 3 `Reflection` lines; all 20 rules kept honestly `draft` |
| Round 3 (real `ksor build` verified) | 9/10 | 10/10 | 9/10 | 8.5/10 (capped — 20 rules awaiting human/CA approval) | Aligned `venture/ksor/` to real `@panaversity/ksor@0.0.84` schema; `ksor build` exit `0` (`0` drafts admitted, `build_id sha256:c34c1744...`); temp unauthorized-approval test rejected (`ksor-approver-unauthorised`, exit `1`); temp files deleted |
| Round 4 (`2026-12-29` independent technical audit) | 9.2/10 | 10/10 | 9.2/10 | 8.5/10 (capped — 0 Issue #4 replies, CA review pending) | Re-checked Issue `#4` (`0 new replies after #issuecomment-8043973515`); refined `rule-03`, `04`, `05`, `07`, `10` (separated WHT from `5100`), `18`, and `review-contract.md` line 9 with Finance Act 2023/2025, FBR Circular 02/2025-26 & SSE/MSE pointers (all clearly marked unverified); zero AI approvals written |
| Round 5 (`2026-12-31` evidence integrity & live FBR links) | 9.5/10 | 10/10 | 9.5/10 | 8.5/10 (capped — 20 rules awaiting founder `ksor approve` & CA sign-off) | Replaced dead `/131153` & wrong `/131154` FBR links with live `/Categ/Income-Tax-Ordinance/326`, `/categ/sales-tax-act/301`, & `/Orders/Income-Tax-Circulars/231` + 2026 PDF URLs; upgraded `resource:` fields on `10`, `13`, `14`, `15`, `17`, `18`; updated `rule-05` (§21(m) verbatim), `rule-07` (STA §24 ADRC clause), `rule-10` (§6A/§153(2A)/§100BA 10th Sch. pending PDF check), `rule-18` (§152/§236Y/SRB 15%/PRA 16%), `rule-19` (WHT excluded); verified `synthetic-cod-fixture.csv` (`0.00 PKR` variance, integer-paisa `PASS`); zero AI approvals executed |

## What I would do differently

I would involve a qualified accounting expert earlier.

## Practice questions

Practice: 10 of 10 (no misses — founder-reported score on the 10 official Step 8 questions; Q4 Choose two included)

## Reflection

- What I learned: I learned that AI-generated rules must be verified by humans and qualified experts before use.
- What was hard, and how I got past it: Organizing the 20 KSoR rules was challenging, so I divided the work into smaller steps and checked them.
- What I will learn next on my own: I will learn to verify KSoR rules against primary sources and qualified experts.
