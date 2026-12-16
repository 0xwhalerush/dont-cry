# Dont Cry — Contest Submission Pack

Deadline: **Dec 18, 2026, 11:59 PM PT = Dec 19, 2026, 14:59 Asia/Bangkok.**
Post as early as possible: Most Viral reach accumulates until the deadline.
Posting alone does not count — repo + X post + entry form are all required.

---

## 1. X post (copy-paste, replace [REPO LINK], attach the demo video)

What if paying off a stranger's debt was as easy as swiping right?

Meet Dont Cry. Swipe. Settle. Pay.

Richmen swipe through verified Debtman profiles. Swipe right, and the debt is paid directly to the creditor — never to the person.

The hard part is trust. So before anyone is listed, @subquadratic Savant reads every application on the platform in ONE 4M-token context and catches what per-application checks can't: the same hospital invoice submitted twice under two different stories.

Built with Savant. Demo data is fictional, no real money moves.

Repo: [REPO LINK]

#BuiltWithSavant #contest

### Optional thread replies (post right after the main post)

Reply 1:
Why one giant context? A duplicate is only a duplicate when you can see both copies at once. Retrieval over chunks finds what exists — Savant sees the whole platform history and notices what collides, what changed, and what doesn't add up.

Reply 2:
In our live verification run, Savant verified 6 profiles (trust 80–92), flagged 1 for review, and rejected 2: a copycat reusing invoice INV-8841 (trust 3) and an $8,000 gadget-and-holiday credit card (trust 2). Every flag came with a verbatim quote. 9/9 quotes checked out.

Reply 3:
The beta deck already holds 100 fictional people from around the world — 50 Richmen, 50 Debtman. Real Mode pays via X Money — direct to the Debtman's handle or through a pool — and both sides get their own dashboard and guarded chat with photo upload. Dignity first: opt-in, anonymity allowed, creditor paid directly.

---

## 2. Demo video script (45 seconds, screen-record the app)

- 0:00–0:05 — Open on the swipe deck. Say/show: "Dont Cry. Swipe. Settle. Pay."
- 0:05–0:12 — Tap **Join as Richman**, pick a starting balance. Donor balance appears only after joining.
- 0:12–0:22 — Drag the top Debtman card right until the SETTLE stamp shows, release. Confetti, debt erased, balance updates.
- 0:22–0:30 — Scroll to the dashboard: **Richmen** ranked on one side, **People in Debt** with progress bars on the other.
- 0:30–0:40 — Scroll to the Savant verification panel. Zoom on the rejected copycat: same invoice INV-8841, two stories, trust score 3. This is the long-context proof — don't skip it.
- 0:40–0:45 — Tap the small **Demo | Real** toggle in the top-right corner, show Real Mode with payments via X Money, back to Demo. End on the deck.

Record in portrait if posting from a phone, landscape is fine too. No voiceover needed — the stamps and confetti carry it. Keep it under 60 seconds.

---

## 3. Entry form answers (copy-paste)

**Project name:** Dont Cry — Swipe. Settle. Pay.

**One-line description:**
A swipe app where wealthy donors (Richmen) pay off a stranger's verified debt (Debtman) with one swipe right, paid directly to the creditor, with SubQ Savant verifying every application in one long-context request before anyone is listed.

**How does it use long context?**
Debt-relief fraud is only visible across applications: the same invoice submitted twice under different stories, recycled documents, colliding identities. Dont Cry packs every application on the platform — stories plus document excerpts — into a single prompt to SubQ Savant's 4M-token context. In one request Savant checks each story against its documents, finds cross-application duplicates and fraud patterns, separates fundable debt (medical, education, work tools, small business) from consumptive debt, and returns a trust score, verdict, and verbatim quotes for every flag. At production scale this is the entire platform history in one context, which chunked retrieval cannot replicate: a duplicate is only a duplicate when both copies are visible at once.

**What was built:**
Swipe deck with drag physics and SETTLE/SKIP stamps, Richman/Debtman onboarding (donor balance appears after joining), partial help ($10/$20/ALL), undo, a live dashboard listing Richmen and People in Debt, a Savant verification panel including rejected-before-listing profiles, a Demo | Real mode toggle (Real stays locked until permits and a payment partner exist), and a beta dataset of 100 fictional people worldwide (50 Richmen, 50 Debtman), all in English and USD.

**Live verification result:**
One Savant request over 9 fictional applications (1,698 prompt tokens): 6 verified (trust 80–92), 1 flagged for review (trust 60), 2 rejected — a duplicate-invoice copycat (trust 3) and a consumptive credit-card case (trust 2). All 9 cited quotes verified verbatim against the corpus.

**Links:** [REPO LINK] · [X POST LINK]

---

## 4. Publish checklist (in order)

1. Create a public GitHub repo named `dont-cry`.
2. Upload everything in this folder EXCEPT any real `.env` (only `.env.example` ships; `.env` is gitignored). Never commit an API key.
3. Confirm the repo page shows the README with the Savant explanation.
4. Record the 45-second demo using the script above.
5. Post on X with the video, the repo link, tag @subquadratic, #BuiltWithSavant #contest. Add the 3 thread replies.
6. Submit the entry form at subq.ai/contextmax with the answers above and both links.
7. Done before Dec 19, 14:59 Asia/Bangkok — earlier is better for Most Viral.
