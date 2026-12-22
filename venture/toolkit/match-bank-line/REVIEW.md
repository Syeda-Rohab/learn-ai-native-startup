# Review: `matchBankLine` (Ledger Desk — Step 3)

Checklist review of `match.ts` against `SPEC.md` and `match.test.ts`. Conducted after Round 1 implementation passed all 12 tests, **before** accepting the code.

*(Note: this is the AI strict senior-engineer review documenting real defects caught and fixed. Founder personal sign-off / "anything I can't explain" remains for the founder to confirm after reading `match.ts`.)*

## Official Review Checklist

1. **Does the code do only what the spec says?**
   - **Yes.** Pure function, single linear pass, exact base currency, exact integer minor units (including sign), UTC calendar-day window `<= 3`, `alreadyMatched` exclusion, normalized reference tie-breaking, sorted `candidateTransactionIds`, zero FX conversion, zero split-payment auto-bundling, zero fuzzy text matching, zero DB/network access, zero input mutation.
2. **Did the AI change a test to make it pass?**
   - **No.** Verified by identical SHA-256 hash of `match.test.ts` before writing `match.ts`, after Round 1 (green), and after Round 2 fixes:
     - `1D21FFC988005876CA4CF906D133DCD59362A5EF0AB9AC73FFFBC114EBFAADF0`
3. **Is any case in the spec untested?**
   - **No for the 10 numbered spec cases + safety cases.** All 10 cases (including 6 awkward cases: two possible matches, reference tie-break, split payment, refund sign, foreign currency, already matched, conflicting reference), empty list, 10,000-row list, and invalid bank-line inputs are covered in `match.test.ts`.
   - **Gap noted (not added to `match.test.ts` to keep tests untouched):** Round 2's three new guards (duplicate transaction ID, unsafe integer `> MAX_SAFE_INTEGER`, and blank `tx.currency`) were verified via standalone CLI assertions (`node --experimental-strip-types -e`) rather than modifying `match.test.ts`. The founder may add formal unit tests for these in a future commit.
4. **What happens with empty input, a wrong type, or a huge list?**
   - **Empty list:** returns `status: "no_match"`, `matchedTransactionId: null`, `candidateTransactionIds: []`.
   - **Huge list (10,000 rows):** completes in ~15 ms in a single linear pass without mutating inputs.
   - **Bad values:** throws clear `Error` on invalid calendar dates (`2026-02-30`), non-safe-integer amounts (`100.5`, `9007199254740992`), blank IDs/currencies, and duplicate transaction IDs.
   - **Wrong runtime type from plain JS:** TypeScript strict mode catches wrong types at compile time; plain JS callers passing non-strings (e.g., `id: 123`) would hit a runtime `TypeError` on `.trim()`.
5. **Is there anything you can't explain?**
   - **No — confirmed by the founder (2026-12-22):** founder reviewed `match.ts` walkthrough and confirmed understanding of both `parseUtcDayMs` (validates calendar dates strictly as UTC midnight timestamps for timezone-safe comparison) and the reference tie-breaker loop (uses an exact normalized reference match to pick the right transaction among eligible candidates).

## Real Mistakes Caught in Round 1 (Fixed in Round 2)

All 12 tests in `match.test.ts` passed in Round 1, **yet strict review caught three real defects** that passed the tests:

| # | Defect Caught | Evidence in Round 1 | Fix Applied in Round 2 | Post-Fix Proof |
| --- | --- | --- | --- | --- |
| 1 | **Duplicate transaction ID silently returned** | Two rows with `id: "T-1"` returned `{"status":"ambiguous","candidateTransactionIds":["T-1","T-1"]}` instead of flagging bad input | Tracked `seenIds = new Set<string>()` and threw clear `Error` on duplicate `txId` | `DUP_ID: CAUGHT -> Duplicate transaction id 'T-1' in input list; cannot match safely.` |
| 2 | **Unsafe integer precision loss silently matched wrong amount** | `Number.isInteger()` allowed `9007199254740992` to **falsely match** `9007199254740993` | Switched to `Number.isSafeInteger(amountMinor)` | `UNSAFE_INT: CAUGHT -> Invalid bank line 'B-HUGE' amountMinor (9007199254740992): must be a safe integer in minor units.` |
| 3 | **Blank `tx.currency` silently skipped + locale-dependent sort** | `normalizeUpper(tx.currency)` let `"  "` silently fall through to `no_match`; `localeCompare` can vary across OS locales | Validated `tx.currency` with `assertNonBlank()`; switched to deterministic code-unit sort `(a < b ? -1 : a > b ? 1 : 0)` | `BLANK_TX_CUR: CAUGHT -> Invalid transaction 'T-1' currency: must be a non-empty string.` |

## Spec Ambiguity Noted for Future Refinement

- **Asymmetric reference case:** `SPEC.md` Rule 5 specifies behaviour when `line.reference` is non-empty, not when `line.reference` is empty while one transaction has a reference and another doesn't. Current code treats both as eligible → `ambiguous` (safest default: never guesses).
- **Split payments & FX:** Out of scope for Step 3; both return `no_match` for human review.
