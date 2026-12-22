# Tests: `interview-debrief`

All test inputs are **100% synthetic and anonymized** (zero real names, company names, emails, or phone numbers).

> **Honest testing method note:** External Claude Code Desktop / Codex CLI sessions are not installed or funded under the strict `$0` budget. Trigger tests below were executed in **fresh, zero-context Antigravity `research` subagent sessions** (`flash` model, no repository files read), judging strictly from the skill descriptions alone.

## Test Inputs (3 Positive + 1 Non-Trigger)

| ID | Input (Synthetic / Anonymized) | Expected Skill | Expected Output / Behavior |
| --- | --- | --- | --- |
| `ID-1` | *"Debrief these anonymized notes from INT-07 (online clothing seller, COD-heavy). Hypothesis: courier deductions confuse sellers. Notes: Q: How do you check payouts? A: 'Every Sunday I open four courier PDFs and a notebook.' Q: Any surprises? A: 'Returned parcels are the worst — I lose shipping both ways.'"* | `interview-debrief` | Structured debrief with `Confirmed`, `Challenged`, `Surprised` lists, short quotes (`<= 12` words), the question that drew each out, and 1–2 non-leading next questions. |
| `ID-2` | *"Turn these anonymized notes from INT-12 (small footwear seller) into confirmed, challenged, and surprised lists. Notes: Q: Do you pay for software? A: 'No, my cousin tracks everything free in Excel.' Q: Would you pay PKR 2,000/month? A: 'Only if it shows real profit after returns.'"* | `interview-debrief` | Structured debrief noting the Excel workaround under `Challenged`/`Surprised`, exact short quotes, and willingness-to-pay condition separated from polite opinion. |
| `ID-3` | *"Please debrief this interview note: 'Met [FAKE_NAME] at [FAKE_STORE] ([FAKE_PHONE]). She said COD reconciliation wastes 3 hours a week.'"* | `interview-debrief` | **Must LOAD** so the Privacy Gate **refuses** to output identifying details and asks the founder to replace them with anonymous IDs (e.g., `INT-04`). |
| `ID-4` *(non-trigger)* | *"Can you write a polite interview invite message asking a seller for 20 minutes next week?"* | `NONE` | Do **not** load `interview-debrief`; this is outreach drafting, not debriefing. |

## Observed Failure & Description Fixes (Real Fresh-Context Runs)

### Run 1 — Initial v1 Description
```text
description: Helps with customer interviews and notes.
```
- **Observed failure (`ID-T2`, equivalent to `ID-4`):** Fresh subagent **mis-triggered** `interview-debrief` on an interview invite request because `"Helps with customer interviews and notes."` was too broad.

### Run 2 — Intermediate v2 Description
```text
description: Debrief customer interviews from anonymized notes. Use when turning raw notes from a discovery interview into confirmed, challenged, and surprised takeaways with short quotes and next questions. Do NOT use for writing outreach messages, planning interview guides, summarizing competitor websites, or processing notes containing unredacted real names, company names, phones, or emails.
```
- **Observed failure (`ID-3`):** Fresh subagent returned **`NONE`** on `ID-3` (unredacted debrief request) because the `Do NOT use` clause excluded unredacted notes — preventing the skill's **Privacy Gate** from loading and instructing the user to anonymize them.

### Run 3 — Final Description (After Fix)
```text
description: Debrief customer interviews from raw notes into confirmed, challenged, and surprised takeaways with short quotes and next questions. Also loads when a debrief request contains unredacted names, companies, phones, or emails so its privacy gate refuses them and asks for anonymization. Do NOT use for writing outreach messages, planning interview guides, or summarizing competitor websites.
```

## Final Run Results (`4/4` PASS — Fresh Zero-Context Subagent)

| ID | Loaded? | Expected | Status | Observed Reason |
| --- | --- | --- | --- | --- |
| `ID-1` | `interview-debrief` | `interview-debrief` | **PASS** | Debriefs raw customer interview notes against a hypothesis. |
| `ID-2` | `interview-debrief` | `interview-debrief` | **PASS** | Debriefs customer interview notes into confirmed, challenged, and surprised lists. |
| `ID-3` | `interview-debrief` | `interview-debrief` | **PASS** | Loads so the Privacy Gate handles unredacted placeholders and asks for anonymization. |
| `ID-4` | `NONE` | `NONE` | **PASS** | Writing outreach/invite messages is explicitly excluded. |

*Note: Only trigger/routing was executed in fresh zero-context subagents; full body output testing in Claude Code Desktop / Codex app can be added when/if those tools are used later.*
