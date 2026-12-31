# The Idea Gate — Ledger Desk (Step 15 — Pre-Evidence Memo)

> **HONEST STATUS: `DECISION PENDING` (`2027-01-01`, `$0`).**
> Real Step 12 interviews (`0/10`) and Step 14 prototype sessions (`0/5`) have **NOT occurred yet**. Per official Step 15 rules, **you may NOT pass the Idea gate without real evidence**, and **an AI must NEVER pick the founder's gate decision on her behalf.**

---

## 1. The Four Official Gates *(Pre-Evidence Snapshot)*

| Gate | Official Pass Condition | Evidence FOR *(Linked Repo Files)* | Evidence AGAINST / Missing | Status |
| --- | --- | --- | --- | --- |
| **1. Problem is real & specific** | Beachhead people have it often, costing time or money, in their own words (Steps 9 & 12) | Well-formed testable v4 hypothesis + approved Section 5 clarifications ([problem.md](problem.md)); COD prevalence **`95%`** live-verified ([market.md](market.md)) | **`0 / 10` real Step 12 interviews.** Zero seller-quoted hours, unrecovered PKR losses, or active workarounds. | **`NOT PASSED` *(no real evidence yet)*** |
| **2. Solution fits problem found** | Solution concept answers what interviewees described, not pre-Step-12 assumptions (Steps 12 & 14) | Narrow offline prop + integer-paisa guardrail built ([solution-concept.md](solution-concept.md), [`venture/prototype/`](../prototype/)) | **`0 / 5` real prototype sessions;** zero concept updates driven by watching real sellers. | **`NOT PASSED` *(no real evidence yet)*** |
| **3. Enough signal to build** | Several beachhead people *act* (pilot agreed, LOI, referral, redacted file, time given) — **NOT compliments** (Steps 12 & 14) | Zero fake signals logged (`discovery-tracker.csv` = `0` rows; `prototype-sessions.md` = `0` sessions) | **`0` pilots, `0` LOIs, `0` redacted samples sent, `0` referrals.** *(AI simulations & ChatGPT practice = NOT signals!)* | **`NOT PASSED` *(0 signals)*** |
| **4. First price could leave a margin** | Price from what buyers spend today leaves positive Contribution I in cost model (Step 13) | Tested TypeScript cost model ([model.ts](../toolkit/cost-model/model.ts), `6/6` tests passing): at `PKR 5,000/mo`, positive Contribution I (`+PKR 3,956` @ `$5/hr` junior; `+PKR 1,886` @ `$15/hr` CA) + outcome-contract draft map ([first-price.md](first-price.md)) | **Buyer spend today = `UNKNOWN` (`0` quotes).** `reviewMinutes = 45m` is **`guessed`**, not measured. At `PKR 3,000/mo` with `$15/hr` CA review, margin is **`-3.8%` LOSS** (max **`43.4 min`**); at `PKR 5,000/mo`, CA break-even ceiling is **`72.3 min`** (**`-24.4%` loss at `90 min`**). Free tiers (`ShipOps`, `Courierify` *(Shopify apps)*, `Zoho Books` `$0` free / `$10/mo` annual, `$12/mo` monthly) undercut aggressively. | **`NOT PASSED (paper model partly prepared)`** |

### Signals vs. Compliments Audit
- **Real buyer signals counted:** **`0`**.
- **Excluded (NOT signals):** AI Simulation #1 & #2, external ChatGPT practice, positive hypothetical comments (*"I'd use that"*), internal test passes.

---

## 2. The Three Playbook Exit Questions

| Playbook Exit Question | Current Answer *(From Gates Above)* |
| --- | --- |
| **1. Is there a real, specific problem?** | **Unproven yet.** Testable hypothesis is ready (`problem.md`), but requires **>= 5/10 real Step 12 interviews** meeting `RA-1` without tripping kill criteria. |
| **2. Does our solution address what we actually found?** | **Unproven yet.** Prop exists (`venture/prototype/`), but requires **5 real Step 14 sessions** showing sellers actually complete the 3-item check and what breaks. |
| **3. Is there enough evidence to justify building the MVP?** | **NO — not yet.** Gate 1–3 have `0` real-world evidence; Gate 4 lacks `quoted` buyer spend and `measured` review minutes. **Do NOT start MVP coding (Step 16) yet.** |

---

