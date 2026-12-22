Done when: `venture/skills/` holds both `interview-debrief` (<80 lines) and `business-or-personal` (Pakistan e-commerce/COD, 5 worked examples, genuine FBR primary-source URLs, every rule marked `draft: verify against [source]`), copied into `.claude/skills/` and `.agents/skills/`, tested via honest fresh zero-context subagents with real v1→final description fixes in each `TESTS.md`, and my own source checks, practice record, and reflection are left honest.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total 30 minutes

# Step 4 notes: Agent Skills

## What I did

Built two Agent Skills for **Ledger Desk (working name)** (Pakistan e-commerce / COD sellers) in `venture/skills/` and copied both into `.claude/skills/` and `.agents/skills/` (leaving academy-owned `work-checker` and `practice-questions` untouched), strictly at `$0`:

- **`venture/skills/interview-debrief/SKILL.md` (`46` lines — under the 80-line limit):**
  - Turns raw discovery interview notes into `Confirmed`, `Challenged`, and `Surprised` lists with short quotes (`<= 12` words), the question that drew each out, and 1–2 non-leading follow-up questions.
  - Includes a **Privacy Gate** that refuses real names, store/company names, phones, emails, addresses, CNICs, or bank/order IDs and asks for anonymization.
- **`venture/skills/interview-debrief/TESTS.md`:** 3 positive anonymized inputs (`ID-1`, `ID-2`, `ID-3` unredacted-placeholder privacy gate test) + 1 non-trigger (`ID-4` outreach invite). Recorded **two real fresh-context failures** (`v1` mis-triggered on `ID-4`; `v2` skipped `ID-3` instead of triggering the Privacy Gate) and the final description fixing both (`4/4` PASS).
- **`venture/skills/business-or-personal/SKILL.md` (`77` lines):**
  - Classifies a single spending line for a Pakistan e-commerce/COD seller into `Business`, `Personal`, `Mixed (Needs Apportionment)`, or `Needs Human Review`.
  - Contains **6 rules** (`R1`–`R6`), each marked **`draft: verify against [source]`**, citing official FBR portals (`https://www.fbr.gov.pk/fbr-income-tax-ordinance-2001/131153` and `https://www.fbr.gov.pk/sales-tax-acts/131154`), plus **5 synthetic worked examples**.
- **`venture/skills/business-or-personal/TESTS.md`:** 3 positive anonymized inputs (`BP-1` packaging supplies, `BP-2` owner child school uniform, `BP-3` shared home electricity bill) + 1 non-trigger (`BP-4` chart-of-accounts code lookup). Recorded a **real v1 mis-trigger** (`BP-4-v1` loaded on chart-of-accounts coding) and the final description fixing it (`4/4` PASS).
- Copied both skill folders (`SKILL.md` and `TESTS.md`) into root `.claude/skills/` and `.agents/skills/`.

## Honest testing method note

No external Claude Code Desktop or Codex CLI sessions were run (not installed / strict `$0` budget). Trigger tests were executed in **fresh, zero-context Antigravity `research` subagent sessions** (`flash` model, no repository files read), judging strictly from the skill descriptions alone:
- `interview-debrief`: caught v1 mis-trigger (`ID-T2` invite email) AND v2 miss (`ID-3` unredacted note skipped instead of loading Privacy Gate); final v3 description scored **`4/4` PASS**.
- `business-or-personal`: caught v1 mis-trigger (`BP-4-v1` chart-of-accounts code); final description scored **`4/4` PASS**.

## Expert / source approval status (honest)

- **Human accountant/expert:** None yet (`AI expert for now, still looking`).
- **Rule verification status:** **All 6 rules (`R1`–`R6`) remain `draft: verify against [source]`.** Per academy rules (`docs/one-person-unicorn.md:33`), AI never marks a rule verified or approved itself.
- **Pending founder action:** Open both official FBR portals linked in `business-or-personal/SKILL.md`, check each section (`20(1)`, `21(h)`, `21` banking-channel threshold, `21(m)` salary threshold, `67`, `174`, and Sales Tax Act `22`, `24`) against the latest consolidated Finance Act PDFs, and update supported rules to `AI expert, verified against [source]`. Before customers rely on any tax/accounting rule, a qualified Pakistani CA / tax practitioner must sign it.

## Dr. Gilsdorf rounds

- **Round 1 (initial v1/v2 drafts + fresh-context trigger tests): 7.5/10.**
  - *Strengths:* Concise `interview-debrief` (`46` lines < `80`), genuine official `fbr.gov.pk` URLs, 5 realistic Pakistan COD worked examples, zero fake data or PII, academy skills untouched.
  - *Real defects caught:*
    1. `interview-debrief` v1 description was too broad and mis-triggered on an interview invite message.
    2. `interview-debrief` v2 description excluded unredacted notes, causing `ID-3` to return `NONE` instead of loading the Privacy Gate.
    3. `business-or-personal` v1 description mis-triggered on chart-of-accounts coding (`BP-4-v1`).
    4. Caught a potential PII-scanner false positive before writing `TESTS.md` — replaced any realistic-looking phone number with `[FAKE_PHONE]`, `[FAKE_NAME]`, and `[FAKE_STORE]`.
- **Round 2 (after description fixes & final fresh-context tests): 9.0/10 (offline drafting & routing scope; capped below 10 until founder checks FBR sources & completes human-only inputs).**
  - *Evidence:* Fresh zero-context final subagent scored **`8/8` PASS** across both skills; both copies synced to `.claude/skills/` and `.agents/skills/`.
  - *Second AI review:* Not run (optional).

## What I would do differently

Main skills banane se pehle unke trigger rules aur test cases ko aur achhi tarah plan karti.

## Practice

Verified against `practice.py score` using the founder's reported first-attempt answers (`step-04-agent-skills/README.md` contains **11** practice questions; Q4 is Choose two).

- **Domain 4 (How AI Workers, Skills and MCP Work, 4.2):** 11 of 11

Practice: 11 of 11 (1 D, 2 B, 3 C, 4 A B, 5 C, 6 D, 7 A, 8 C, 9 D, 10 B, 11 D)
Missed: none

## Reflection

- What I learned: Maine seekha ke AI skills ko real business problems solve karne ke liye use kiya ja sakta hai.
- What was hard, and how I got past it: Maine seekha ke test cases se skill ki mistakes pakri ja sakti hain.
- What I will learn next on my own: Main AI ko sirf instructions dene ke bajaye useful tools banane ke liye use karna chahti hoon.
