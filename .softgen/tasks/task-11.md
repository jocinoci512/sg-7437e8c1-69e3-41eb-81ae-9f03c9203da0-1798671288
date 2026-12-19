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
- [ ] 5. Open Graph metadata for all 8 new articles (3/8 done)
- [x] 6. Featured image alt text for all 8 new articles
- [ ] 7. Image compression and optimization
- [ ] 8. Supporting educational illustrations
- [ ] 9. Article fact-checking by second party
- [ ] 10. Authoritative source verification / citation list
- [ ] 11. Internal link tracking completeness (AI cluster untracked)
- [x] 12. Stale draft publication dates — corrected: publish_date set to null for all 5 affected articles, created_at/last_updated preserved, verified via query
- [x] 13. Administrative article preview feature — implemented: /admin/preview/[slug] route, gated by Supabase session (same RLS boundary as admin dashboard), shows TOC/FAQ/author/SEO metadata panel. NOTE: no explicit desktop/tablet/mobile viewport toggle was built (page is responsive via Tailwind breakpoints only); no dedicated "References" section was implemented (external citations remain inline links within content only).
- [ ] 14. Mobile responsiveness testing
- [ ] 15. Accessibility testing
- [ ] 16. Website performance testing (Core Web Vitals)
- [ ] 17. Business identity and affiliation verification
- [ ] 18. Deployment status confirmation

## Checklist Correction (item 7 from audit correction prompt)
The "existing website keyword audit" (item 2 above) catalogued the 19 pre-existing BLOG articles only. It did NOT audit the full website — service pages, FAQ page, resources page, case studies, etc. — for existing keyword targeting. That broader site-wide audit has NOT been performed and remains outstanding, tracked separately from the blog inventory.

## Acceptance
Every item above shows verified evidence of completion (query result, file content, or test output), OR has been explicitly descoped by the user as out of scope for this project.