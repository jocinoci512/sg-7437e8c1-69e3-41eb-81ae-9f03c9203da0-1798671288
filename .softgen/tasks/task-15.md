---
title: Indexability and technical SEO
status: done
priority: urgent
type: chore
tags: [seo, indexing, sitemap]
created_by: agent
created_at: 2026-12-19T16:17:22Z
position: 1
---
## Notes
User wants to resubmit the whole site to Google. Domain: https://cipherstracers.com. Verified: /sitemap.xml returns 200 with 40 URLs (13 static + 27 published posts). Missing posts return a real 404. /track-case (noindex) removed from sitemap. Geist stylesheet and @CipherTrace twitter handle removed from _document.tsx. Footer links to non-existent /privacy and /terms removed until real legal pages exist.

## Checklist
- [x] Audit every public page for title, meta description, canonical, and accidental noindex
- [x] Add new pages (/glossary, /scam-types) and any missing public pages to sitemap.xml.tsx
- [x] Use real lastmod dates for blog posts and stable dates for static pages
- [x] Confirm robots.txt allows public pages and blocks /admin and /api
- [x] Add BreadcrumbList / Article / DefinedTermSet JSON-LD where relevant
- [x] Verify /sitemap.xml returns valid XML with all URLs

## Acceptance
- /sitemap.xml lists every public page and every published article.
- No public page carries noindex or a canonical pointing elsewhere.