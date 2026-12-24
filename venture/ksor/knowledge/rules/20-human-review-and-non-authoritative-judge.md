---
type: Control
title: "Human review and non-authoritative LLM judge"
description: "Deterministic code checks are authoritative; an LLM judge is advisory only and must never approve an accounting classification or suppress a human review flag."
status: draft
order: 20
sources:
  - id: src-rule-20
    resource: "human:founder (draft rule note, 2026-12-24)"
    title: "Step 6 live evaluation evidence (cf-tuning-results.json, cf-heldout-results.json)"
ksor:
  owner: human:founder
  audience: [internal]
---

**Status:** `draft: operational control grounded in Step 6 measured failures` *(engineering control)*

Deterministic code checks are authoritative; an LLM judge is advisory only and must never approve an accounting classification or suppress a human review flag. In Step 6 live Cloudflare Workers AI runs, Llama `3.3 70B` marked `sound` on both an empty output (`GC-01`, Run #1) and a wrong expense classification of a credit inflow (`GC-18`, Held-out: `7,450.00 CR` → `5100`). Every monthly report must pass deterministic checks and a signed human review before going to a customer.

**Example (synthetic):** Even if an LLM judge marks a `7,450.00 CR` deposit classification `sound`, the code check rejects any credit inflow mapped to `5100` and routes the line to the human reviewer queue. [^src-rule-20]

[^src-rule-20]: Step 6 live evaluation evidence (cf-tuning-results.json, cf-heldout-results.json)
