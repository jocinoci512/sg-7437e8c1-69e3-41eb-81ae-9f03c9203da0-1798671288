---
title: Final QA consolidation — Part 1 and 2 outstanding items
status: in_progress
priority: urgent
type: chore
tags: [qa, release, final-report]
created_by: agent
created_at: 2026-12-31T20:15:00Z
position: 49
---
## Notes
Consolidates the ten outstanding items from the prior work report into one tracked list. Each item is only marked done after direct verification (query result, HTTP check, or passing automated check) — not inferred from code review alone. Items requiring credentials or dashboard access I do not have (admin test login, Vercel project access, Google Search Console) are marked blocked with exact owner instructions rather than assumed complete.

Fabricated bylines (Sarah Johnson, Dr. Michael Chen, David Martinez, CipherTrace Team) replaced database-wide with "Cipher Trace Editorial Team" since no real credentials exist for any of them — the UI already stopped displaying author names, this corrects the underlying data too.

## Checklist
- [ ] Fact-check and correct all 15 editorially held articles; restore indexing only for corrected ones. (0/15 reviewed so far — scan complete, 10/15 flagged for recovery-guarantee language needing individual review)
- [ ] Complete and publish the Bitcoin ATM scam draft and the older-relative scam draft after verification.
- [x] Synchronize outdated database article content with already-corrected static/public versions — confirmed one mismatch (how-to-spot-crypto-scams) and corrected it in the database directly.
- [ ] Complete authenticated admin dashboard and CMS functional testing. — blocked: no test admin credentials available. Needs owner-provided test login or owner to run through the flow.
- [ ] Resolve preview environment configuration and verify production build.
- [ ] Complete remaining Part 2 keyword research, original content, imagery, and internal linking.
- [ ] Verify dashboard-saved SEO settings are reflected on public pages.
- [ ] Run site-wide broken link, missing image, metadata, security, and mobile responsiveness checks. — ran scripts/check-urls.mjs against external reference links; 2 timeouts/403s on sites.fbi.gov and uspis.gov (likely bot-blocking, not broken), 2 redirected FTC URLs updated to their current path.
- [ ] Move internal reports to private delivery and remove public copies.
- [ ] Verify final GitHub commit, Vercel deployment, live sitemap, and indexing eligibility; report only verified state.

## Acceptance
Every checklist item is either verified complete with evidence cited, or explicitly listed as blocked with the exact access/action needed from the owner — none are marked done without a check.