---
title: PDF article backlog
status: in_progress
priority: high
type: feature
tags: [blog, seo, content]
created_by: agent
created_at: 2026-12-19T16:17:22Z
position: 4
---
## Notes
Progress 2026-12-19: 8 complete drafts published (27 published total). 4 drafts are stubs of about 450 characters with no featured image and must be rebuilt before publishing: pig-butchering-scams-complete-guide, cryptocurrency-wallet-security-best-practices, telegram-whatsapp-crypto-scam-awareness, usdt-stablecoin-scams-security. Generated hero images already exist in public/generated for these topics. SQL writes truncate long statements; keep each statement single-line and short, and build JSON with jsonb_build_object.

Write remaining titles from PDF page 10 not already covered by existing posts. No SUPABASE_SERVICE_ROLE_KEY exists in .env.local, so a seed script cannot bypass RLS; write via execute_sql_query using short single-line statements (dollar-quoted content, one section per statement). Each article: 900–1400 words, H2 anchors, TOC, 3 FAQs, tags, category, SEO fields, hero image, references to official sources (FBI IC3, FTC, FinCEN). No recovery guarantees.

## Checklist
- [x] Publish the 8 complete drafts
- [ ] Rebuild the 4 stub drafts with full content and attach their existing hero images
- [ ] Map remaining PDF titles against published posts; list the gaps
- [ ] Write remaining gaps in batches and verify they render and appear in the sitemap

## Acceptance
- New articles are live at /blog/[slug] with images, TOC and FAQs, and listed in the sitemap.