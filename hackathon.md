# Hackathon Build Log — Free Tier Radar

Event: Convex Build Break, Week 3 (Dec 28, 2026 – Jan 3, 2027; closes Sun Jan 3 23:59 PT)
Builder: Alex Chen (solo)
Stack: Convex (backend, reactive) + Sentry (partner, error monitoring)
Repo: https://github.com/alexchen-sg/free-tier-radar
Live URL: TBD (deploying this week)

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
- Existing Convex deployment and Sentry project from my dev pool will back the
  app; schema and functions are next.

### Next
- Convex schema (`entries`) + queries/mutations, seed data.
- Static frontend with live Convex subscription + Sentry SDK.
- Deploy live URL, verify, submit at buildbreak.sh/submit before the deadline.

## Notes / friction
- Luma event page rendered in German from my egress; registration still worked.
- GitHub OAuth authorize button is labelled with the app owner name, not just
  "Authorize" — exact-text matching matters.
