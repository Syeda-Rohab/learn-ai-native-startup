# Ledger Desk Prototype Prop (Step 14)

> **SYNTHETIC DATA ONLY.** Zero sign-in, zero database, zero real customer data, zero network/API calls, zero `node_modules`. Strictly a conversation prop for Step 14 — **do NOT carry prop code straight into the MVP**.

## How to Run the Prop (10 Seconds, Offline)
1. Double-click **`index.html`** (or open `venture/prototype/index.html` in any phone/desktop browser).
2. Hand the device to the interviewee and say only: *"You've just received this message about last month's COD accounts. Do what you'd normally do."*
3. **Stay quiet and watch** where they click, hesitate, or ask questions. Never pitch!

## How to Run the Automated Engine Tests (`$0`, Node 24 Built-In)
```powershell
node --experimental-strip-types --test venture/prototype/close-logic.test.ts
tsc -p venture/prototype/tsconfig.json
```

## What Is Included vs. Left Out
- **Included:** 7 pre-matched synthetic lines + **3 unclear items** (`SYN-08` PostEx deduction, `SYN-09` unreceipted rider cash, `SYN-10` personal school fee), live integer-paisa draft summary, held-for-review guardrail.
- **Left out on purpose:** login, database, CSV upload, bank feeds, AI calls, tax calculations, and multi-screen dashboards.
