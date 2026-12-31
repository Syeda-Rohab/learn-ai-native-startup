# Interview Guide — Ledger Desk (Step 11)

*Status: **AUDITED PLAN v2.1 — ZERO INTERVIEWS CONDUCTED YET** (`2027-01-01`: 8 founder-approved post-rehearsal wording tweaks applied; Part 1 v1 hand-draft & Part 2 audit table preserved intact). Strictly **no pitch** during discovery interviews. Do not mention "Ledger Desk", "AI worker", "KSoR", or software pricing until the interview ends (and only if the person asks what you are researching).*

---

## Part 1 — Hand-Draft v1 *(Raw Questions Before Audit)*

*Written first to test `RA-1` (pain/hours & workarounds), `RA-2` (redacted CSV data-sharing trust), and `RA-3` (spend/loss floor covering human review).*

1. Do you struggle to track your COD orders, returns, and monthly profit?
2. How much time does reconciliation usually take you?
3. Would you find it helpful if a tool matched your courier sheets to your bank account automatically?
4. Do you trust online tools with your business data and CSV exports?
5. Would you pay PKR 5,000 a month for a human-reviewed monthly profit report?
6. How do you think small clothing brands generally handle accounting in Pakistan?
7. What features would you want in an accounting app for Instagram sellers?
8. Have you ever lost money because a courier didn't pay you properly?
9. Do you currently use any software, spreadsheets, or bookkeepers?
10. If you could wave a magic wand, what would you change about your month-end accounting?

---

## Part 2 — Bias Audit Table *(Co-Founder Audit of v1)*

| v1 # | Flaw Type(s) | Why It Produces Bad Evidence | Suggested Past-Tense Rewrite | Decision |
| --- | --- | --- | --- | --- |
| **1** | **Leading + Too broad** | "Do you struggle..." nudges a polite "yes" and invites general complaints instead of a recent event. | *"Walk me through the last time a courier settlement landed in your bank account. How did you check it from start to finish?"* | **Accept rewrite** |
| **2** | **Too broad / Opinion** | "Usually" invites rough guesses instead of actual recent time spent. | *"Think back to the last full calendar month. Roughly how many hours did you spend checking courier payouts, returns, or profit — and which step took longest?"* | **Accept rewrite** |
| **3** | **Future + Pitch + Socially desirable** | Pitches the product and asks a hypothetical "would you find it helpful" — everyone says yes politely. | **Drop pitch completely.** Replace with current workaround check: *"When you check those sheets today, which part do you handle by hand, and have you ever tried changing that process?"* | **Accept rewrite** |
| **4** | **Future / Hypothetical + Socially desirable** | People claim they "value privacy" or "trust tools" in the abstract without matching their real past actions. | *"The last time you asked someone — a friend, VA, cousin, or accountant — to help check your orders or accounts, what files did you actually send them, and was there anything you refused to share?"* | **Accept rewrite** |
| **5** | **Future + Pitch + Price anchoring** | Asking "would you pay PKR 5,000" yields polite fiction, never buying behaviour. | *"In the last six months, have you paid anyone — a munshi, freelancer, accountant, or app — to track orders, courier payouts, or profit? How much did you pay, and what made you stop or keep paying?"* | **Accept rewrite** |
| **6** | **Too broad / Asking for others' opinions** | Guests invent theories about "small brands in general" instead of sharing their own behaviour. | **Drop.** Replace with personal last-60-day count: *"In the last 60 days, how many times did you sit down to work out your actual profit after returns, courier fees, packaging, ads, and garment cost?"* | **Accept rewrite** |
| **7** | **Future + Feature wishlist + Pitch** | Feature wishlists mislead founders into building things nobody pays for. | **Drop.** Replace with past tool-switching history: *"What apps, Excel sheets, notebooks, or courier dashboards have you tried in the last year — and which ones did you stop using, and why?"* | **Accept rewrite** |
| **8** | **Slightly leading (yes/no)** | Closed yes/no question ("Have you ever lost money...") misses timing and PKR amount. | *"Tell me about the last time a courier payout looked short, late, or had a deduction you didn't expect. When was it, roughly how much was the gap, and what did you do?"* | **Accept rewrite** |
| **9** | **Closed yes/no** | Gets a one-word "Excel" or "no" without cost, satisfaction, or broken moments. | *"Right now, where do your order details, return parcels, and bank credits each live? Show or describe how you connected them for last month."* | **Accept rewrite** |
| **10** | **Future / Hypothetical ("magic wand")** | Pure daydreaming; not tied to past action, lost PKR, or real switching cost. | *"What is the one accounting or courier headache that actually kept you up late or delayed something in the last month — and what did it cost you?"* | **Accept rewrite** |

---

## Part 3 — Final Audited Interview Guide v2 *(20 Minutes, Zero Pitch)*

*Run `consent.md` script FIRST before asking Question 1.*

