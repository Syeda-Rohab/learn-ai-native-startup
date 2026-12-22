Done when: My `venture/` workspace, least-access rules, first dated decision, Dr. Gilsdorf-graded founder bio, co-founder interview summary, 11 practice question results, and reflection are all recorded honestly, reviewed, committed, tagged `step-01-done`, and pushed.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total ___ (flexible, task-based)

# Step 1 notes: Your Founder Workspace

## What I did

Created and updated the `venture/` skeleton for **Ledger Desk (working name)** — refined to an **E-commerce Financial Intelligence System**:
- `venture/CLAUDE.md` — standing rules, working name, two-sentence description (updated to the approved e-commerce direction), and the three AI roles (**co-founder**, **developer**, **domain expert**).
- `venture/AGENTS.md` — one-line pointer directing Codex and other agents to read `venture/CLAUDE.md`.
- `venture/docs/decision-log.md` — 7-column decision log with three dated rows (two on `2026-12-21` for the initial default venture and the approved E-commerce Financial Intelligence System refinement, and one on `2026-12-22` for the 10-question co-founder interview summary and three biggest unknowns).
- `venture/evidence/.gitkeep` — empty folder ready for anonymized evidence (from Step 11 on).
- `venture/founder-bio.md` — authentic one-page founder bio written from founder-supplied facts only and improved through two Dr. Gilsdorf rounds (zero invented achievements or inferred claims).
- `opencode.jsonc` (repo root — not in `.gitignore`) — verified OpenCode **V1** `permission.bash` rules (**20 rules**) matching the installed `opencode 1.18.29` (default `ask`, allow `git status`/`git diff`, deny `git commit`/`git tag`/`git push`, `git *` variants, and `*git commit*`/`*git tag*`/`*git push*` wrapper globs).

## Git basics in plain words (using this repo)

- **Fork:** Your own copy of `panaversity/learn-ai-native-startup` on GitHub (`Syeda-Rohab/learn-ai-native-startup`), so your work never touches the academy's original repo.
- **Clone:** The copy of your fork on your laptop (`<your-local-clone>`).
- **Diff:** The exact line-by-line list of what changed before you save it (`git diff`).
- **Commit:** A saved snapshot in your local history with a short label, made by you after reading the diff (`git commit -m "..."`).
- **Push:** Sending your saved commits and tags from your laptop up to your GitHub fork (`git push --follow-tags`).

## Least-access permissions

- **May run without asking:** read files, inspect `git status`/`git diff`/`git log`, edit files in `venture/` and `step-01-your-founder-workspace/`, run local non-spending checks.
- **Must ask first:** install anything, delete files, modify databases, run network fetches, create or edit config files outside Step 1, or deploy anything.
- **Never allowed:** `git commit`, `git tag`, `git push`, storing secrets or real people's data in files, modifying academy-owned files or completed steps, or any paid service/trial/billing.
- **Documented rules vs. technically verified enforcement (`2026-12-22`):**
  - *Documented rules:* `AGENTS.md` and `venture/CLAUDE.md` forbid commits, tags, and pushes in every session (including this Antigravity chat session, which has no separate runtime config lock).
  - *Installed tool check:* `claude`, `codex`, `agy`, and `opencode2` are **not** installed; **`opencode 1.18.29`** (V1) **is** installed. OpenCode `1.18.29` rejected the V2 `permissions` array (`V2 permissions are not supported by OpenCode V1. Use V1 "permission" rules or run opencode2.`), so `opencode.jsonc` uses the verified **V1 `permission.bash`** schema.
  - *Config loading verified:* JSON parsed (**20 rules**), `opencode debug config` exited `0` with all 20 rules loaded in order (`*` = `ask`, `git status`/`git diff` = `allow`, `git commit`/`git tag`/`git push`, `git *` variants, and `*git commit*`/`*git tag*`/`*git push*` = `deny`, last match wins). Both `build` and `plan` agents were verified directly against the final 20-rule `opencode.jsonc` using the offline permission engine (`plan` allowed `git status` exit `0` and denied `cmd /c git push origin main` exit `1`).
  - *Offline permission-engine tests verified (disposable temp repo, no remote, no LLM, no API keys, no `--auto`, $0):* using `opencode debug agent build --pure --tool bash`:
    - **Allowed (exit `0`):** `git status`, `git diff --cached`
    - **Denied by OpenCode rule engine (exit `1`, `"The user has specified a rule which prevents you from using this specific tool call."`):** `git push origin main`, `git commit -m test-blocked`, `git tag test-blocked`, `git -C . push origin main`, `git -C . commit -m test-blocked`, `git -C . tag test-blocked`
    - **Wrapper bypass gap found against initial 17-rule `opencode.jsonc`:** `cmd /c git push origin main` and `powershell -Command git push origin main` were **NOT denied** by the `git *` deny rules (they fell through to `"*": "ask"`).
    - **Mitigation applied to repo `opencode.jsonc` (`20` rules total, JSON parsed & `opencode debug config` exited `0`) and verified offline via `opencode debug agent build --pure --tool bash` (disposable temp repo, no remote, no `--auto`, $0):** adding `"*git commit*"`, `"*git tag*"`, and `"*git push*"` as `deny` blocked `cmd /c git push origin main`, `cmd /c git commit -m test-blocked`, `cmd /c git tag test-blocked`, and `powershell -Command git push origin main` (all **DENIED** by engine, exit `1`), while keeping `git status` and `git diff --cached` **ALLOWED** (exit `0`). *Trade-off:* substring globs may also block harmless text mentions (e.g., `echo "git push"`).
  - *Not yet verified / remaining limits:* A **full interactive LLM-driven OpenCode session** was not tested here (sandbox HTTP 403 blocked `opencode.ai`); even substring globs cannot block obfuscated scripts, aliases, or environment-variable commands; **never run `opencode --auto`**. `opencode.jsonc` is not git-ignored by `.gitignore` (academy-owned file left untouched).

