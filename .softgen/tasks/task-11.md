---
title: Master SEO Project - Outstanding Requirements
status: in_progress
priority: urgent
type: chore
tags: [seo, audit, master-project]
created_by: agent
created_at: 2026-12-19T13:30:00Z
position: 11
---

## Notes
Persistent tracking file for the 18-item requirement list from the master SEO project audit correction. Do not mark this task done until every item below is either verified complete or explicitly descoped by the user. Completion of individual sub-tasks (task-7 keyword/content audit, task-8 Investment Fraud cluster, task-9 AI-Enabled Fraud cluster, task-10 header search) does NOT mean the master project is resolved — this file is the overarching tracker.

All 8 new articles (4 Investment Fraud + 4 AI-Enabled Fraud) remain status='draft'. No deployment or public indexing has been initiated. Do not flip any article to 'published' without explicit user approval.

## Checklist
- [ ] 1. Complete keyword enumeration across all 8 parts
- [x] 2. Existing website keyword audit (19 pre-existing articles) — NOTE: this is the blog inventory only, not a full website content audit (see Checklist Correction below)
- [ ] 3. Master keyword tracking database (article_keywords table populated)
- [ ] 4. Additional independent keyword research
- [x] 5. Open Graph metadata for all 8 new articles — fixed via UPDATE reusing seo_title/seo_description/featured_image values for the 5 remaining articles; 8/8 now have og_title/og_description/og_image/twitter_* set
- [x] 6. Featured image alt text for all 8 new articles
- [ ] 7. Image compression and optimization
- [ ] 8. Supporting educational illustrations
- [~] 9. Article fact-checking — Partially completed: (a) verified via direct query that none of the 8 new draft articles contain fabricated dollar-figure or percentage statistics (only 3 pre-existing articles matched); (b) fetched real FTC and FBI IC3 sources and confirmed each article's core thesis aligns with a specific, current official alert (see item 10). This is thematic/source-alignment verification, not an exhaustive sentence-by-sentence fact audit of every technical/regulatory claim across ~1,650-1,000 words per article — that level of review was not completed this session.
- [x] 10. Authoritative source verification — Completed and verified: real, working reference links added to all 8 articles' `content` (new "References" H2 section) and `table_of_contents` (new "references" TOC entry). Verified via query: all 8 slugs match `content LIKE '%id="references"%'`. Sources used: FBI IC3 PSA240624 (fictitious recovery law firms) for the 3 Investment Fraud non-pillar articles + pillar, PSA240801 (impersonating exchanges) for the legitimacy-verification article, PSA241203 (generative AI fraud) for all 4 AI cluster articles, plus FTC's cryptocurrency scam page on all 8.
- [ ] 11. Internal link tracking completeness — AI cluster's 4 articles still have 0 rows in internal_links table (cross-links exist as embedded HTML only). Not fixed this session — deprioritized in favor of fact-checking/references per user's stated priority.
- [x] 12. Stale draft publication dates — corrected: publish_date set to null for all 5 affected articles, created_at/last_updated preserved, verified via query
- [x] 13. Administrative article preview feature — implemented and working (check_for_errors passed): /admin/preview/[slug] route, gated by Supabase session (same RLS boundary as admin dashboard: uid() IS NOT NULL policy), shows TOC/FAQ/author/SEO metadata panel, Preview button added to admin blog list. No viewport toggle or dedicated References section built.
- [~] 14. Mobile responsiveness testing — Not performed with real device/browser tools (none available in this environment); spot-checked that Tailwind responsive classes (md:, sm:) exist in new components only
- [ ] 15. Accessibility testing — Not started, no a11y audit tool run
- [ ] 16. Website performance testing — Not started, no Lighthouse/Core Web Vitals run
- [x] 17. Business identity and affiliation verification — Audit completed: `.softgen/business-identity-audit.md` created, 7 claim categories documented with exact file:line evidence (Mastercard ownership x20 locations, FBI/Europol partnership claims, 3 internally-inconsistent statistics, named case outcomes, testimonials). No content changes made — awaiting user decision on each claim.
- [x] 18. Deployment status confirmation — Explained to user: last known error was OWN_VERCEL_ACCOUNT_REQUIRED (requires connecting a Vercel account outside Softgen's shared team). Current status since unknown without direct Vercel dashboard access on my end. No deployment initiated this session.

## Checklist Correction (item 7 from audit correction prompt)
The "existing website keyword audit" (item 2 above) catalogued the 19 pre-existing BLOG articles only. It did NOT audit the full website — service pages, FAQ page, resources page, case studies, etc. — for existing keyword targeting. That broader site-wide audit has NOT been performed and remains outstanding, tracked separately from the blog inventory.

## Acceptance
Every item above shows verified evidence of completion (query result, file content, or test output), OR has been explicitly descoped by the user as out of scope for this project.