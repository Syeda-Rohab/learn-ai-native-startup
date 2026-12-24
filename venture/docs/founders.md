# Founders & Working Agreement — Ledger Desk (Draft, Step 8)

*Mode: Solo founder (`human:founder`) with **no committed human partner or CA yet**. Updated on `2026-12-24`. No real names, contact details, or legal terms included.*

> **Legal reminder:** Equity, ownership splits, IP assignment, liability, and any binding co-founder or expert agreement **require a qualified lawyer**. This document is an operational working agreement only — **not** legal advice.

## 1. Who owns what

| Area | Interim Owner (Today) | Target Owner (Once Expert Joins) |
| --- | --- | --- |
| Final decisions, evidence, customer relationships & commits | `human:founder` | Both (`human:founder` + `human:expert` as agreed) |
| Domain rules (`venture/ksor/knowledge/rules/`), tax/COD judgment & review contract | `human:founder` *(interim — drafts verified against primary sources; zero customer reliance until qualified review)* | `human:expert` (committed Pakistani CA / ACCA / tax practitioner) |
| Technical stack, specs, evals, tests & deployments | `human:founder` *(AI acts as developer; founder approves every deploy & commit)* | Builder role (`human:founder`) |
| AI roles (not a legal partner, never records approvals) | AI co-founder / developer / draft domain expert | Supporting tool only |

## 2. How decisions are made & disagreements settled

- **Today (solo):** Every decision is logged in `venture/docs/decision-log.md` with date, options, who decided (`me`), reason, evidence, and reversal trigger. The AI may argue against assumptions and propose drafts, but **never** decides, approves rules, deploys, or commits.
- **Once a committed expert (`human:expert`) joins:**
  - `human:expert` owns domain rules, accounting classifications, tax risk calls, and signing the review contract.
  - `human:founder` owns product scope, technical stack, tests, security, and deployment approvals.
  - Both decide pricing, vertical changes, pivot decisions, and customer commitments.
- **Disagreement rule:** Put both views in `venture/docs/decision-log.md`. If unresolved within 48 hours: (1) accounting/tax safety defaults to the more conservative `Needs Human Review` option until verified against a primary source or outside CA; (2) technical/cost disputes use a reversible small experiment; (3) unresolved deadlocks go to a neutral qualified advisor before spending money or shipping to customers.

## 3. Time and commitment

- **Founder (`human:founder`):** `10 hours/week` *(confirmed by founder, `2026-12-24`)*.
- **Committed expert (`human:expert`):** **Not committed yet** — target route is [Panaversity Issue #4](https://github.com/panaversity/learn-ai-native-startup/issues/4) (`PENDING`) and unpaid volunteer outreach (`step-06-measure-an-ai-worker/accounting-expert-review-request.md`).
- **If commitment changes:** Update this file and log the date in `venture/docs/decision-log.md`. If a future partner steps back or reduces hours for more than 2 consecutive weeks, pause new customer commitments and consult a lawyer on any formal agreement.
