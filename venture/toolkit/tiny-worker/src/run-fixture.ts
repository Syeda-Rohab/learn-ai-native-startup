// Offline runner: executes the tiny worker from the synthetic Ledger Desk fixture
// and writes trace.json honestly labelled as mode = "recorded_fixture_not_live".
// Makes zero network calls, requires no API key, and spends $0.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { runAgentLoop } from "./agent-loop.ts";
import { FixtureModelClient, type RecordedFixture } from "./fixture-client.ts";

const TASK =
  "Suggest a category for the synthetic e-commerce transaction 'SWIFT COURIER COD FEE 1,250.00 DR' and say why.";

const fixturePath = resolve(
  import.meta.dirname,
  "..",
  "fixtures",
  "ledger-desk-single-tool.json",
);
const tracePath = resolve(import.meta.dirname, "..", "trace.json");

const fixture = JSON.parse(
  readFileSync(fixturePath, "utf-8"),
) as RecordedFixture;
const client = new FixtureModelClient(fixture);

const trace = await runAgentLoop({
  task: TASK,
  client,
  mode: "recorded_fixture_not_live",
});

writeFileSync(tracePath, JSON.stringify(trace, null, 2) + "\n", "utf-8");

console.log(`Mode:         ${trace.mode}`);
console.log(`Stop reason:  ${trace.stopReason}`);
console.log(`Total turns:  ${trace.totalTurns}`);
console.log(
  `Tokens:       ${trace.totalInputTokens} in / ${trace.totalOutputTokens} out`,
);
console.log(`Total cost:   $${trace.totalCostUsd.toFixed(6)} (illustrative)`);
console.log(`Trace saved:  ${tracePath}`);
console.log(`Final answer: ${trace.finalAnswer}`);
