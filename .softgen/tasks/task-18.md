---
title: PDF article backlog
status: todo
priority: high
type: feature
tags: [blog, seo, content]
created_by: agent
created_at: 2026-12-19T16:17:22Z
position: 4
---
## Notes
Write remaining titles from PDF page 10 not already covered by existing posts. Load via a server-side seed script (scripts/) reading article data files and using the service role key from env — avoids the SQL truncation issue. Each article: 900–1400 words, H2 anchors, TOC, 3 FAQs, tags, category, SEO fields, generated hero image, references to official sources (FBI IC3, FTC, Action Fraud, FinCEN). No recovery guarantees.

## Checklist
- [ ] Map PDF titles against existing posts; list the gaps
- [ ] Build scripts/seed-articles.ts (upsert by slug, published status)
- [ ] Write article batch 1 (3–4 highest-priority gaps)
- [ ] Generate hero images for the batch
- [ ] Run seed script and verify posts render and appear in sitemap
- [ ] Continue remaining gaps in later batches

## Acceptance
- New articles are live at /blog/[slug] with images, TOC and FAQs, and listed in the sitemap.