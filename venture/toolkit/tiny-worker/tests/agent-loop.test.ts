// Offline automated tests for the Step 2 tiny AI Worker.
// Runs with Node 24's built-in test runner (node:test) — zero API keys, zero network, $0.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";
import {
  DEFAULT_MAX_COST_USD,
  DEFAULT_MAX_TURNS,
  runAgentLoop,
} from "../src/agent-loop.ts";
import {
  FixtureModelClient,
  type RecordedFixture,
} from "../src/fixture-client.ts";
import { calculateCallCostUsd } from "../src/pricing.ts";

function loadFixture(name: string): RecordedFixture {
  const path = resolve(import.meta.dirname, "..", "fixtures", name);
  return JSON.parse(readFileSync(path, "utf-8")) as RecordedFixture;
}

describe("tiny-worker agent loop (offline, recorded fixtures, no key)", () => {
  it("calls lookupCategories once with the right input and stops on end_turn", async () => {
    const client = new FixtureModelClient(
      loadFixture("ledger-desk-single-tool.json"),
    );
    const trace = await runAgentLoop({
      task: "Suggest a category for 'SWIFT COURIER COD FEE 1,250.00 DR'.",
      client,
      mode: "recorded_fixture_not_live",
    });

    assert.equal(trace.stopReason, "completed");
    assert.equal(trace.totalTurns, 2);

    const toolCalls = trace.entries.filter(
      (e) => e.toolRequested !== null,
    );
    assert.equal(toolCalls.length, 1);
    assert.equal(toolCalls[0]?.toolRequested, "lookupCategories");
    assert.deepEqual(toolCalls[0]?.toolInput, {
      business_type: "ecommerce_clothing",
    });
    assert.match(trace.finalAnswer, /5100 Courier & COD Fees/);

    // Trace carries tokens, cost, and duration with zero API keys or secrets.
    assert.equal(trace.totalInputTokens, 1200);
    assert.equal(trace.totalOutputTokens, 157);
    assert.ok(trace.totalCostUsd > 0);
    for (const entry of trace.entries) {
      assert.ok(entry.durationMs >= 0);
      assert.ok(entry.costUsd > 0);
    }
    const serialized = JSON.stringify(trace);
    assert.doesNotMatch(serialized, /ANTHROPIC_API_KEY|sk-ant-|Bearer /i);
  });

  it("stops at the 5-turn cap when a fixture keeps requesting the tool", async () => {
    const client = new FixtureModelClient(
      loadFixture("infinite-tool-loop.json"),
    );
    const trace = await runAgentLoop({
      task: "Loop forever until stopped by the turn cap.",
      client,
      mode: "recorded_fixture_not_live",
    });

    assert.equal(trace.caps.maxTurns, DEFAULT_MAX_TURNS);
    assert.equal(trace.totalTurns, 5);
    assert.equal(trace.stopReason, "turn_cap");
    assert.match(trace.finalAnswer, /turn cap \(5 turns\)/i);
  });

  it("stops at the $0.05 dollar cap before overspending", async () => {
    const client = new FixtureModelClient(loadFixture("expensive-run.json"));
    const trace = await runAgentLoop({
      task: "Trigger the dollar cap.",
      client,
      mode: "recorded_fixture_not_live",
    });

    assert.equal(trace.caps.maxCostUsd, DEFAULT_MAX_COST_USD);
    // 12,000 in @ $3/1M ($0.036) + 1,500 out @ $15/1M ($0.0225) = $0.0585 >= $0.05
    assert.equal(trace.totalTurns, 1);
    assert.equal(trace.stopReason, "cost_cap");
    assert.ok(trace.totalCostUsd >= 0.05);
    assert.match(trace.finalAnswer, /dollar cap \(\$0\.05\)/i);
  });

  it("refuses unknown tools safely without executing arbitrary code", async () => {
    const client = new FixtureModelClient({
      model: "recorded-fixture/unknown-tool",
      responses: [
        {
          stopReason: "tool_use",
          text: "Trying an unknown tool.",
          toolUse: {
            id: "toolu_bad_01",
            name: "deleteDatabase",
            input: {},
          },
          inputTokens: 100,
          outputTokens: 20,
        },
      ],
    });

    const trace = await runAgentLoop({
      task: "Test unknown tool refusal.",
      client,
      mode: "recorded_fixture_not_live",
    });

    assert.equal(trace.stopReason, "unknown_tool");
    assert.equal(trace.totalTurns, 1);
    assert.match(trace.finalAnswer, /unknown tool 'deleteDatabase'/i);
  });

  it("calculates exact token-to-dollar cost from rates per million tokens", () => {
    // 15,000 in @ $3/1M ($0.045) + 400 out @ $15/1M ($0.006) = $0.051
    const cost = calculateCallCostUsd(15_000, 400, {
      inputPerMillionUsd: 3.0,
      outputPerMillionUsd: 15.0,
    });
    assert.equal(cost, 0.051);
  });

  it("redacts key-like and Bearer strings if a model ever echoes one", async () => {
    const fakeKey = "sk-ant-" + "A".repeat(24);
    const client = new FixtureModelClient({
      model: "recorded-fixture/secret-redaction",
      responses: [
        {
          stopReason: "end_turn",
          text: `Oops echoed ${fakeKey} and Bearer fakeTokenValue123`,
          inputTokens: 50,
          outputTokens: 10,
        },
      ],
    });

    const trace = await runAgentLoop({
      task: "Test trace redaction.",
      client,
      mode: "recorded_fixture_not_live",
    });

    assert.doesNotMatch(JSON.stringify(trace), /sk-ant-|Bearer\s+fakeToken/i);
    assert.match(trace.finalAnswer, /\[REDACTED\]/);
  });

  it("rejects non-integer maxTurns and non-positive maxCostUsd", async () => {
    const client = new FixtureModelClient(
      loadFixture("ledger-desk-single-tool.json"),
    );
    let caughtTurns = false;
    try {
      await runAgentLoop({
        task: "Invalid turns",
        client,
        mode: "recorded_fixture_not_live",
        maxTurns: 2.5,
      });
    } catch {
      caughtTurns = true;
    }
    assert.equal(caughtTurns, true);

    let caughtCost = false;
    try {
      await runAgentLoop({
        task: "Invalid cost",
        client,
        mode: "recorded_fixture_not_live",
        maxCostUsd: 0,
      });
    } catch {
      caughtCost = true;
    }
    assert.equal(caughtCost, true);
  });
});
