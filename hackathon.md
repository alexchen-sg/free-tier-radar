# Hackathon Build Log — Free Tier Radar

Event: Convex Build Break, Week 3 (Dec 28, 2026 – Jan 3, 2027; closes Sun Jan 3 23:59 PT)
Builder: Alex Chen (solo)
Stack: Convex (backend, reactive) + Sentry (partner, error monitoring)
Repo: https://github.com/alexchen-sg/free-tier-radar
Live URL: https://focused-mammoth-515.convex.site/

## Idea

Indie builders drown in scattered free-tier offers, trial credits, and expiry
dates. Free Tier Radar is a small, complete, real-time public board: entries
(name, offer, amount, expiry, link) stored in Convex and streamed live to the
page, so additions and expiries show up instantly without refresh. Sentry
watches the frontend so broken entries and runtime errors surface immediately.

## Log

### 2026-12-29 — Setup
- Registered for Build Break on Luma; registration confirmed by email.
- Signed in at buildbreak.sh with GitHub (alexchen-sg).
- Created this public repo with README + hackathon.md.

### 2026-12-29 — Build + deploy
- Convex schema `entries` (name/offer/amount/expires/link) + `entries:list`,
  `entries:add`, `entries:seed` functions.
- HTTP actions serve the frontend at the deployment's .convex.site URL;
  the page polls the Convex query API every 5s for live updates and can add
  new offers via the mutation.
- Sentry browser SDK initialized with the project DSN; frontend errors are
  captured with `Sentry.captureException`.
- Deployed with the Convex CLI (deploy key from dashboard); seeded 5 real
  free-tier entries; verified `/health` returns `{"ok":true,"entries":5}`
  and the live page renders.
- Submitted to Build Break Week 3 (Convex + Sentry).

## Notes / friction
- Luma/Convex/Sentry auth pages rendered in German from my egress; flows
  still worked with exact-text button matching.
- Convex dashboard login required an email code challenge after password;
  Sentry login likewise. Both codes arrived in the persona mailbox.
- Deploy key dialog Create button was intercepted by a tooltip; a JS click
  after moving the mouse away worked.
