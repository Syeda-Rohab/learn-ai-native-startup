// Deterministic integer-paisa close engine for the Step 14 prop (SYNTHETIC DATA ONLY).
// Key safety rules inherited from Steps 3, 6, and 8:
//   1. Exact integer paisa math (1 PKR = 100 paisa) — zero floating-point rounding drift.
//   2. Unreceipted, temporary-delay, mixed, or unsure items NEVER auto-post as confirmed expense.
//   3. Personal / Owner Drawings NEVER reduce business net profit.

export interface AutoMatchedLine {
  readonly id: string;
  readonly date: string;
  readonly label: string;
  readonly kind: "revenue" | "cogs" | "courier_fee" | "packaging" | "ads";
  readonly amountPaisa: number;
}

export type ResolutionChoice =
  | "unrecovered_rto"
  | "temp_delay"
  | "business_unreceipted"
  | "owner_draw"
  | "mixed_review"
  | "unsure";

export interface UnclearLine {
  readonly id: string;
  readonly date: string;
  readonly label: string;
  readonly amountPaisa: number;
  readonly question: string;
  readonly options: ReadonlyArray<{ readonly id: ResolutionChoice; readonly label: string }>;
}

export interface SyntheticDataset {
  readonly autoMatched: ReadonlyArray<AutoMatchedLine>;
  readonly unclear: ReadonlyArray<UnclearLine>;
}

export interface CloseSummary {
  readonly revenuePaisa: number;
  readonly confirmedExpensePaisa: number;
  readonly ownerDrawingsPaisa: number;
  readonly heldForReviewPaisa: number;
  readonly heldItemIds: ReadonlyArray<string>;
  readonly draftNetProfitPaisa: number;
  readonly status: "ready_for_draft_close" | "needs_human_review";
  readonly reconciliationCheckPassed: boolean;
}

function assertNonNegInt(n: number, name: string): void {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(`${name} must be a non-negative integer in paisa.`);
  }
}

export function formatPkrFromPaisa(paisa: number): string {
  if (!Number.isInteger(paisa)) {
    throw new Error("paisa must be an integer.");
  }
  const sign = paisa < 0 ? "-" : "";
  const abs = Math.abs(paisa);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, "0");
  return `${sign}PKR ${whole.toLocaleString("en-US")}.${frac}`;
}

export function computeDraftClose(
  dataset: SyntheticDataset,
  answers: Readonly<Record<string, ResolutionChoice | undefined>>,
): CloseSummary {
  let revenuePaisa = 0;
  let confirmedExpensePaisa = 0;
  let ownerDrawingsPaisa = 0;
  let heldForReviewPaisa = 0;
  const heldItemIds: string[] = [];

  for (const row of dataset.autoMatched) {
    assertNonNegInt(row.amountPaisa, `${row.id}.amountPaisa`);
    if (row.kind === "revenue") {
      revenuePaisa += row.amountPaisa;
    } else {
      confirmedExpensePaisa += row.amountPaisa;
    }
  }

  for (const item of dataset.unclear) {
    assertNonNegInt(item.amountPaisa, `${item.id}.amountPaisa`);
    const choice = answers[item.id];
    if (choice === "unrecovered_rto") {
      // Confirmed unrecovered courier deduction (business expense)
      confirmedExpensePaisa += item.amountPaisa;
    } else if (choice === "owner_draw") {
      // Equity / personal draw — excluded from business net profit!
      ownerDrawingsPaisa += item.amountPaisa;
    } else {
      // Missing/undefined, "temp_delay", "business_unreceipted", "mixed_review", or "unsure"
      // -> ALWAYS hold for human review; NEVER auto-expense!
      heldForReviewPaisa += item.amountPaisa;
      heldItemIds.push(item.id);
    }
  }

  const draftNetProfitPaisa = revenuePaisa - confirmedExpensePaisa;
  const totalOutflowTracked =
    confirmedExpensePaisa + ownerDrawingsPaisa + heldForReviewPaisa;
  const expectedOutflow =
    dataset.autoMatched
      .filter((r) => r.kind !== "revenue")
      .reduce((acc, r) => acc + r.amountPaisa, 0) +
    dataset.unclear.reduce((acc, r) => acc + r.amountPaisa, 0);

  return {
    revenuePaisa,
    confirmedExpensePaisa,
    ownerDrawingsPaisa,
    heldForReviewPaisa,
    heldItemIds,
    draftNetProfitPaisa,
    status: heldItemIds.length === 0 ? "ready_for_draft_close" : "needs_human_review",
    reconciliationCheckPassed: totalOutflowTracked === expectedOutflow,
  };
}
