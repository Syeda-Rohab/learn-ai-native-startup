# Consent Script & Privacy Rules — Ledger Desk (Step 11)

*Status: **READY FOR STEP 12** (`2026-12-31`). Read (or paste in chat) **before Question 1** of every single discovery interview. Reference: [docs/privacy-and-evidence.md](../../../docs/privacy-and-evidence.md).*

---

## 1. Spoken / Written Script *(Read Before Every Interview — ~45 Seconds)*

> *"Thank you for making time. Before we start, I want to be clear about how I handle what you share:*
>
> 1. **Who I am:** *I'm an independent founder participating in a venture-building academy, researching how small Pakistani online clothing brands handle Cash on Delivery payouts, returns, and monthly profit.*
> 2. **Why I'm asking:** *I'm here to learn how you do this today — I am **not** selling anything, and I'm **not** giving tax or legal advice.*
> 3. **How notes are kept & anonymized:** *I'd like to take written notes. Your real name, brand name, city landmark, phone number, email, and any customer details will **never** go into my project repository or public reports. You will only appear as an anonymous code like `I-01`, with a broad role and order-volume band.*
> 4. **You're in control:** *You can skip any question you don't want to answer — including PKR amounts — and you can stop the conversation at any time with no explanation needed. Just tell me if you want your notes deleted afterwards.*
>
> *Do you agree to continue and let me take anonymized notes?"*
>
> *(Wait for a clear **Yes** before starting.)*

---

## 2. Separate Optional Recording Consent *(ONLY Ask If You Actually Need Audio)*

> *"One separate question: would you prefer **notes only**, or are you okay with me recording the audio just so I can double-check my notes privately? I will delete the recording once anonymized notes are written, and saying **no** is completely fine — notes only works great."*

- Default is **notes only** (`no recording`).
- If the person says **no** to recording: **do not record**, do not push, thank them and continue with notes.
- Never upload raw interview audio or unredacted transcripts to public repos, shared folders, or third-party AI apps without explicit informed permission.

---

## 3. Data Redaction Rules *(Non-Negotiable for Files Shared Later)*
If an interviewee voluntarily offers to share a sample courier CSV or statement for learning:
- Ask them to **remove or mask** customer names, phone numbers, street addresses, CNICs, NTNs, bank account numbers, IBANs, and brand logos **before** sending.
- If anything identifiable still arrives accidentally, **redact it locally immediately**, do **not** commit it to Git, and record only synthetic or anonymized structural notes (e.g., *"PostEx-style CSV: 14 columns, separate WHT column"*).

---

## 4. Storage Rules
| Item | Where It Lives | Allowed in Git? |
| --- | --- | --- |
| Real name, Instagram handle, WhatsApp/phone, email, store name | Private local list outside repo (owner-only access) | **NEVER** |
| Raw interview notes or optional audio (if consented) | Private local folder outside repo; delete audio after anonymizing | **NEVER** |
| Anonymized interview ID, role, segment, size band, channel, status, date | `venture/evidence/discovery-tracker.csv` | **YES** *(no PII columns)* |
| Anonymized debriefs (confirmed/challenged/surprised + short quotes with zero identifying details) | `venture/evidence/interviews/` *(created in Step 12)* | **YES** *(after privacy scrub)* |
