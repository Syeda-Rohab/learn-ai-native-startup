Done when: My fork is connected and checked, the four founder checks are answered honestly for a $0 build, my starting step (step 1 or step 7) is recorded, and my reflection is written in my own words.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total ___ (flexible, task-based; not tracked yet)

# Step 00 notes: Are You Ready? Readiness Check

## What I did

Draft created after connecting the existing local `learn-ai-native-startup` folder to my GitHub fork (`origin`) and the official academy repo (`upstream`) using Windows CMD (because GitHub Desktop hangs on my laptop). All 220 academy files were preserved untouched, and my old `learn-mcp` project was left untouched.

## Setup and skill self-test record

- **Git connection:** Connected via Windows CMD using `git init -b main`, `origin` + `upstream`, `git fetch --depth 1 --filter=blob:none origin main` (earlier full and shallow fetches hit a ~14.5 MB SSL drop), offline `git reset --mixed origin/main`, and branch tracking to `origin/main` at `430c00c`. Working tree clean (220 files preserved).
- **Git identity:** Updated locally for commits; placeholder identity is no longer in use.
- **Agent permission lock:** No `.claude/settings.local.json`, `.codex/rules/default.rules`, or `opencode.jsonc` deny-rule file has been created yet; commits, tags, pushes, and deploys are forbidden by rules.
- **Skill self-tests — Linux (GitHub Actions, unmodified official scripts):**
  - **Run #1:** https://github.com/Syeda-Rohab/learn-ai-native-startup/actions/runs/50668665139
  - **Runner:** `ubuntu-latest` (workflow `.github/workflows/skill-selftests.yml`, `workflow_dispatch`, Python 3.13, Node.js 24)
  - `work-checker` self-test: **passed**
  - `practice-questions` self-test: **passed**
- **Skill self-tests — native Windows (known platform-specific failures — did NOT pass on Windows):**
  - Run read-only in temp folders on Windows, Python 3.13.2:
  - `work-checker` (`check.py selftest`): **47 of 51 passed (4 FAILED)** — script warns not to trust the code half until fixed.
  - `practice-questions` (`practice.py selftest`): **FAILED (crash)** — `FileNotFoundError` at line 375 (`step-54-timed-practice/work/mock-c/my-answers.md`).
  - **Root causes identified (academy-owned scripts NOT modified):**
    1. `work-checker` `checks venture/CLAUDE.md when the checklist names it` — `find_file()` (`check.py:368`) returns `os.path.normpath(...)` with Windows backslashes (`venture\CLAUDE.md`), while line 596 compares against POSIX `venture/CLAUDE.md` and line 692 asserts ``| `venture/CLAUDE.md` | yes |``.
    2. `work-checker` `a key in a git-ignored, untracked .dev.vars is not an exception` — `find_secrets()` returns backslash path `venture\product\.dev.vars`, while the test at line 694 asserts POSIX `` `venture/product/.dev.vars` holds a key, git-ignored ``. (Git-ignore detection itself works.)
    3. `work-checker` `finds a file the checklist names inside venture/` — `find_file()` (`check.py:373`) returns `venture\docs\cost-report.md`, while line 696 asserts `venture/docs/cost-report.md`.
    4. `work-checker` `--run reports a passing typecheck` — `run_findings()` (`check.py:469`) passes bare `"npm"` to `subprocess.run(..., shell=False)`. Verified on this laptop: `shutil.which("npm")` returns `C:\Program Files\nodejs\npm.CMD`, bare `subprocess.run(["npm", "--version"])` raises `FileNotFoundError [WinError 2]` (caught at line 217 as exit code `127`), and `subprocess.run([shutil.which("npm"), "--version"])` succeeds (`0`, `8.19.4`). *Note: `--run catches failing tests` passed only as a false positive because exit code `127 != 0`.*
    5. `practice-questions` crash (`practice.py:375`) — `answers_file()` (`practice.py:127-132`) checks `"/work/" in source + "/"` and `source.split("/")`. On Windows, `resolve("mock c")` returns `.\step-54-timed-practice\work\mock-c` (backslashes), so the check evaluates `False` and `answers_file()` outputs `.\step-54-timed-practice\work\work\mock-c\my-answers.md` (verified directly in Python: double `work\work`). Line 375 then tries to delete the single-`work` path and crashes with `FileNotFoundError`.
  - **Blocker status:** Fixing these requires editing academy-owned scripts (`skills/`, `.agents/skills/`, `.claude/skills/`), which students must not modify (`AGENTS.md`). Documented here honestly instead of patching them or weakening tests. An upstream fix is straightforward: normalize display/comparison paths with `.replace(os.sep, "/")` in both scripts, and pass `shutil.which("npm")` in `check.py:469`. Until fixed upstream, run manual checks alongside `work-checker` on Windows.

