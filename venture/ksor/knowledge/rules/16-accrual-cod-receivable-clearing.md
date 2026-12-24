---
type: Control
title: "Accrual COD receivable clearing precondition"
description: "Only clear a courier payout against `1200 Accounts Receivable / COD Receivable` when an earlier accrual entry (`DR 1200 / CR 4000`) already recorded that exact sale on dispatch..."
status: draft
order: 16
sources:
  - id: src-rule-16
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Step 6 GC-06 failure analysis & draft double-entry judgment (verify against Pakistani CA review)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: verify against qualified CA review (Step 6 GC-06 precondition)` *(operational judgment)*

Only clear a courier payout against `1200 Accounts Receivable / COD Receivable` when an earlier accrual entry (`DR 1200 / CR 4000`) already recorded that exact sale on dispatch or delivery. Without that prior receivable balance, crediting `1200` creates a negative asset balance; route to human review when accrual vs. cash basis is unknown.

**Example (synthetic):** Courier deposits `15,000 PKR` on day 10. If day 3 already posted `DR 1200 / CR 4000` for `15,000 PKR`, clear `1200`. If no prior `1200` entry exists, pause and flag basis-check required instead of guessing `1200` vs. `4000`. [^src-rule-16]

[^src-rule-16]: Step 6 GC-06 failure analysis & draft double-entry judgment (verify against Pakistani CA review)
