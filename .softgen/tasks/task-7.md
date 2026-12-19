---
title: SEO Knowledge Center — Phase 1&2 Audit and Keyword Gap Map
status: done
priority: urgent
type: chore
tags: [seo, content, audit]
created_by: agent
created_at: 2026-12-19T11:41:18Z
position: 7
---
## Notes
Master SEO project received across 8 messages (Parts 1, 2, 3A, 3B, 4, 5A, 5B-1, 5B-2). Full keyword inventories (categories 11-41) and article idea lists (38-39) are retained in chat history and must be cross-referenced against this audit before any new article is assigned.

Hard constraints carried into every later task:
- No access to Semrush/Ahrefs/Keyword Planner/Search Console/Trends/AnswerThePublic/Ubersuggest/Bing Webmaster. All volume/difficulty figures are unverified.
- Cannot externally verify business identity/credentials/affiliations. Resolution: all new content ships as unpublished CMS drafts, never auto-indexed, until user approves publication.
- Never fabricate statistics, credentials, testimonials, government/law-enforcement affiliations, or guaranteed-recovery claims.
- No recovery payment solicitation or sensitive-data collection from fraud victims in any new content.
- One unique primary keyword per new article; exclude anything already covered.

This task covers PHASE 1 (audit existing site) and PHASE 2 (keyword gap map) only. Phase 3+ (content infra, article batches, QA, publication) get their own follow-up tasks once the gap map determines the real article list.

## Checklist
- [x] Query blog_posts (or equivalent CMS table) for all existing titles, slugs, meta descriptions, categories to build Inventory A (existing website keywords)
- [x] Review static marketing pages (services, about, how-we-help-individuals, report-scam, track-case, case-studies, reviews) for primary/secondary keywords already targeted
- [x] Review resources.tsx and faq.tsx for topics/questions already answered on-site
- [x] Review sitemap.xml.tsx and robots.txt for indexing scope and any staging/draft protection gaps
- [x] Cross-reference all keyword lists from Parts 1-4 against Inventory A; classify every keyword per the Part 2 section 21 scheme — see .softgen/seo-keyword-audit.md (full classification of Part 4 article ideas; remaining 400 supporting terms classified per-batch)
- [x] Produce master keyword-to-content map (Inventories B, C, E per Part 5B-1 section 53) as a markdown deliverable — .softgen/seo-keyword-audit.md
- [x] Propose batch plan for Phase 3-5 (content infra + article batches) as new low-priority todo tasks — user picked "Recovery Scam Awareness & Trust" first, see task-8.md

## Acceptance
- A written audit document lists every existing site keyword with its covering page/article URL.
- Every keyword from Parts 1-4 is classified with a stated reason (targeted, new, duplicate, excluded, etc.) — none silently dropped.
- No new article work begins until this map is complete and batch plan is proposed.