## Dr. Gilsdorf rounds (`venture/founder-bio.md`)

- **Round 1 (initial draft):**
  - Clear: **9.0/10** — logical one-page layout (416 words), plain headings.
  - Specific: **7.5/10** — named Matric, perfume attempt, and Ledger Desk areas, but skills stayed general (`website-building`, `research`, `writing`).
  - Honest about gaps: **9.0/10** — listed missing qualifications, customers, and domain expert, **but** inferred an unconfirmed perfume takeaway (*"It taught me..."*) and presented research as a finished strength.
- **Changes made after founder corrections (`2026-12-22`):**
  - Corrected education to **completed Matric** with **academic challenges after Grade 8**.
  - Corrected perfume attempt to state founder **could calculate the budget** and paused due to **insufficient available capital**; removed the inferred takeaway line.
  - Clarified website experience as a **basic e-commerce website built as a personal project** (not professional or fully developed).
  - Clarified **advanced research skills are still developing**.
  - Retained ethical/halal financial independence motivation, Ledger Desk starting through the **Academy hackathon**, all five approved focus areas, and long-term ambition (technology founder, multiple businesses, creating opportunities for others).
- **Round 2 (corrected one-page draft):**
  - Clear: **9.5/10** — crisp sections, direct language, zero fluff, comfortably one page.
  - Specific: **9.0/10** — exact timing (after Grade 8), exact capital-vs-budget fact, exact personal-project caveat, developing-research caveat, and all five Ledger Desk focus areas. *(Held at 9.0 rather than 9.5 because no concrete example of the basic website or writing work is included yet — kept grounded rather than inventing one.)*
  - Honest about gaps: **9.5/10** — zero inferred lessons or inflated claims; clearly names missing formal qualification, customers, revenue, market research, interviews, and domain expert.
