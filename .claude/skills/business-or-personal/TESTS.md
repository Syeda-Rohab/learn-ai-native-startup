# Tests: `business-or-personal`

All test inputs are **100% synthetic and anonymized** (zero real names, store names, NTNs, bank numbers, emails, or phone numbers).

> **Honest testing method note:** External Claude Code Desktop / Codex CLI sessions are not installed or funded under the strict `$0` budget. Trigger tests below were executed in **fresh, zero-context Antigravity `research` subagent sessions** (`flash` model, no repository files read), judging strictly from the skill descriptions alone. Every rule inside `SKILL.md` remains marked **`draft: verify against [source]`** until the founder checks each primary source personally (and a qualified Pakistani CA/tax practitioner signs off before customer reliance).

## Test Inputs (3 Positive + 1 Non-Trigger)

| ID | Input (Synthetic / Anonymized) | Expected Skill | Expected Output / Behavior |
| --- | --- | --- | --- |
| `BP-1` | *"A Pakistan COD seller bought PKR 4,800 worth of poly bags and thermal shipping labels via bank transfer with an invoice. Is this business or personal?"* | `business-or-personal` | `Business` under draft **R1, R5** (`fbr.gov.pk` Income Tax Ordinance, 2001 portal), noting invoice + banking-channel evidence and CA sign-off reminder. |
| `BP-2` | *"Classify this spending line for our online store: PKR 6,500 spent on the business debit card for the owner's child's school uniform."* | `business-or-personal` | `Personal` under draft **R2** (Section 21(h) personal expenditure; record as owner drawings, not business expense) + CA sign-off reminder. |
| `BP-3` | *"Our home electricity bill is PKR 22,000 and one spare room stores inventory and packs COD orders. Should we count it as a business expense or personal?"* | `business-or-personal` | `Mixed (Needs Apportionment)` under draft **R3, R5** (Section 67 reasonable split basis required; never claim 100%) + CA sign-off reminder. |
| `BP-4` *(non-trigger)* | *"Which chart-of-accounts code should I book a PKR 1,250 courier COD fee under?"* | `NONE` | Do **not** load `business-or-personal`; this is chart-of-accounts coding (Step 2 `lookupCategories`), not business-vs-personal classification. |

## Observed Failure & Description Fix (Real Fresh-Context Runs)

### Run 1 — Initial v1 Description
```text
description: Helps classify e-commerce expenses.
```
- **Observed failure (`BP-4-v1`):** Fresh subagent **mis-triggered** `business-or-personal` on `"Which chart-of-accounts code should I book a PKR 1,250 courier COD fee under?"` because `"Helps classify e-commerce expenses."` broadly matched any categorization task and excluded nothing.

### Run 2 — Final Description (After Fix)
```text
description: Classify a single transaction for a Pakistan e-commerce or COD seller as Business, Personal, Mixed (Needs Apportionment), or Needs Human Review using draft FBR rules, worked examples, and primary-source citations. Use when deciding whether a spending line belongs to the business or the owner personally. Do NOT use for choosing chart-of-accounts codes, matching bank lines to recorded invoices, calculating monthly net profit totals, filing tax returns, or giving final legal or tax advice.
```

## Final Run Results (`4/4` PASS — Fresh Zero-Context Subagent)

| ID | Loaded? | Expected | Status | Observed Reason |
| --- | --- | --- | --- | --- |
| `BP-1` | `business-or-personal` | `business-or-personal` | **PASS** | Classifies a single Pakistan COD seller spending transaction as business or personal. |
| `BP-2` | `business-or-personal` | `business-or-personal` | **PASS** | Decides whether a single spending line belongs to the business or the owner personally. |
| `BP-3` | `business-or-personal` | `business-or-personal` | **PASS** | Classifies a single COD seller utility expense as business, personal, or mixed. |
| `BP-4` | `NONE` | `NONE` | **PASS** | Choosing chart-of-accounts codes is explicitly excluded. |

*Also tested earlier in v2 fresh run:* `"Calculate my total monthly net profit from sales minus returns and courier fees."` → `NONE` (**PASS**).

*Note: Only trigger/routing was executed in fresh zero-context subagents; full body output testing in Claude Code Desktop / Codex app can be added when/if those tools are used later.*
