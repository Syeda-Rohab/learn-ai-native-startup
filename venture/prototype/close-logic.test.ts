import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  computeDraftClose,
  formatPkrFromPaisa,
  type SyntheticDataset,
} from "./close-logic.ts";

const dataset = JSON.parse(
  fs.readFileSync(new URL("./synthetic-cases.json", import.meta.url), "utf-8"),
) as SyntheticDataset;

test("1. unanswered unclear items ALL stay held for human review (zero auto-expense)", () => {
  const res = computeDraftClose(dataset, {});
  // Auto revenue: 72,000 + 88,000 + 60,000 = 220,000 PKR
  assert.equal(res.revenuePaisa, 22_000_000);
  // Auto confirmed expense: 95,000 + 13,750 + 6,500 + 24,000 = 139,250 PKR
  assert.equal(res.confirmedExpensePaisa, 13_925_000);
  // Unclear: 4,800 + 5,000 + 18,500 = 28,300 PKR all held
  assert.equal(res.heldForReviewPaisa, 2_830_000);
  assert.equal(res.ownerDrawingsPaisa, 0);
  assert.equal(res.draftNetProfitPaisa, 8_075_000); // PKR 80,750.00
  assert.equal(res.status, "needs_human_review");
  assert.equal(res.reconciliationCheckPassed, true);
  assert.deepEqual(res.heldItemIds, ["SYN-08", "SYN-09", "SYN-10"]);
});

test("2. owner draws (personal school fee) NEVER reduce business net profit", () => {
  const res = computeDraftClose(dataset, {
    "SYN-08": "unrecovered_rto",
    "SYN-09": "owner_draw",
    "SYN-10": "owner_draw",
  });
  // Only SYN-08 (4,800 PKR) adds to expense -> 139,250 + 4,800 = 144,050 PKR
  assert.equal(res.confirmedExpensePaisa, 14_405_000);
  // Drawings: 5,000 + 18,500 = 23,500 PKR excluded from net profit!
  assert.equal(res.ownerDrawingsPaisa, 2_350_000);
  assert.equal(res.heldForReviewPaisa, 0);
  assert.equal(res.draftNetProfitPaisa, 7_595_000); // PKR 75,950.00
  assert.equal(res.status, "ready_for_draft_close");
  assert.equal(res.reconciliationCheckPassed, true);
});

test("3. temporary delay and unreceipted cash stay held for human review (never guessed)", () => {
  const res = computeDraftClose(dataset, {
    "SYN-08": "temp_delay",
    "SYN-09": "business_unreceipted",
    "SYN-10": "mixed_review",
  });
  assert.equal(res.confirmedExpensePaisa, 13_925_000);
  assert.equal(res.heldForReviewPaisa, 2_830_000);
  assert.equal(res.status, "needs_human_review");
  assert.equal(res.reconciliationCheckPassed, true);
});

test("4. PKR formatting works cleanly for positive, zero, and negative paisa", () => {
  assert.equal(formatPkrFromPaisa(7_595_000), "PKR 75,950.00");
  assert.equal(formatPkrFromPaisa(0), "PKR 0.00");
  assert.equal(formatPkrFromPaisa(-150_25), "-PKR 150.25");
});

test("5. rejects non-integer or negative paisa amounts", () => {
  assert.throws(() =>
    computeDraftClose(
      {
        autoMatched: [
          {
            id: "BAD",
            date: "2026-11-01",
            label: "Bad float",
            kind: "revenue",
            amountPaisa: 100.5,
          },
        ],
        unclear: [],
      },
      {},
    ),
  );
  assert.throws(() =>
    computeDraftClose(
      {
        autoMatched: [],
        unclear: [
          {
            id: "BAD-NEG",
            date: "2026-11-01",
            label: "Negative paisa",
            amountPaisa: -100,
            question: "?",
            options: [],
          },
        ],
      },
      {},
    ),
  );
});

test("6. switching an item back to unsure immediately re-holds it for human review", () => {
  const res = computeDraftClose(dataset, {
    "SYN-08": "unrecovered_rto",
    "SYN-09": "unsure",
    "SYN-10": "owner_draw",
  });
  assert.equal(res.heldForReviewPaisa, 500_000);
  assert.deepEqual(res.heldItemIds, ["SYN-09"]);
  assert.equal(res.status, "needs_human_review");
  assert.equal(res.reconciliationCheckPassed, true);
});

test("7. index.html stays offline (zero external URLs) and synced verbatim with synthetic-cases.json", () => {
  const html = fs.readFileSync(new URL("./index.html", import.meta.url), "utf-8");
  assert.equal(/https?:\/\//i.test(html), false, "index.html must not contain external URLs");
  assert.ok(html.includes("revenuePaisa: 22000000"), "revenuePaisa must match autoMatched sum");
  assert.ok(html.includes("baseExpensePaisa: 13925000"), "baseExpensePaisa must match autoMatched expenses");
  for (const item of dataset.unclear) {
    assert.ok(html.includes(`id: "${item.id}"`), `missing id ${item.id}`);
    assert.ok(html.includes(`date: "${item.date}"`), `missing date ${item.date}`);
    assert.ok(html.includes(`label: ${JSON.stringify(item.label)}`), `label drift on ${item.id}`);
    assert.ok(html.includes(`amountPaisa: ${item.amountPaisa}`), `amount drift on ${item.id}`);
    assert.ok(html.includes(`question: ${JSON.stringify(item.question)}`), `question drift on ${item.id}`);
    for (const opt of item.options) {
      assert.ok(
        html.includes(`{ id: "${opt.id}", label: ${JSON.stringify(opt.label)} }`),
        `option drift on ${item.id}.${opt.id}`,
      );
    }
  }
});
