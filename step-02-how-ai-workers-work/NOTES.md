Done when: `venture/toolkit/tiny-worker/` runs the synthetic `lookupCategories` tool in a strict TypeScript agent loop with a 5-turn cap and a $0.05 dollar cap, produces a secret-free `trace.json`, passes recorded-fixture tests (including a failing-then-passing turn-cap proof), and honestly documents the deferred live API run plus my own pending inputs.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total 1.5 hours

# Step 2 notes: How AI Workers Work

## What I did

Built a minimal, readable, strict-mode TypeScript AI Worker in `venture/toolkit/tiny-worker/` for **Ledger Desk (working name)** (E-commerce Financial Intelligence System), using 100% synthetic data and strictly `$0` spend:

- `package.json` — `"type": "module"`, scripts: `typecheck` (`tsc --noEmit`), `test` (`node --experimental-strip-types --test tests/agent-loop.test.ts`), `demo:offline` (`node --experimental-strip-types src/run-fixture.ts`).
- `tsconfig.json` — strict TypeScript (`strict`, `noUncheckedIndexedAccess`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `exactOptionalPropertyTypes`, `allowImportingTsExtensions`, `noEmit`).
- `.env.example` — placeholder variable names only (`ANTHROPIC_API_KEY`, `FREE_API_KEY`). Verified no real `.env` file was created and `.gitignore:6:.env` ignores `venture/toolkit/tiny-worker/.env`.
- `src/types.ts` — strict interfaces for messages, tool definitions, model responses, pricing, model client, trace rows, and run traces.
- `src/pricing.ts` — pure token-to-dollar cost math using illustrative published rates (`$3.00`/1M input, `$15.00`/1M output), rounded to 6 decimal places.
- `src/tools.ts` — single venture tool `lookupCategories` with a synthetic `ecommerce_clothing` chart of accounts (codes `4000`, `1200`, `5000`, `5100`, `5200`, `5300`, `5400`, `5999`) and runtime input validation.
- `src/agent-loop.ts` — hand-built agent loop enforcing `DEFAULT_MAX_TURNS = 5`, `DEFAULT_MAX_COST_USD = 0.05` (checked before and after model calls), allow-listed tool execution (`unknown_tool` refusal), positive integer/finite cap validation, and secret/Bearer-token redaction across `task`, `finalAnswer`, pushed assistant messages, and `toolInput` string values.
- `src/fixture-client.ts` — `FixtureModelClient` implementing `ModelClient`; replaces only the model call so the real loop and tool execute normally.
- `src/anthropic-client.ts` — non-calling placeholder skeleton for a future funded/free-tier API run. Never makes network calls or logs keys/headers.
- `src/node-shims.d.ts` — minimal local type declarations for the exact Node 24 built-ins used (`node:fs`, `node:path`, `node:test`, `node:assert/strict`, `process.env`, `ImportMeta.dirname`), avoiding `@types/node` installation under strict `$0` / offline / zero-`node_modules` constraints.
- `src/run-fixture.ts` — offline runner executing `fixtures/ledger-desk-single-tool.json` and writing `trace.json` labelled `mode: "recorded_fixture_not_live"`.
- `fixtures/ledger-desk-single-tool.json` — 2-turn synthetic fixture (`lookupCategories` for `ecommerce_clothing`, then draft suggestion `5100 Courier & COD Fees`).
- `fixtures/infinite-tool-loop.json` — fixture that always requests `lookupCategories` to prove the 5-turn cap.
- `fixtures/expensive-run.json` — fixture with `12,000` input / `1,500` output tokens (`$0.0585`) to prove the `$0.05` dollar cap.
- `tests/agent-loop.test.ts` — 7 automated offline tests using Node 24's built-in `node:test` and `node:assert/strict`.
- `trace.json` — saved offline trace (`mode: "recorded_fixture_not_live"`, `stopReason: "completed"`, `totalTurns: 2`, `1200` input / `157` output tokens, illustrative cost `$0.005955`, zero secrets).

**Tooling substitution (transparent):** Step 2's prompt mentions Vitest. Because this laptop hangs under heavy installs, the sandbox has no network access for `npm install`, and the budget is strictly `$0`, `tests/agent-loop.test.ts` uses **Node 24's built-in `node:test` + `--experimental-strip-types`** and global **TypeScript 5.7.2 (`tsc --noEmit`)** with `src/node-shims.d.ts`. Zero `node_modules` were installed.

## How to run (offline, `$0`)

```text
cd venture/toolkit/tiny-worker
npm run typecheck
npm test
npm run demo:offline
```

## Deferred live API run (`$0` constraint)

The Step 2 README asks for an Anthropic Console workspace with a monthly spending limit, an API key in a git-ignored `.env`, and one real live API run.

