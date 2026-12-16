# Dont Cry — Real Registration Database Plan

Right now the demo keeps registrations in browser memory only.
Refresh the page and they are gone. That is fine for a contest demo,
but Real Mode needs a real backend. This is the plan.

## Where the data goes

```
Richman / Debtman (app)
        |
        v
   API server  ---->  PostgreSQL database (accounts, applications, payments)
        |       ---->  Encrypted object storage (debt documents, ID scans)
        |       ---->  Savant batch verification (redacted excerpts only)
        v
Foundation admin dashboard (human review, creditor confirmation, payout)
```

Recommended stack for the pilot: Supabase (Postgres + Auth + Storage +
Realtime in one) or Neon Postgres + a small Node API. Either way the
database is Postgres, hosted in a region close to Indonesia, with daily
backups.

## Tables

- `users` — id, role (richman/debtman/admin), display_name, email/phone,
  kyc_level, created_at
- `richmen` — user_id, balance_usd, total_donated, people_freed, tier
- `debtmen` — user_id, city, category, story, consent_at, anonymous (bool)
- `applications` — id, debtman_id, amount_usd, funded_usd, creditor_name,
  creditor_account_ref, status (pending / in_review / verified / live /
  settled / rejected), trust_score, invoice_hash (unique — one invoice
  can only ever be listed once), created_at
- `documents` — id, application_id, storage_key, doc_type, redacted (bool)
  (files live in encrypted storage, never in the database, never public)
- `verification_runs` — id, application_id, model, verdict, reasons,
  quote_evidence, created_at
- `chats` / `messages` — guarded chat, flagged messages for moderation
- `payments` — id, richman_id, application_id, amount_usd, status
  (held / released_to_creditor / refunded), gateway_ref, created_at
- `settlements` — application_id, creditor_receipt_key, settled_at
- `reports` — reporter_id, application_id, reason, status

## Rules the database enforces

1. A card only enters the deck when `applications.status = 'live'`,
   which requires Savant verification + human review + creditor
   confirmation. No exceptions in code.
2. `invoice_hash` is unique forever — the same bill can never be
   farmed twice, even across accounts.
3. Money never touches the Debtman. `payments` release only to the
   verified creditor account, approved by the foundation admin.
4. Documents are encrypted at rest, access-logged, and only redacted
   excerpts are ever sent to Savant.
5. Real-time feed (new live cards, installment progress, SETTLED)
   runs over websockets / Supabase Realtime on the `applications`
   and `payments` tables.

## Registration flow into the database

- Richman joins -> row in `users` + `richmen`, balance starts at 0,
  top-up through the licensed payment gateway into foundation escrow.
- Debtman applies -> row in `users` + `debtmen` + `applications`
  (status `pending`), documents uploaded to encrypted storage.
- Nightly Savant batch reads all pending applications together,
  writes verdicts to `verification_runs`.
- Foundation admin reviews, confirms with the creditor, flips the
  application to `live`. The card appears in every Richman's deck
  in real time.
