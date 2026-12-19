---
title: Indexability and technical SEO
status: in_progress
priority: urgent
type: chore
tags: [seo, indexing, sitemap]
created_by: agent
created_at: 2026-12-19T16:17:22Z
position: 1
---
## Notes
User wants to resubmit the whole site to Google. Make every public page crawlable and self-describing. Indexing itself is Google's decision; our job is a clean, complete sitemap and correct on-page signals. Domain: https://cipherstracers.com. Do not reintroduce unverifiable claims or links to CipherTrace (Mastercard) accounts.

## Checklist
- [ ] Audit every public page for title, meta description, canonical, and accidental noindex
- [ ] Add new pages (/glossary, /scam-types) and any missing public pages to sitemap.xml.tsx
- [ ] Use real lastmod dates for blog posts and stable dates for static pages
- [ ] Confirm robots.txt allows public pages and blocks /admin and /api
- [ ] Add BreadcrumbList / Article / DefinedTermSet JSON-LD where relevant
- [ ] Verify /sitemap.xml returns valid XML with all URLs

## Acceptance
- /sitemap.xml lists every public page and every published article.
- No public page carries noindex or a canonical pointing elsewhere.