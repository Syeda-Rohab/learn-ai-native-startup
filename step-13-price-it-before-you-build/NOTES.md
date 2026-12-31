Done when: `venture/toolkit/cost-model/` has `SPEC.md`, `model.ts`, and passing tests; `venture/docs/first-price.md` calculates Contribution I across price options and sensitivity with every input honestly labelled `measured`, `quoted`, or `guessed` (`unknown` where unverified); real Step 12 interview quotes are cited once available.

- **Route:** On my own (solo founder, strict `$0` budget)
- **Hours:** ___ *(founder to fill honestly)*
- **Current status:** **MODEL & TESTS COMPLETE — AWAITING REAL STEP 12 `quoted` INTERVIEW SPEND & PILOT `measured` REVIEW TIME.** *NOT eligible for `step-13-done` yet.*

## What was built (autonomous `$0` sprint, `2027-01-01`)
- Wrote [SPEC.md](../venture/toolkit/cost-model/SPEC.md) **before** implementation.
- Built [model.ts](../venture/toolkit/cost-model/model.ts) and [model.test.ts](../venture/toolkit/cost-model/model.test.ts) using zero-install Node 24 `node:test` + strict `tsc --noEmit` (**`6/6` tests passing**, `187ms`, zero `node_modules`).
- Reused live **measured** token counts from Step 6 (`cf-tuning-results-v2.json` `gpt-oss-120b`), dated rate cards (`2026-12-23` Anthropic ref, `2026-12-24` CF Workers AI), and Step 2 `trace.json` (`recorded_fixture_not_live`) strictly as a **`guessed`** narrative baseline (NOT a live measurement).
- Wrote [first-price.md](../venture/docs/first-price.md): 3 rate cards, 4 PKR pricing tiers (`3k`/`5k`/`10k`/`15k`), junior (`$5/hr`) vs. CA (`$15/hr` — shows **`-3.8%` loss at `PKR 3,000/mo`**!), junior & CA break-even formula, and half/double sensitivity proving **human review swings contribution approximately `317×` more than AI tokens**.
- Added [review-timing-template.csv](../venture/toolkit/cost-model/review-timing-template.csv) (0 rows, zero PII — to measure real pilot review minutes) and [pricing-negotiation-prep.md](../venture/docs/pricing-negotiation-prep.md) (4 buyer objections, prompt-5 script, blank decision-log row).
- Re-audited `first-price.md` directly against `model.ts` (`2027-01-01`) and added **Section 5** (exact break-even review ceilings across all 4 tiers — e.g., `72.3 min` CA max at `PKR 5,000/mo`, **`-24.4%` loss at `90 min` CA review**) and **Section 6** (5-item outcome-contract draft mapping).

## Still pending (external evidence & founder work)
- Real Step 12 interview quotes (`quoted` buyer spend today — currently **`unknown`**).
- Timed human review minutes from real pilots (`measured` — currently **`guessed`: `45 min`**).
- Founder price decision logged in `venture/docs/decision-log.md` after co-founder negotiation (prompt 5).
- `What I would do differently`, `Gilsdorf` final round, and `Reflection`. *(Official practice questions verified: `10 of 11` below.)*

## Gilsdorf grades (pre-evidence technical check — capped pending quotes & pilot timing)
- **Model correctness & label honesty:** **9/10** *(6/6 tests pass, strict `tsc` exit `0`, `recorded_fixture_not_live` properly labelled `guessed`, independent Python audit matched every figure; capped until `quoted` spend & `measured` review min arrive).*

## What I would do differently
___ *(founder to write)*

## Practice questions
Practice: 10 of 11 (1 A, 2 B D, 3 C, 4 B, 5 A, 6 C, 7 D, 8 B, 9 C, 10 A, 11 B)
Missed: 11 (Domain 7, 7.1, re-read What you will build)

## Reflection
- What I learned: ___
- What was hard, and how I got past it: ___
- What I will learn next on my own: ___