## The four founder checks

### A. Time for real people

- **Weekly time:** Flexible, task-based; no fixed hours.
- **Hours in customers' working day (steps 11, 12, 14, and 26):** Not confirmed yet; will arrange when needed.

### B. Accounts and money

- **Monthly budget:** Strictly $0 (no paid APIs, subscriptions, trials, or billing).
- **Accounts and spending limits:** To use free plans only (GitHub Free, Cloudflare free tier, Neon Free, free AI APIs/coding agent, Stripe test mode). Spending limits/notifications are checked before anything can spend (steps 2 and 5).
- **Zero-cost service allowances check (`docs/quratulain-zero-cost-ai-workflow.md`):**

| Service | Date checked | Still free / what changed? | Fallback |
| --- | --- | --- | --- |
| Coding agent (Codex free plan / OpenCode free model) | 2026-12-20 | Codex is included on ChatGPT Free with lightweight usage limits (Codex Cloud is paid tiers); OpenCode free option remains available | Switch between free routes |
| Cloudflare AI Gateway | 2026-12-20 | Core features free (analytics, caching, rate limiting, basic DLP, BYO key with no markup). *Watch out:* avoid Unified Billing (5% fee); gateways created on/after 24 Sep 2026 share 100,000 free Workers Logs; Guardrails use Workers AI | Call free API directly (git-ignored key) |
| Cloudflare Workers & services | 2026-12-20 | Free plan still includes **100,000 requests/day** (reset 00:00 UTC) | Test locally; delete unused test resources |
| Neon Postgres | 2026-12-20 | **Updated vs guide:** Free plan now lists **1 GB Postgres storage per project** (20 GB cap across projects) + **5 GB Object Storage** (guide cited 0.5 GB) | Small sample data; delete unused branches |
| GitHub Actions | 2026-12-20 | **Free** on public repositories for standard GitHub-hosted runners (avoid larger runners) | Run checks locally before commit |
| Stripe (test mode) | 2026-12-20 | Sandboxes / test mode (`sk_test_`, test cards) remain **completely free**, no real money | Always test mode while building |

*Checked 2026-12-20 against official pricing/documentation pages via web search.*

### C. Your venture

- **Ledger Desk:** Ledger Desk is a simple digital record-management product built for small businesses. It helps them track sales, payments, and outstanding balances.

### D. Your partner or committed expert

- **My role:** Founder and Product Owner.
- **Technical assistance:** AI tools.
- **Partner / domain expert status:** AI expert for now, still looking (no personal details recorded; any high-stakes domain rules must still be verified against primary sources and signed by a qualified professional before customers rely on them).
- **Working solo or founding pair:** Solo Founder, using AI assistance.

## The seven toolkit tests

Status: **Skipped all 7** — starting at **Step 1** (The Founder's Toolkit).

### 1. Direct Claude Code (or Codex) from a spec and failure tests

- **Result:** Skipped (taught in Step 3).

### 2. Read a short TypeScript file

- **Result:** Skipped (taught in Step 3).

### 3. Branch, commit and push in GitHub Desktop

- **Result:** Skipped (taught in Step 1). *(Note: GitHub Desktop hangs on this laptop, so Windows CMD is used instead.)*

### 4. Deploy a Worker that reads a Neon table

- **Result:** Skipped (taught in Step 5; $0 free plans only, no billing/trials).

### 5. Explain an agent loop, a tool and an MCP server

- **Result:** Skipped (taught in Step 2).

### 6. Write an Agent Skill that Claude picks at the right time

- **Result:** Skipped (taught in Step 4).

### 7. Build a golden set and price a model call

- **Result:** Skipped (taught in Step 6; free-tier API or recorded answers only, no paid API).

## Starting step

- **Start at:** **Step 1** (The Founder's Toolkit). All 7 optional toolkit tests were skipped.

## Done by hand or skipped

- **GitHub Desktop:** Replaced with Windows CMD because GitHub Desktop hangs on this laptop.
- **Skill self-tests on Windows:** Native Windows self-tests have known platform-specific failures (logged above without editing academy-owned files). Both unmodified official scripts were run and passed on Linux (`ubuntu-latest`) via GitHub Actions Run #1.

## Reflection

- **What I learned:** I learned how to connect a GitHub repository with a coding agent.
- **What was hard, and how I got past it:** Windows testing errors were difficult; I investigated their root causes.
- **What I will learn next on my own:** I will learn to build my Ledger Desk venture with AI tools.
