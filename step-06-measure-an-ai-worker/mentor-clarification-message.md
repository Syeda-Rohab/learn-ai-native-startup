# Mentor Clarification Message — Step 6 (`$0` Budget & Milestone 1)

> **STATUS: DRAFT ONLY — NOT SENT.**
> No mentor reply has been received or invented. Copy and send only if you want guidance from your Panaversity academy mentor or instructor. Keep personal contact details out of Git.

---

**Subject:** Question on Step 6 / Milestone 1 submission under a strict `$0` no-card budget

Assalam-o-Alaikum,

I am working through **Step 6: Measure an AI Worker** (Milestone 1) for **Ledger Desk (working name)** on a strict **$0 student budget** (no paid API keys, no credit card, no trials).

### What is completed and verified offline
- **20 synthetic Pakistan e-commerce/COD cases** (`venture/toolkit/tiny-worker/golden/cases.jsonl`: 15 common, 3 awkward, 2 costly; **strict 15-tuning / 5-held-out split**).
- **Exact category-code check scored separately from the LLM judge** (`promptfooconfig.yaml`, `promptfooconfig.heldout.yaml`, `.cjs` split loaders, and label-anchored `checkCategoryCodeExact` in `eval-runner.ts`).
- **Real Promptfoo JSON reporter** (`summarizePromptfooResults` in `eval-runner.ts`) that separates **provider errors**, **parsing errors**, and **accounting errors**, reports token usage and cost per job, and enforces zero held-out leakage.
- **Dated reference cost math** (`prices.ts`, read `2026-12-23`) applied to Step 2's saved `trace.json` (`1,200` in / `157` out: Sonnet `$0.003970`/job vs. Haiku `$0.0001985`/job, `20.0×` ratio).
- **Automated offline verification:** `7/7` Step 6 tests pass, `7/7` frozen Step 2 tests pass, strict `tsc --noEmit` exits `0`, official `work-checker` passes all automated checks (exceptions: Defence 1 video link + 2 pre-existing Step 2/3 lockfile notes).
- **Honesty & learning records:** Official practice score `7/10` (`Missed: 3, 5, 8`), independent second AI review completed, personal hours (`2`) and reflection saved in `NOTES.md`, volunteer Pakistani CA/lecturer review packet prepared (`accounting-expert-review.md` & `accounting-expert-review-request.md`), provisional model choice & 6 pre-charging gates documented (`model-choice-and-quality-bar.md`).

### Exact `$0` blockers I hit
1. **Anthropic API:** Claude.ai Free has no API key; Anthropic Console has no permanent free tier without billing/trial checks.
2. **Google AI Studio Free Tier (checked live):** Only **Gemini Helium** is available (`5 RPM / 250K TPM / 20 RPD`), which is not two models and too small for 2 models × 20 cases + judge.
3. **GroqCloud Free Tier:** Accessible in Pakistan with no card and multiple families, but my account limits check stopped at login — I have not created a key or made calls yet.
4. **Local models:** My laptop (`i3-1115G4`, `7.28 GB` free RAM) has zero pre-installed local LLM runtimes or model weights.
5. **Frozen Step 2 CoA:** `src/tools.ts` defines `5999` as *Uncategorized Expense* (`type: "expense"`), so `GC-18` (credit inflow), `GC-19` (owner draw risk), and `GC-20` (personal §21(h) school fee) are flagged honestly as demo-placeholder CoA limitations pending real CA feedback.

### Questions for guidance
1. For a **strict `$0` student**, is it acceptable to submit Milestone 1 with **live 2-model + judge scores honestly marked `DEFERRED ($0)`** (alongside verified offline scaffolding, unit-tested JSON reporter, `trace.json` cost math, and Defence 1 video), or is a live run strictly required to pass Milestone 1?
2. If a live run is required, does an **alternative free-tier provider** (such as two distinct models + a 3rd-family judge on Groq Free Tier, using published paid-tier rate cards for modeled cost per job) satisfy Step 6 instead of Anthropic Sonnet vs. Haiku?
3. For `GC-01`–`GC-20`, is sending our unpaid volunteer review request (`accounting-expert-review-request.md`) and documenting the `GC-18`–`GC-20` CoA limitations honestly sufficient while waiting for a qualified Pakistani CA/lecturer reply?

Thank you for your time and guidance.

Warm regards,
*[Your Name — Ledger Desk, Panaversity AI-Native Founders Academy]*