### Warm-Up & Screening *(2 minutes)*
1. *"Roughly how many parcels did your brand dispatch in the last full calendar month, and which couriers did you use most?"*
2. *"Right now, who handles orders, courier tracking, and checking money in the bank?"*

### Core Past-Tense Questions *(14 minutes — Mapped to Riskiest Assumptions)*

| # | Question *(Exact Words to Ask)* | Tests | What Counts as Strong Evidence |
| --- | --- | --- | --- |
| **Q1** | *"Walk me through the last time a courier settlement landed in your bank account. How did you check it from start to finish?"* | **RA-1** | Specific steps, tools/portals opened, bank SMS vs. CSV sheet, delays. |
| **Q2** | *"Think back to the last full calendar month. Roughly how many hours did you spend checking courier payouts, returns, or profit — and which step took longest?"* | **RA-1** | Concrete hour estimate (`>= 4 hrs/mo` vs. `< 1 hr/mo`) + specific bottleneck. |
| **Q3** | *"In the last 90 days, did a courier payout ever look short, late, or have a deduction or RTO charge you didn't expect? If yes, when was it, roughly how much was the gap — and did you ever get that money back?"* | **RA-1, RA-3** | Exact timing (90-day window), PKR amount (`>= PKR 10,000`? or `PKR 0`?), and **unrecovered loss vs. temporary delay**. |
| **Q4** | *"In the last 60 days, when was the last time you wanted to know your real profit after all your costs — like returns, courier fees, ads, and fabric? How long did it take, or did you end up estimating?"* | **RA-1** | Whether they know real profit within 15 minutes, estimate from bank balance, or never calculate it. |
| **Q5** | *"Where do your orders, courier payouts, returns, and bank deposits live today? And in the last 60 days, have you downloaded an Excel or CSV sheet from a courier portal?"* | **RA-2** | Confirms whether active **recent** exportable sheets exist vs. mobile-only screenshots. |
| **Q6** | *"The last time you asked anyone to help check your orders or accounts, what files did you actually send — and what did you refuse to share? (If you've never asked anyone: if an outsider offered to help check one month of payouts, what would you refuse to send vs. share with customer names/phones removed?)"* | **RA-2** | Strong past sharing behaviour vs. hard refusal (score fallback separately as weaker stated willingness). |
| **Q7** | *"In the last six months, have you paid anyone — a munshi, freelancer, accountant, or app — to track your orders, courier payouts, or accounts? Roughly how much did you pay, and why did you keep or stop using them?"* | **RA-3** | Actual PKR spent (`>= PKR 5,000/mo`? `PKR 0`?) and what broke or worked. |
| **Q8** | *"What apps, sheets, notebooks, or courier tools have you tried in the last year to keep track of orders or money? Which ones did you stop using, and why?"* *(Drop brand examples only if they draw a blank — Shopify tools only for Shopify stores.)* | **RA-1, Competitors** | Organic recall of switching friction and complaints (feeds Step 10 competitor gaps). |
| **Q9** | *"Have you noticed any tax deduction cut on your courier payouts in the last 6 months, or is tax stuff not really on your radar yet?"* *(Optional — skip if rapport feels guarded before Q11 referral ask.)* | **RA-1, Trends** | Tests whether Finance Act 2025 withholding actually hits small sellers yet or stays invisible. |

### Closing & Permission *(4 minutes)*
10. *"What did I forget to ask about tracking your orders, payouts, or profit?"*
11. *"Who else runs a similar small clothing brand who might be willing to chat for 20 minutes about how they handle courier payouts?"* *(Optional referral ask — record contact **outside** this repo!)*

### Optional Persona 2 Adaptation *(Part-Time Bookkeeper / Small CA)*
- Swap "your brand" → "the last small Pakistani clothing/COD client you worked on."
- Add: *"What single document took longest to get from that client last month, and what error kept showing up in their courier settlement sheets?"*
- Add: *"How much do clients of 50–500 orders/month typically pay you per month — and which ones do you turn away because the fee doesn't cover your time?"*

---

## Part 4 — Deflection Probes *(When Someone Gives a Vague or Polite Answer)*

1. **When they say *"Oh, it's mostly fine / manageable"*:**
   - **Probe:** *"When was the last time it wasn't fine — even a small delay or confusing deduction? Walk me through what happened."*
2. **When they say *"Yeah, I'd definitely use something like that"* or *"It sounds really useful"*:**
   - **Probe:** *"That's helpful to hear — leaving any new tool aside for a second, in the last 30 days did you actually spend any time or money trying to fix this? And if not, what made it low-priority?"*
3. **When they say *"I just check my bank app"* (bonus concrete probe):**
   - **Probe:** *"Out of curiosity, when that bank SMS comes in, how do you tell apart delivered orders, an RTO deduction, and any missing parcel?"*

---

## Part 5 — Recording Notes & Contradictory Evidence *(Rules for Step 12)*