- **Status:** **Deferred (not completed).**
- **Reason:** Strict `$0` budget (no paid APIs, subscriptions, trials, cards, billing, or unexpected charges). No Anthropic Console account or API key was created.
- **What was built instead:** `src/anthropic-client.ts` holds a safe non-calling placeholder, and `trace.json` was generated from `fixtures/ledger-desk-single-tool.json` and honestly labelled `mode: "recorded_fixture_not_live"`.
- **Secrets check:** `.gitignore:6:.env` was verified via `git check-ignore -v venture/toolkit/tiny-worker/.env`; no `.env` file exists on disk.

## Turn-cap failing-then-passing demonstration

To prove the turn-cap test genuinely catches a broken cap:

1. **Broken cap run (`maxTurns: 99` against `fixtures/infinite-tool-loop.json`):**
   - Command: `node --experimental-strip-types -e "... runAgentLoop({ ..., maxTurns: 99 }) ... assert.equal(t.totalTurns, 5)"`
   - Result: **FAIL** (`BROKEN_CAP_EXIT=1`) — `With broken cap=99: totalTurns=34, stopReason=cost_cap` (`AssertionError [ERR_ASSERTION]: Expected turn cap to stop at 5 turns: 34 !== 5`).
   - Note: even with the turn cap broken, the `$0.05` dollar cap acted as a second safety net and stopped the loop at turn 34.
2. **Restored cap run (`DEFAULT_MAX_TURNS = 5` via `npm test`):**
   - Result: **PASS** (`TEST_EXIT=0`, `7/7` tests passed in `179.7ms`), including `stops at the 5-turn cap when a fixture keeps requesting the tool`.

## The six words (in your own words)

- **Model:** Model wo hota h jo kisi specific kaam k liye banaya gaya ho or jiske features hote h or jisme tokens bhi lgte h i think so.
- **Token:** Words jab chunk m use hote h to token lgte h uske peeche tokens hote h word generate krne k peeche.
- **Tool:** Tool wo jo specific kaam k liye hota h like flow ai wo ai videos k liye best h.
- **Agent loop:** Agent loop wo jo agent k through loop chlta h or wo task complete hota h jo ham chahteh.
- **MCP server:** MCP server basically aik cheez ko doosri cheez se connect krne k liye use test krne k liye hotah.
- **AI Worker:** AI worker jo basically worker ki trha kaam kre or validation human se le human ka main role final decision or uska insan k sath worker ki trha kaam krna.

## Dr. Gilsdorf rounds

- **Round 1 (AI technical self-review, initial 14 files): 7.5/10.**
  - *Strengths:* Clean readable loop, strict `tsconfig.json`, allow-listed `lookupCategories` tool, both caps enforced in code, honest `recorded_fixture_not_live` label, `6/6` offline tests passed.
  - *Real defects found:*
    1. `tsc --noEmit` exited `2` (10 errors) because `@types/node` is not installed offline.
    2. `redactPossibleSecret()` missed `Bearer <token>` strings and did not sanitize `toolInput` strings in `trace.json` or assistant text pushed back into history on `tool_use` turns.
    3. `maxTurns` / `maxCostUsd` validation allowed non-integer `maxTurns` (e.g., `2.5`) and non-finite `maxCostUsd` (e.g., `Infinity` / `NaN`).
    4. The pricing test numbers matched a practice question exhibit too closely; replaced with unrelated test numbers (`15,000` in / `400` out -> `$0.051`).
- **Round 2 (after fixes): 9.0/10 (offline scope only; capped below 10 because live API run is deferred).**
  - *Changes made:* Added minimal `src/node-shims.d.ts`, extended `redactPossibleSecret()` to cover `Bearer` tokens, added `sanitizeToolInput()`, sanitized assistant `tool_use` history text, added `Number.isInteger(maxTurns)` and `Number.isFinite(maxCostUsd)` checks, updated pricing test numbers, and added the 7th test for invalid cap arguments.
  - *Evidence:* `tsc --noEmit` exit `0`; `node --experimental-strip-types --test tests/agent-loop.test.ts` passed `7/7` (`179.7ms`); broken-cap test exited `1` (`34 !== 5`, caught by `$0.05` cap); `demo:offline` generated `trace.json` (`mode: "recorded_fixture_not_live"`, `$0.005955` illustrative cost).
  - *Second AI review:* Not run (optional).

## What I would do differently

I would make a complete plan before starting coding.

## Practice

Answered all 11 practice questions one at a time via the official `practice-questions` skill (`practice.py`) before viewing answers. (Note: the submission checklist says "ten", but `step-02-how-ai-workers-work/README.md` contains **11** practice questions.)

- **Domain 1 (Measuring and Costing an AI Worker, 1.3):** 2 of 2
- **Domain 4 (How AI Workers, Skills and MCP Work, 4.2):** 9 of 9

Practice: 11 of 11 (1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 B)
Missed: none

## Reflection

- What I learned: I learned that an AI Worker is more than an AI model; it works with tools, limits, and human oversight.
- What was hard, and how I got past it: Understanding the Agent Loop flow was the most challenging part.
- What I will learn next on my own: This is my first experience. I want to complete the whole hackathon as well as possible. I hope these skills will be useful in the future for me and others.
