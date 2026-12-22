// Strict implementation of venture/toolkit/match-bank-line/SPEC.md.
// Pure function: zero database/network calls, zero mutation of inputs, no guessing.

export type MatchStatus = "matched" | "ambiguous" | "no_match";

export interface BankLine {
  id: string;
  date: string; // ISO calendar date "YYYY-MM-DD"
  amountMinor: number; // Exact integer minor units (e.g., paisa/cents)
  currency: string; // ISO 4217 code, e.g. "PKR", "USD"
  reference?: string;
  description: string;
}

export interface RecordedTransaction {
  id: string;
  date: string; // ISO calendar date "YYYY-MM-DD"
  amountMinor: number; // Exact integer minor units
  currency: string;
  reference?: string;
  description: string;
  alreadyMatched?: boolean;
}

export interface MatchResult {
  bankLineId: string;
  status: MatchStatus;
  matchedTransactionId: string | null;
  candidateTransactionIds: string[];
  reason: string;
}

const MAX_DAY_DIFF = 3;
const MS_PER_DAY = 86_400_000;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function normalizeUpper(value: string | undefined): string {
  return (value ?? "").trim().toUpperCase();
}

function assertNonBlank(value: string, label: string): string {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new Error(`Invalid ${label}: must be a non-empty string.`);
  }
  return trimmed;
}

function assertIntegerAmount(amountMinor: number, label: string): void {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new Error(
      `Invalid ${label} amountMinor (${String(amountMinor)}): must be a safe integer in minor units.`,
    );
  }
}

// Parses "YYYY-MM-DD" strictly as a UTC midnight timestamp so DST/local timezones never shift days.
function parseUtcDayMs(isoDate: string, label: string): number {
  const match = ISO_DATE_RE.exec(isoDate.trim());
  if (!match) {
    throw new Error(
      `Invalid ${label} date '${isoDate}': expected ISO YYYY-MM-DD format.`,
    );
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new Error(
      `Invalid ${label} date '${isoDate}': calendar date does not exist.`,
    );
  }
  return utcMs;
}

export function matchBankLine(
  line: BankLine,
  transactions: ReadonlyArray<RecordedTransaction>,
  baseCurrency: string,
): MatchResult {
  const bankLineId = assertNonBlank(line.id, "bank line id");
  const normalizedBase = assertNonBlank(
    baseCurrency,
    "baseCurrency",
  ).toUpperCase();
  const lineCurrency = assertNonBlank(line.currency, "bank line currency")
    .toUpperCase();
  assertIntegerAmount(line.amountMinor, `bank line '${bankLineId}'`);
  const lineDayMs = parseUtcDayMs(line.date, `bank line '${bankLineId}'`);
  const lineRef = normalizeUpper(line.reference);

  // Rule 1: never auto-convert foreign currency.
  if (lineCurrency !== normalizedBase) {
    return {
      bankLineId,
      status: "no_match",
      matchedTransactionId: null,
      candidateTransactionIds: [],
      reason: `Currency mismatch: bank line is ${lineCurrency}, expected base currency ${normalizedBase}.`,
    };
  }

  // Single linear pass for eligible candidates (Rules 1-5).
  const seenIds = new Set<string>();
  const eligible: RecordedTransaction[] = [];
  const exactRefMatches: RecordedTransaction[] = [];

  for (const tx of transactions) {
    const txId = assertNonBlank(tx.id, "transaction id");
    if (seenIds.has(txId)) {
      throw new Error(
        `Duplicate transaction id '${txId}' in input list; cannot match safely.`,
      );
    }
    seenIds.add(txId);

    if (tx.alreadyMatched === true) {
      continue;
    }

    assertIntegerAmount(tx.amountMinor, `transaction '${txId}'`);
    const txDayMs = parseUtcDayMs(tx.date, `transaction '${txId}'`);
    const txCurrency = assertNonBlank(
      tx.currency,
      `transaction '${txId}' currency`,
    ).toUpperCase();

    if (txCurrency !== normalizedBase) {
      continue;
    }
    if (tx.amountMinor !== line.amountMinor) {
      continue;
    }
    const dayDiff = Math.abs(lineDayMs - txDayMs) / MS_PER_DAY;
    if (dayDiff > MAX_DAY_DIFF) {
      continue;
    }

    const txRef = normalizeUpper(tx.reference);
    if (lineRef.length > 0 && txRef.length > 0 && txRef !== lineRef) {
      // Rule 5: exclude candidates carrying a conflicting non-empty reference.
      continue;
    }

    eligible.push(tx);
    if (lineRef.length > 0 && txRef === lineRef) {
      exactRefMatches.push(tx);
    }
  }

  const finalPool = exactRefMatches.length > 0 ? exactRefMatches : eligible;
  // Deterministic code-unit sort (independent of machine locale).
  const candidateIds = finalPool
    .map((tx) => tx.id.trim())
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  if (candidateIds.length === 0) {
    return {
      bankLineId,
      status: "no_match",
      matchedTransactionId: null,
      candidateTransactionIds: [],
      reason: "No unmatched transaction matched currency, exact amount, 3-day date window, and reference rules.",
    };
  }

  if (candidateIds.length === 1) {
    const onlyId = candidateIds[0]!;
    return {
      bankLineId,
      status: "matched",
      matchedTransactionId: onlyId,
      candidateTransactionIds: [onlyId],
      reason:
        exactRefMatches.length === 1
          ? `Matched transaction '${onlyId}' by exact amount, 3-day window, currency, and reference.`
          : `Matched unique transaction '${onlyId}' by exact amount, 3-day window, and currency.`,
    };
  }

  return {
    bankLineId,
    status: "ambiguous",
    matchedTransactionId: null,
    candidateTransactionIds: candidateIds,
    reason: `Found ${candidateIds.length} possible matches (${candidateIds.join(", ")}); human review required.`,
  };
}