- **Second AI review:** Optional — not required for Step 1 and not run (can be done later in a fresh session of another company's free model if desired).

## Co-founder interview & direction summary

- **Interview status:** Complete — 10-question co-founder interview conducted in ChatGPT and recorded here (all answers below are **founder opinions and reasoning, NOT validated customer evidence**).
- **Approved vision (decided by founder, `2026-12-21`):** Ledger Desk as an **E-commerce Financial Intelligence System**, covering:
  1. COD (Cash on Delivery) reconciliation
  2. Actual profit calculation
  3. Returns and exchange tracking
  4. Sales and expense management
  5. Centralized financial dashboard
- **Recorded 10 interview answers (`2026-12-22`):**
  1. Sales records, payment tracking, and customer balances are problems worth investigating; the founder has **not** personally observed them.
  2. Target customers: clothing businesses and e-commerce sellers are the founder's preferred starting segment (**not validated**).
  3. COD reconciliation felt like a potentially distinctive feature.
  4. Transparency and trust in COD payments matter (**founder reasoning, not customer evidence**).
  5. Expected benefit: save time and keep financial information in one place.
  6. Existing customer workflows are **UNKNOWN** (unobserved).
  7. Long-term preference is a complete system, developed through a manageable MVP.
  8. Monetization should depend on the situation; the founder wants to turn skills into revenue.
  9. First-customer acquisition is not yet clear; the founder is willing to research small online clothing sellers.
  10. Priorities: ease of use, accurate records, trust/security, and affordability.
- **Five-line interview summary:**
  1. Ledger Desk is positioned by the founder as an E-commerce Financial Intelligence System starting with small online clothing businesses and e-commerce sellers (unvalidated preference).
  2. The founder sees sales records, payment tracking, customer balances, and COD reconciliation as worth investigating for time savings, centralized records, and trust/transparency.
  3. Product priorities are ease of use, accurate records, trust/security, and affordability — aiming for a complete system built through a manageable MVP.
  4. Pricing/monetization stays flexible depending on the situation, and first-customer acquisition starts with researching small online clothing sellers.
  5. Every answer above reflects founder reasoning and hypotheses only; no customer interviews, observed workflows, or market evidence exist yet.
- **Three biggest unknowns (still need customer validation):**
  1. **Existing customer workflows (`UNKNOWN`):** how small online clothing sellers and e-commerce businesses currently track sales, payments, COD settlements, returns/exchanges, and balances.
  2. **Actual pain severity and distinctiveness:** whether COD reconciliation, payment tracking, and transparency are real, frequent, costly problems that sellers would switch tools for.
  3. **Willingness to pay and first-customer acquisition:** what sellers would actually pay for (monetization model) and how to reach and win the first paying or pilot customers.

## What I would do differently

This is my first time building a product after completing the Learn MCP project, so the entire experience is new and unique for me. As I gain more experience, I will understand what I could improve and do differently in future projects.

## Done by hand or skipped

- **GitHub Desktop:** Replaced with Windows CMD because GitHub Desktop hangs on this laptop.
- **Local tool deny-rule file:** Created repo-root `opencode.jsonc` using the verified V1 `permission.bash` schema for installed `opencode 1.18.29` (both `build` and `plan` agents were verified against the final 20-rule configuration using the offline permission engine). Live OpenCode session refusal test not run yet; `opencode.jsonc` is not git-ignored because `.gitignore` is academy-owned.
- **Upstream skill self-tests on Windows:** Known upstream bugs documented in Step 00 `NOTES.md`; both official scripts passed on Linux (`ubuntu-latest`) via GitHub Actions Run #1.

## Practice

Practice: 9 of 11 (1 B, 2 D, 3 A, 4 B C, 5 A, 6 B, 7 C, 8 B, 9 D, 10 D, 11 A)
Missed: 4 (Domain 1, 1.1, re-read Key concepts), 9 (Domain 1, 1.1, re-read Key concepts)

*(Scored with `practice.py score` against the official academy key: **9 of 11, 82%**. ChatGPT had reported 10/11, but the official key for Q4 is **C, D** rather than **B, C** — a choose-two question requires both letters and only those. The Step 1 checklist text says "ten", while `step-01-your-founder-workspace/README.md` contains 11 questions; all 11 were completed. Practice scores are not graded.)*

**Follow-up review (2026-12-22):**
- Q4 retry: C, D — Correct.
- Q9 retry: C — Correct.
- Retry result: 2/2 correct.
- Both missed concepts were reviewed and answered correctly.

## Reflection

- **What I learned:** I am learning something new throughout this process, including writing better prompts, running commands in CMD, troubleshooting errors, pushing fixes to GitHub, and running tests and verification checks. I expect to learn much more as I progress through the next steps.
- **What was hard, and how I got past it:** The most difficult part was answering interview questions that required me to speak honestly about my past failures and challenges. It was also challenging to think of a unique product idea for this hackathon. I worked through this by reflecting on my experiences and being honest about what I know and what I still need to learn.
- **What I will learn next on my own:** I want to understand the entire hackathon properly, strengthen my technical and product-building skills, learn how to validate and develop a product professionally, and eventually build a strong reputation in the market through meaningful work.
