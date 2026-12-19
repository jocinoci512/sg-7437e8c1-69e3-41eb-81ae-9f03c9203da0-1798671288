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
- [ ] 1. Complete keyword enumeration across all 8 master prompt parts (~450+ terms, only 50 Part-4 ideas classified so far)
- [x] 2. Existing website keyword audit — 19 pre-existing articles catalogued in .softgen/seo-keyword-audit.md
- [ ] 3. Master keyword tracking database — article_keywords table exists but has 0 rows (verified)
- [ ] 4. Additional independent keyword research — no external keyword tool access
- [ ] 5. Open Graph metadata — only 3 of 8 new articles have og_title/og_description/og_image/twitter_* (verified via query)
- [x] 6. Featured image alt text — all 8 new articles confirmed to have featured_image_alt set (verified via query)
- [ ] 7. Image compression and optimization — not performed, raw generated PNGs
- [ ] 8. Supporting educational illustrations — 0 exist beyond the 8 featured images
- [ ] 9. Article fact-checking — no second-party review performed
- [ ] 10. Authoritative source verification — only IC3.gov cited in places, no systematic citation list
- [ ] 11. Internal link tracking — Investment Fraud cluster has 3 tracked rows; AI cluster has 0 tracked rows despite embedded HTML links existing
- [ ] 12. Stale draft publication dates — 5 of 8 articles have non-null publish_date despite status='draft' (verified via query; does not cause public exposure since status gates visibility, but needs cleanup)
- [ ] 13. Administrative article preview — confirmed not implemented anywhere in the codebase (search_files verified)
- [ ] 14. Mobile responsiveness testing — not performed
- [ ] 15. Accessibility testing — not performed
- [ ] 16. Website performance testing (Core Web Vitals) — not performed
- [ ] 17. Business identity and affiliation verification — blocked, outside agent capability, requires user documentation
- [ ] 18. Deployment status confirmation — unknown, requires user to check Vercel/Publish panel directly

## Acceptance
Every item above shows verified evidence of completion (query result, file content, or test output), OR has been explicitly descoped by the user as out of scope for this project.