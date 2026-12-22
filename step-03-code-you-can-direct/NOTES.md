Done when: `venture/toolkit/match-bank-line/` contains a one-page `SPEC.md` (10 cases including 6 awkward ones), `match.test.ts` verified failing before implementation and unchanged afterward (matching SHA-256), `match.ts` passing all 12 tests under strict TypeScript, and `REVIEW.md` documenting real defects caught and fixed — with zero cost and my own pending inputs left honest.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total 1.5 hours

# Step 3 notes: Code You Can Direct

## What I did

Built the spec-first, tests-first bank-line matching function for **Ledger Desk (working name)** in `venture/toolkit/match-bank-line/` using **100% synthetic data**, strict TypeScript, **Node 24 built-in `node:test`**, zero `node_modules`, and strictly `$0`:

- `SPEC.md` — one-page specification with inputs, outputs, 8 strict rules, and **10 cases** (including 6 awkward cases: two possible matches, reference tie-break, split payment, refund sign, foreign currency, already matched, conflicting reference) plus empty/huge-list/invalid-input cases.
- `package.json` — `"type": "module"`, scripts: `typecheck` (`tsc --noEmit`), `test` (`node --experimental-strip-types --test match.test.ts`).
- `tsconfig.json` — strict TypeScript (`strict`, `noUncheckedIndexedAccess`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `exactOptionalPropertyTypes`, `allowImportingTsExtensions`, `noEmit`).
- `node-shims.d.ts` — minimal local declarations for `node:test` and `node:assert/strict` (zero `node_modules`, strict mode untouched).
- `match.test.ts` — 12 tests written **before** `match.ts` was implemented, verified failing first, and never altered.
- `match.ts` — pure matching function implementing `SPEC.md` (no mutation, UTC date math, `Number.isSafeInteger` amounts, duplicate-ID guard, deterministic code-unit sort).
- `REVIEW.md` — checklist review documenting **3 real defects** caught after all 12 tests passed, and fixed in Round 2.

**Tooling note (transparent):** Like Step 2, `match.test.ts` uses **Node 24's built-in `node:test` + `--experimental-strip-types`** and global **TypeScript 5.7.2 (`tsc --noEmit`)** instead of installing Vitest or `@types/node`, keeping the setup offline, `$0`, and lightweight with zero `node_modules`.

## How I know the tests were written before the code

Because Step 3 is not yet committed into two separate Git commits, the tests-first sequence is proven by the **captured red-phase run and identical SHA-256 hash** of `match.test.ts`:

- **SHA-256 before writing `match.ts`:** `1D21FFC988005876CA4CF906D133DCD59362A5EF0AB9AC73FFFBC114EBFAADF0`
- **Red phase (against unimplemented stub):** `12` tests total, **`0` pass, `12` fail** (`RED_EXIT=1`, `Error: Not implemented yet (red phase of tests-first build).`)
- **SHA-256 after Round 1 implementation:** `1D21FFC988005876CA4CF906D133DCD59362A5EF0AB9AC73FFFBC114EBFAADF0` (`12/12` pass)
- **SHA-256 after Round 2 review fixes:** `1D21FFC988005876CA4CF906D133DCD59362A5EF0AB9AC73FFFBC114EBFAADF0` (`12/12` pass in `235ms`, `tsc --noEmit` exit `0`)

*(Optional before publishing: commit `SPEC.md` + `match.test.ts` first if you want two separate commits in Git history.)*

## How to run (offline, `$0`)

```text
cd venture/toolkit/match-bank-line
npm run typecheck
npm test
```

## Dr. Gilsdorf rounds

- **Round 1 (initial `match.ts`, after all 12 tests turned green): 8.0/10.**
  - *Strengths:* All 12 tests passed on the first run; `match.test.ts` SHA-256 unchanged; strict `tsc --noEmit` exit `0`; clean UTC date parsing; handles 10,000 rows in one linear pass without mutating inputs.
  - *Real defects caught (passed all 12 tests!):*
    1. Duplicate transaction ID (`"T-1"` twice) silently returned `ambiguous` with `["T-1", "T-1"]`.
    2. `Number.isInteger()` allowed unsafe integers (`9007199254740992` falsely matched `9007199254740993`).
    3. Blank `tx.currency` silently fell through to `no_match`, and `localeCompare` sort was locale-dependent.
- **Round 2 (after fixing all 3 defects in `match.ts`, tests untouched): 9.2/10 (technical scope; founder personal walkthrough & inputs still pending).**
  - *Changes made:* Added `seenIds` duplicate-ID guard, switched to `Number.isSafeInteger()`, validated `tx.currency` with `assertNonBlank()`, switched to deterministic code-unit sort.
  - *Evidence:* `tsc --noEmit` exit `0`; `12/12` tests pass (`235ms`); CLI proof confirmed `DUP_ID`, `UNSAFE_INT`, and `BLANK_TX_CUR` all throw clear `Error` messages; `match.test.ts` SHA-256 unchanged.
  - *Second AI review:* Not run (optional).

## Founder walkthrough

- Confirmed by the founder (2026-12-22): reviewed `match.ts` and confirmed understanding of `parseUtcDayMs` (validates real calendar dates and converts them to UTC timestamps for safe comparison) and the reference tie-breaker (uses an exact normalized reference match to select the correct transaction). Also recorded in `venture/toolkit/match-bank-line/REVIEW.md` item #5.

## What I would do differently

Main shuru mein hi tamam edge cases ki list banati.

## Practice

First-attempt record from the founder's quiz conversation (verified with `practice.py score`), showing missed questions 6 (correct: B) and 9 (correct: D). *(Transparency note: Q4 was corrected from initial B to D before moving to Q5 in that record; in a separate `practice-questions` run in this Antigravity session, the submitted answers were `1 A, 2 B, 3 C D, 4 B, 5 A, 6 B, 7 C, 8 A, 9 D, 10 C` — 9 of 10, missing Q4. The lower 8 of 10 first-attempt score is kept here honestly.)*

- **Domain 1 (Directing Code You Did Not Write, 1.2):** 8 of 10

Practice: 8 of 10 (1 A, 2 B, 3 C D, 4 D, 5 A, 6 C, 7 C, 8 A, 9 B, 10 C)
Missed: 6 (Domain 1, 1.2, re-read Key concepts), 9 (Domain 1, 1.2, re-read Key concepts)

## Reflection

- What I learned: Maine seekha ke edge cases ko pehle sochna code ko zyada reliable banata hai.
- What was hard, and how I got past it: Mujhe hairani hui ke chhoti si coding mistake bhi galat matching ka result de sakti hai.
- What I will learn next on my own: Main code ko khud samajhne aur review karne ki practice improve karna chahti hoon.