- **Immediately after each call (same day):** write anonymized notes using only `I-01`, `I-02`... (no names, handles, cities+landmark combinations, phone numbers, or store names).
- **Separate quotes from interpretation:** put exact short phrases (including Urdu/Roman Urdu words like *"payout short aaya"*, *"RTO kat gaya"*) in quotes, and mark summaries as paraphrased.
- **Actively log contradictory evidence:** create a *"Challenged / Disconfirming"* box on every debrief — if a seller says *"I spend 30 minutes a month and lost PKR 0"*, write it **at full weight** beside the kill criteria (`RA-1 <5/10`, `RA-2 <4/10`, `RA-3 <3/10`). Never cherry-pick "yes" interviews.
- **Zero fake data:** never run or record mock AI rehearsals inside `venture/evidence/discovery-tracker.csv`.

---

## Part 6 — Founder Human Rehearsal Checklist *(Recommended Before Step 12 — `3/12` Founder-Confirmed · `9/12` Pending)*

*Important distinction: This checklist is a **recommended pre-Step-12 practice aid** created from Step 11 prompt 5 — it is **NOT** a mandatory line item in the official Step 11 **Submission checklist** (all 10/10 mandatory items before the tag are verified). Checked `[x]` items below are **founder-confirmed (`2027-01-01`), not independently observed**.*

> **Founder-confirmed `AI-assisted fictional practice` (`2027-01-01`, `15 min` in ChatGPT — NOT a human rehearsal or real customer interview):** Read `consent.md` aloud (~1 min, neutral tone), opened a blank Notepad scratchpad, completed **15 minutes** of rehearsal (`Q1`–`Q11` AI-assisted practice covering neutral questioning, understanding real problems, avoiding premature pitches, and exploring root causes). **No 20-minute timer used/confirmed.**

### Before You Start (2 minutes)
- [ ] Read **consent script** (`consent.md`) aloud once so it takes under 45 seconds. — *`PARTIAL / NOT <45s` (founder-confirmed read aloud in own voice, neutral tone, **~1 minute** — does not meet `<45s` target)*
- [x] Open a blank scratchpad **outside** `discovery-tracker.csv` (never log rehearsals in the tracker). — *`FOUNDER-CONFIRMED (2027-01-01)` (separate blank Notepad scratchpad opened; not independently observed)*
- [ ] Set a **20-minute timer** (round 1 test: keep `Q1`–`Q7` must-ask, `Q8`–`Q9` brief/optional). — *`NOT USED / PENDING` (no 20-minute timer confirmed; actual rehearsal length was **15 minutes**)*

### During the Rehearsal (12 minutes — Ask in Your Own Voice, No Pitch!)
*(Overall `Q1`–`Q11` completed as **AI-assisted fictional practice** in ChatGPT on `2027-01-01`; individual sub-checks below stay `[ ]` because this was AI-assisted, not an independently observed human peer rehearsal.)*
- [ ] Screen with `Warm-Up 1` & `Warm-Up 2` (record order-volume band: `<30` / `30–49` / `50–500` / `501–1,500` / `>1,500`). — *`NOT VERIFIED / PENDING`*
- [ ] Ask `Q1` using **"payout"** (not "settlement") — if they say *"just bank SMS"*, test **Probe 3**. — *`NOT VERIFIED / PENDING` (overall `Q1` AI practice done)*
- [ ] Ask `Q2` and **separate** DM-order entry time from payout/profit checking time. — *`NOT VERIFIED / PENDING` (overall `Q2` AI practice done)*
- [ ] Ask `Q3` and check **whether they got the money back** (*unrecovered loss* vs. *temporary cashflow delay*). — *`NOT VERIFIED / PENDING` (overall `Q3` AI practice done)*
- [ ] Ask `Q4` ("real profit"), `Q5` (60-day Excel/CSV **per courier**), `Q6` (past sharing + fallback labelled *stated-only*), and `Q7` (monthly vs. one-time PKR spend). — *`NOT VERIFIED / PENDING` (overall `Q4`–`Q7` AI practice done)*
- [ ] Ask `Q8` **without naming tools first**; keep `Q9` light/optional before `Q10` and `Q11`. — *`NOT VERIFIED / PENDING` (overall `Q8`–`Q11` AI practice done)*
- [ ] If they say *"mostly fine"* or *"I'd definitely use it"*, fire **Probe 1** or **Probe 2** without pitching. — *`NOT VERIFIED / PENDING` (general no-pitch practice confirmed)*

### After the Rehearsal (2 minutes)
- [x] Note any question where you accidentally pitched, asked about the future, or sounded judgemental. — *`FOUNDER-CONFIRMED (2027-01-01)` (founder confirmed focus on avoiding blaming/judgemental questions and premature pitching; not independently observed)*
- [x] Record date completed, format, and 1–2 takeaways in `step-11-plan-customer-discovery/NOTES.md`. — *`FOUNDER-CONFIRMED (2027-01-01)` (`2027-01-01`, `AI-assisted fictional practice` `15 min`, 2 genuine takeaways logged in `NOTES.md`)*
