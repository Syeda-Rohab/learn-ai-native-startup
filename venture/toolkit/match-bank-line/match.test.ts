// Written FIRST from SPEC.md before match.ts is implemented.
// Rule: do NOT edit, skip, or delete any test to make the implementation pass.
// Runs with Node 24's built-in node:test — zero installs, zero network, $0.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  matchBankLine,
  type BankLine,
  type RecordedTransaction,
} from "./match.ts";

const BASE = "PKR";

describe("matchBankLine (SPEC.md tests-first suite)", () => {
  it("Case 1: matches exact amount, same day, matching reference", () => {
    const line: BankLine = {
      id: "B-1",
      date: "2026-12-10",
      amountMinor: 250000,
      currency: "PKR",
      reference: "cod-9001",
      description: "COD settlement batch",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-101",
        date: "2026-12-10",
        amountMinor: 250000,
        currency: "PKR",
        reference: " COD-9001 ",
        description: "Order #9001 COD",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.bankLineId, "B-1");
    assert.equal(result.status, "matched");
    assert.equal(result.matchedTransactionId, "T-101");
    assert.deepEqual(result.candidateTransactionIds, ["T-101"]);
  });

  it("Case 2: matches exact amount 3 days apart with no references (inclusive boundary)", () => {
    const line: BankLine = {
      id: "B-2",
      date: "2026-12-13",
      amountMinor: 120000,
      currency: "PKR",
      description: "Courier bank credit",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-102",
        date: "2026-12-10",
        amountMinor: 120000,
        currency: "PKR",
        description: "Order #9002",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "matched");
    assert.equal(result.matchedTransactionId, "T-102");
  });

  it("Case 3: returns no_match when date difference is 4 days", () => {
    const line: BankLine = {
      id: "B-3",
      date: "2026-12-14",
      amountMinor: 120000,
      currency: "PKR",
      description: "Late courier credit",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-103",
        date: "2026-12-10",
        amountMinor: 120000,
        currency: "PKR",
        description: "Order #9003",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "no_match");
    assert.equal(result.matchedTransactionId, null);
    assert.deepEqual(result.candidateTransactionIds, []);
  });

  it("Case 4 (awkward): returns ambiguous when two candidates match equally without reference", () => {
    const line: BankLine = {
      id: "B-4",
      date: "2026-12-11",
      amountMinor: 180000,
      currency: "PKR",
      description: "Unreferenced bank credit",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-202",
        date: "2026-12-10",
        amountMinor: 180000,
        currency: "PKR",
        description: "Order #9004B",
      },
      {
        id: "T-201",
        date: "2026-12-11",
        amountMinor: 180000,
        currency: "PKR",
        description: "Order #9004A",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "ambiguous");
    assert.equal(result.matchedTransactionId, null);
    assert.deepEqual(result.candidateTransactionIds, ["T-201", "T-202"]);
  });

  it("Case 5 (awkward): resolves two same-amount candidates using normalized reference", () => {
    const line: BankLine = {
      id: "B-5",
      date: "2026-12-11",
      amountMinor: 180000,
      currency: "PKR",
      reference: "INV-202",
      description: "Bank transfer with ref",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-201",
        date: "2026-12-11",
        amountMinor: 180000,
        currency: "PKR",
        description: "Order #9005A (no ref)",
      },
      {
        id: "T-202",
        date: "2026-12-10",
        amountMinor: 180000,
        currency: "PKR",
        reference: "inv-202",
        description: "Order #9005B",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "matched");
    assert.equal(result.matchedTransactionId, "T-202");
  });

  it("Case 6 (awkward): returns no_match for a split payment (never auto-bundles)", () => {
    const line: BankLine = {
      id: "B-6",
      date: "2026-12-10",
      amountMinor: 1000000,
      currency: "PKR",
      description: "Combined deposit",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-301",
        date: "2026-12-10",
        amountMinor: 600000,
        currency: "PKR",
        description: "Part 1",
      },
      {
        id: "T-302",
        date: "2026-12-10",
        amountMinor: 400000,
        currency: "PKR",
        description: "Part 2",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "no_match");
    assert.equal(result.matchedTransactionId, null);
  });

  it("Case 7 (awkward): matches refund only to negative amount with matching sign", () => {
    const line: BankLine = {
      id: "B-7",
      date: "2026-12-12",
      amountMinor: -450000,
      currency: "PKR",
      description: "Customer return refund",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-401",
        date: "2026-12-12",
        amountMinor: 450000,
        currency: "PKR",
        description: "Original sale",
      },
      {
        id: "T-402",
        date: "2026-12-11",
        amountMinor: -450000,
        currency: "PKR",
        description: "Approved refund",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "matched");
    assert.equal(result.matchedTransactionId, "T-402");
  });

  it("Case 8 (awkward): returns no_match for foreign currency even with identical number", () => {
    const line: BankLine = {
      id: "B-8",
      date: "2026-12-10",
      amountMinor: 5000,
      currency: "USD",
      description: "Foreign ad charge",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-501",
        date: "2026-12-10",
        amountMinor: 5000,
        currency: "PKR",
        description: "Local charge PKR 50",
      },
      {
        id: "T-502",
        date: "2026-12-10",
        amountMinor: 5000,
        currency: "USD",
        description: "Recorded USD charge",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "no_match");
    assert.match(result.reason, /currency/i);
  });

  it("Case 9 (awkward): skips transactions already marked alreadyMatched", () => {
    const line: BankLine = {
      id: "B-9",
      date: "2026-12-10",
      amountMinor: 90000,
      currency: "PKR",
      description: "Duplicate deposit check",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-601",
        date: "2026-12-10",
        amountMinor: 90000,
        currency: "PKR",
        alreadyMatched: true,
        description: "Already paired",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "no_match");
    assert.equal(result.matchedTransactionId, null);
  });

  it("Case 10 (awkward): excludes candidate with a different non-empty reference", () => {
    const line: BankLine = {
      id: "B-10",
      date: "2026-12-10",
      amountMinor: 75000,
      currency: "PKR",
      reference: "REF-A",
      description: "Payment A",
    };
    const txs: RecordedTransaction[] = [
      {
        id: "T-701",
        date: "2026-12-10",
        amountMinor: 75000,
        currency: "PKR",
        reference: "REF-B",
        description: "Payment B",
      },
    ];
    const result = matchBankLine(line, txs, BASE);
    assert.equal(result.status, "no_match");
  });

  it("handles empty transaction list and huge list (10,000 rows) without mutating inputs", () => {
    const line: BankLine = {
      id: "B-EMPTY",
      date: "2026-12-10",
      amountMinor: 10000,
      currency: "PKR",
      description: "Empty check",
    };
    assert.equal(matchBankLine(line, [], BASE).status, "no_match");

    const huge: RecordedTransaction[] = [];
    for (let i = 0; i < 10_000; i++) {
      huge.push({
        id: `T-H-${i}`,
        date: "2026-11-01",
        amountMinor: 1000 + i,
        currency: "PKR",
        description: "Noise row",
      });
    }
    huge.push({
      id: "T-NEEDLE",
      date: "2026-12-11",
      amountMinor: 10000,
      currency: "PKR",
      description: "Needle",
    });
    const beforeLength = huge.length;
    const result = matchBankLine(line, huge, BASE);
    assert.equal(huge.length, beforeLength);
    assert.equal(result.status, "matched");
    assert.equal(result.matchedTransactionId, "T-NEEDLE");
  });

  it("throws clear Errors on invalid date, non-integer amount, or blank id/baseCurrency", () => {
    const okTx: RecordedTransaction[] = [];
    assert.throws(
      () =>
        matchBankLine(
          {
            id: "B-BAD-DATE",
            date: "2026-02-30",
            amountMinor: 1000,
            currency: "PKR",
            description: "Impossible date",
          },
          okTx,
          BASE,
        ),
      /date/i,
    );
    assert.throws(
      () =>
        matchBankLine(
          {
            id: "B-FLOAT",
            date: "2026-12-10",
            amountMinor: 100.5,
            currency: "PKR",
            description: "Float amount",
          },
          okTx,
          BASE,
        ),
      /integer/i,
    );
    assert.throws(
      () =>
        matchBankLine(
          {
            id: "   ",
            date: "2026-12-10",
            amountMinor: 1000,
            currency: "PKR",
            description: "Blank id",
          },
          okTx,
          BASE,
        ),
      /id/i,
    );
    assert.throws(
      () =>
        matchBankLine(
          {
            id: "B-BAD-CUR",
            date: "2026-12-10",
            amountMinor: 1000,
            currency: "PKR",
            description: "Blank base currency",
          },
          okTx,
          "  ",
        ),
      /currency/i,
    );
  });
});
