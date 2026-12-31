# Cost Model Spec — Ledger Desk Monthly Close (Step 13)

*Written **before** `model.ts` (per Step 13 Build instruction 3). Strict `$0`, zero external dependencies.*

## Unit of Work ("One Job")
**One closed calendar month for one small Pakistani online clothing COD brand (50–500 orders/month, `baseline = 200` orders/month).**

## Parts of One Job
1. **Transaction categorization** (`ai_model`): one AI call per bank/expense/adjustment line requiring categorization (`baseline = 40` lines/month, `measured` avg tokens per line from Step 6 `cf-tuning-results-v2.json` `gpt-oss-120b`: `3,044 / 15 = 202.93 in`, `3,059 / 15 = 203.93 out`; selectable rate card: `CF Workers AI gpt-oss-120b` modeled paid rate, `Anthropic Sonnet 5.5/5.6 ref`, `Anthropic Haiku 5.5 ref`).
2. **COD order ↔ courier settlement matching** (`plain_code`): deterministic integer-paisa matcher (`0` AI tokens; zero hallucination).
3. **Exception / flagged-item explanation** (`ai_model`): drafting plain-language owner clarification notes for unclear lines (`baseline = 8` flagged items/month, `guessed` `450 in / 180 out` tokens).
4. **Monthly report narrative draft** (`ai_model`): drafting the readable monthly profit & exceptions summary (`baseline = 1` report/month, **`guessed`** `1,200 in / 157 out` tokens — derived from Step 2 `trace.json` which has `"mode": "recorded_fixture_not_live"`, NOT a live model measurement).
5. **Runtime & storage per job** (`runtime`): Cloudflare Workers / Neon serverless share per closed month (**`guessed`: `$0.02/job`** on paid tier; `$0.00` while under free-tier caps).
6. **Human review & QA sign-off** (`human_review`): minutes a qualified reviewer / founder spends checking flagged lines (`GC-16`–`GC-20`-style items) and signing off the monthly close (**`guessed`: `45 min/month` at `$5.00/hr` (`≈ PKR 1,380/hr` junior bookkeeper)** *vs.* **`$15.00/hr` (`≈ PKR 4,140/hr` experienced CA reviewer)** — **MUST be validated/timed after Step 12!**).

## Required Evidence Labels
Every single input in `model.ts` carries an explicit label:
- `"measured"` — directly counted/timed in this repo (with source citation).
- `"quoted"` — reported by a real interviewee (`INT-NN`) — **zero currently exist!**
- `"guessed"` — assumption requiring Step 12/14/pilot verification.

## Required Tests (Written First)
1. **Hand-worked exact sum test:** known tokens + known runtime + known review minutes = exact USD cost per job (`costPerJobUsd`) and exact PKR conversion (`PKR 276 = $1`).
2. **Negative contribution test:** a price below `costPerJobUsd` yields strictly negative `contributionUsd < 0` and negative `contributionMarginPct < 0`.
3. **Single-assumption isolation test:** changing `reviewMinutes` changes ONLY `reviewCostUsd`, `costPerJobUsd`, and `contributionUsd` — leaving `modelCostUsd` and `runtimeCostUsd` unchanged.
4. **Zero-token deterministic work test:** `matching` (`plain_code`) contributes exactly `$0` to `modelCostUsd`.
5. **Sensitivity sweep test:** half (`0.5×`) vs. base (`1×`) vs. double (`2×`) sweep confirms `review` moves contribution far more than `model` or `runtime` on the baseline human-reviewed close.
6. **Input validation test:** negative tokens, negative minutes, or non-finite prices throw an error.
