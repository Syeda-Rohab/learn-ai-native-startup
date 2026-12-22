# Spec: `matchBankLine` (Ledger Desk — Step 3)

One-page specification written **before** any implementation code. All examples use **100% synthetic (made-up)** e-commerce/COD data — zero real customer records.

## Purpose

Match one bank or courier-settlement statement line to the single recorded transaction it belongs to — or honestly return `no_match` / `ambiguous` so a human reviews it. **Never guess.**

## Inputs & Outputs

```ts
export type MatchStatus = "matched" | "ambiguous" | "no_match";

export interface BankLine {
  id: string;
  date: string;           // ISO calendar date "YYYY-MM-DD"
  amountMinor: number;    // Exact integer minor units (e.g., paisa/cents); positive = inflow, negative = outflow/refund
  currency: string;       // ISO 4217 code, e.g. "PKR", "USD"
  reference?: string;     // Optional payment/courier/settlement reference
  description: string;
}

export interface RecordedTransaction {
  id: string;
  date: string;           // ISO calendar date "YYYY-MM-DD"
  amountMinor: number;    // Exact integer minor units; positive = inflow, negative = outflow/refund
  currency: string;       // ISO 4217 code
  reference?: string;     // Optional reference
  description: string;
  alreadyMatched?: boolean; // True if already paired with another bank line
}

export interface MatchResult {
  bankLineId: string;
  status: MatchStatus;
  matchedTransactionId: string | null;
  candidateTransactionIds: string[];
  reason: string;
}

export function matchBankLine(
  line: BankLine,
  transactions: ReadonlyArray<RecordedTransaction>,
  baseCurrency: string,
): MatchResult;
```

## Rules (Strict — Do Not Add Unrequested Behaviour)

1. **Exact currency match:** Compare `line.currency` and `tx.currency` case-insensitively after trimming. Both must equal `baseCurrency` (normalized uppercase). A line in a currency other than `baseCurrency` returns `no_match` with a reason naming the currency mismatch (never auto-convert FX rates).
2. **Exact integer amount (minor units):** `line.amountMinor === tx.amountMinor`, including sign (`+` inflows match `+` inflows only; `-` refunds/outflows match `-` refunds/outflows only). Reject non-integer or non-finite `amountMinor` with a clear `Error`.
3. **Never double-match:** Ignore any transaction where `tx.alreadyMatched === true`.
4. **Date window:** Absolute calendar-day difference between `line.date` and `tx.date` must be **<= 3 days** (inclusive). Parse strictly as UTC calendar dates (`YYYY-MM-DD`) and reject invalid calendar dates (e.g., `2026-02-30` or bad format) with a clear `Error`.
5. **Reference tie-breaker (when present):** Normalize references by trimming and uppercasing.
   - If the bank line has a non-empty `reference`, and one or more eligible candidates (same currency, exact amount, within 3 days, not already matched) share that exact normalized reference, narrow candidates to those reference matches.
   - If the bank line has a non-empty `reference` and **no** candidate has that reference, keep reference-less candidates only? **No — explicit rule:** still match only if the transaction also has a matching reference **OR** has no reference at all; a candidate with a **different** non-empty reference must be excluded.
6. **Decision:**
   - **0 eligible candidates** → `status: "no_match"`, `matchedTransactionId: null`, `candidateTransactionIds: []`.
   - **1 eligible candidate** → `status: "matched"`, `matchedTransactionId: candidate.id`, `candidateTransactionIds: [candidate.id]`.
   - **2+ eligible candidates** → `status: "ambiguous"`, `matchedTransactionId: null`, `candidateTransactionIds: [...sortedIds]`. **Never pick arbitrarily.**
7. **Empty list & scale:** Empty `transactions` returns `no_match`. A large list (e.g., 10,000 rows) completes in a single linear pass with no recursion or quadratic blow-up.
8. **No mutation:** Never mutate `line` or `transactions`.

## Required Cases (10 Cases — Including 6 Awkward Ones)

| # | Case | Kind | Expected Result |
| --- | --- | --- | --- |
| 1 | Exact amount, same day, matching reference | Normal | `matched` (`T-101`) |
| 2 | Exact amount, 3 days apart, no reference on either side | Normal (boundary) | `matched` (`T-102`) |
| 3 | Exact amount, 4 days apart (outside 3-day window) | Boundary | `no_match` |
| 4 | **Two possible matches** (same amount, both within 3 days, no reference) | **Awkward** | `ambiguous` (`["T-201", "T-202"]`), never guesses |
| 5 | Two possible matches resolved by bank-line reference | **Awkward** | `matched` (`T-202`) |
| 6 | **Split payment** (one bank line of `10,000` paisa vs. two recorded transactions of `6,000` + `4,000`) | **Awkward** | `no_match` (do not guess/bundle splits) |
| 7 | **Refund** (negative bank line `-4,500` vs. positive sale `+4,500` and negative refund `-4,500`) | **Awkward** | `matched` to `-4,500` only (sign must match) |
| 8 | **Foreign currency** (USD line against PKR `baseCurrency`, even with same number) | **Awkward** | `no_match` (currency mismatch; no FX guessing) |
| 9 | **Already matched transaction** (`alreadyMatched: true`) | **Awkward** | `no_match` (never double-match) |
| 10 | **Different non-empty reference** (same amount/date, `REF-A` vs. `REF-B`) | **Awkward** | `no_match` |

## Extra Safety Cases (Tested Alongside)

- Empty `transactions` array → `no_match`.
- Huge list (`10,000` synthetic transactions) → finds the single match fast and cleanly without mutating input.
- Invalid input: invalid calendar date (e.g. `2026-02-30`), non-integer `amountMinor` (e.g. `100.5`), blank `line.id` / `baseCurrency` → throws clear `Error`.

## Out of Scope (Do Not Add)

- No partial/split-payment auto-allocation.
- No currency conversion or FX API calls.
- No fuzzy description matching (only exact amount, 3-day UTC date window, exact normalized reference, exact base currency).
- No database or network access.