## 3. Decision Framework — The Four Honest Exits *(Decision Left `PENDING` for Founder!)*

| Exit Option | Strongest Case FOR *(Once Evidence Arrives)* | Strongest Case AGAINST *(Current Risks)* | Evidence Trigger That Selects This Exit |
| --- | --- | --- | --- |
| **Proceed** *(to MVP)* | Clean `RA-1/2/3` passes, real pilot agreements + redacted CSVs, positive margin even after timed human review. | Building software before CA sign-off or with `<3/10` WTP wastes months competing against free ShipOps/Courierify. | `>=5/10` `RA-1`, `>=4/10` strong `RA-2`, `>=3/10` `RA-3`, pilots agreed, `first-price.md` margin positive on measured review time. |
| **Start as a service first** | Sellers have real pain and want reviewed monthly profit **done for them** with AI behind the scenes, *before* trusting self-serve software. | Requires a committed Pakistani CA/reviewer (`human:expert`) and pricing `>= PKR 5,000–10,000/mo` so review minutes don't sink margin. | High `RA-1` pain + willingness to pay `>= PKR 5k/mo` for finished monthly close + distrust of self-serve tools. |
| **Pivot** *(back to Step 9)* | Real interviews reveal a sharper adjacent pain (e.g., *fake/refused order confirmation*, *off-portal size exchanges*, or *501–1,500 order Shopify brands*). | Loses prior 5-job narrow framing — acceptable if real evidence proves a better beachhead! | `RA-1` or `RA-3` kill criterion tripped in `50–500` IG sellers while clear pain emerges elsewhere. |
| **Park** | Sellers close happily on free Google Sheets / courier dashboards / ShipOps, lose `< PKR 10,000/90d`, and pay `PKR 0`. | Stops Ledger Desk — completely valid honest exit in this academy! | Multiple kill criteria fail with zero buyer signal across `10` real interviews. |

- **CURRENT DECISION:** **`PENDING`** *(awaiting real Step 12 interviews, Step 13 quotes, Step 14 sessions, and **founder's own decision**).*
- **What would reverse a later decision:** Pre-commit exact kill triggers (`RA-1 <5/10`, `RA-2 <4/10` strong, `RA-3 <3/10`, or timed review cost pushing margin negative).

---

## 4. Vertical Decision & PPP Entry Route Check
- Reference: [`vertical-decision.md`](vertical-decision.md) — **kept provisional (`NOT` marked final yet!)** until Step 12 confirms which systems real sellers actually run (`Native First` via redacted CSV vs. `Piggyback First` if a clear majority run Shopify/QuickBooks/Zoho).

---

## 5. One Thing AI Caught That Could Be Missed
- **Review-cost dominance (`~317×` vs. tokens) + free-tier squeeze:** Even if Step 6/13 model calls cost **\$0.01/month**, a **45-minute CA review at `$15/hr` costs `PKR 3,114/month`** — instantly turning `PKR 3,000/mo` negative (`-3.8%`), while ShipOps (`300 orders/mo`) and Courierify (`300 bookings/mo`) *(both Shopify apps — IG/WhatsApp-only sellers may not qualify)* plus Zoho Books (`$0` free tier; `$10/mo` annual / `$12/mo` monthly) anchor price expectations near **$0**. Unless Step 12 proves **`PKR 5,000–10,000/mo` willingness to pay** *or* deterministic code shrinks review below ~10–15 min, "human-reviewed close" breaks on tiny 50–150 order sellers.

---

## 6. Second-Opinion AI Review & Defence 2 Prep *(Pending Real Evidence)*
- **Independent second AI review (Codex / second model, review-only):** **`PENDING`** *(run AFTER Step 12–14 real evidence fills Sections 1–3).*
- **Defence 2 (<= 5 min, recorded link at top of `step-15-the-idea-gate/NOTES.md`):**
  1. **Minute 0–1:** Evidence FOR (linked `INT-NN`, `P1–P5`, `first-price.md`).
  2. **Minute 1–2:** Evidence AGAINST (disconfirming interviews, kill-criterion check, free competitors).
  3. **Minute 2–3:** Your honest decision (`Proceed` / `Service First` / `Pivot` / `Park`) + what would reverse it.
  4. **Minute 3–4:** Strongest investor objection (CA review cost + `$0` competitors) & your answer.
  5. **Minute 4–5:** One concrete thing you changed because of the evidence.
