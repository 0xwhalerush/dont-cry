# Dont Cry — Swipe. Settle. Pay.

**A swipe app where wealthy donors pay off a stranger's debt.**

One side of Dont Cry lists people carrying debt — a hospital bill, tuition,
a work motorbike, a flooded shop's cooperative loan. The other side is
donors. They swipe through verified profiles, and one swipe right pays the
debt off. The money never touches the recipient: it goes **directly to the
creditor** (hospital, university, cooperative, leasing company), so the debt
is actually gone.

Built for Subquadratic's **Contextmaxxing Competition** · #BuiltWithSavant #contest

> Demo build: every profile is fictional, no real money moves.

## How it uses SubQ Savant

The hard problem in debt relief is trust: fake debts, the same invoice
submitted twice under different stories, farmers farming donors. Per-application
checks cannot catch that, because the fraud only becomes visible **across**
applications.

Dont Cry packs **every application on the platform — stories plus document
excerpts — into one prompt** and sends it to SubQ Savant's 4M-token context
(`subq-savant-latest`, `https://api.subq.ai/v1`). In a single request Savant:

- checks each story against its own documents,
- finds duplicates and fraud patterns across all applications (same invoice
  number, colliding identities, recycled documents),
- separates fundable debt (medical, education, work tools, small business)
  from consumptive debt,
- returns a trust score and verdict per application, with verbatim quotes
  for every flag.

Only verified profiles reach the swipe deck. Rejected ones are shown in the
demo's "rejected before listing" panel so judges can see the filter work.

**Live run:** one Savant request over 9 fictional applications (1,698 prompt
tokens) verified 6 profiles (trust 80–92), flagged 1 for review (trust 60),
and rejected 2 — a copycat reusing hospital invoice `INV-8841` under a
different story (trust 3) and an $8,000 consumptive credit-card case
(trust 2). All 9 cited quotes were verified verbatim against the corpus.

## The app

- **Two roles only: Richman and Debtman.** Join as Richman to give;
  apply as Debtman to be listed after verification.
- **Donor balance appears after joining** as a Richman, not before.
- **Swipe deck** with drag physics, SETTLE/SKIP stamps, partial help
  ($10/$50/$100), undo, and a settlement celebration.
- **Dashboard** listing Richmen (ranked by donated / people set free) and
  People in Debt (category, creditor, remaining amount, progress, trust).
- **Beta data:** 100 fictional people from around the world — 50 Richmen,
  50 Debtman — all in English, USD only. Beta trust scores are simulated;
  the 9-profile set above is the real Savant-verified one, and the app
  says so in its verification panel.
- **Demo | Real toggle** (small, top-right corner). Demo is the fictional
  simulation. Real Mode starts empty and stays locked until verification,
  fundraising permits, and a licensed payment partner are in place — no
  real money can move in this build, by design.
At production scale this is the whole platform history — millions of tokens
of applications, documents, and past verdicts — in one context, which is
exactly what retrieval over chunks cannot do: a duplicate is only a duplicate
when you can see both copies at once.

## Run it

```bash
cp .env.example .env   # put a FRESH SubQ key in .env — never commit it
npm run verify:dry     # assemble the one big verification prompt, no API call
npm run verify         # real Savant run -> output/verification.json
npm run demo           # swipe app at http://localhost:4174
```

No dependencies; Node 18+ only. The demo ships with a pre-run
`output/verification.json` so the deck works before you add a key.

## Safeguards (by design, not afterthought)

- **Pay the creditor, never the person.** Funds go to the hospital, campus,
  cooperative, or leasing company against a verified invoice.
- **Dignity first.** Applicants opt in, may stay anonymous, and stories are
  shown with respect — people in debt are not content.
- **Verified before visible.** No profile reaches donors until Savant's
  cross-application check passes it.
- **Fundable categories only.** Medical, education, work tools, and small
  business debt. Consumptive debt is rejected.
- **Caps and transparency.** Per-profile caps, public totals, and a clear
  platform-fee policy before any real launch.

## What a real launch still needs

Identity verification, charity/fundraising permits, a licensed payment
partner, creditor integrations, human review for edge cases, and legal review
per country. This demo intentionally moves no real money.

## Contest checklist (deadline Dec 18, 23:59 PT)

- [ ] Public repo (key only in `.env`, which is gitignored)
- [ ] X post with repo + demo video, tag @subquadratic, #BuiltWithSavant #contest
- [ ] Entry form submitted — posting alone does not count
- [ ] Post early: Most Viral reach accumulates until the deadline


## Final app features

- Richman and Debtman accounts with separate Demo/Real balances; join buttons disappear once logged in.
- Debtman dashboard: total debt, received, remaining, donation history, card status, and a chat inbox to answer every Richman.
- Guarded chat both ways with photo upload (Demo and Real); phone numbers, links, and off-platform payment requests are blocked.
- Swipe right means pay all: insufficient balance fails the swipe with an in-app banner, no partial deduction.
- Real Mode payments via X Money: direct to the Debtman's handle or through the Dont Cry pool, with an Open-on-X handoff (X Money has no public payment API yet).
