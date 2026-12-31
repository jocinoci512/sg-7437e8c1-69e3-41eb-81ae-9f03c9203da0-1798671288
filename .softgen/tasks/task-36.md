---
title: Published post sitemap
status: in_progress
priority: high
type: feature
tags: [seo, sitemap, blog]
created_by: agent
created_at: 2026-12-31T02:19:44Z
position: 36
---
## Notes
The existing server-rendered /sitemap.xml route queries Supabase blog_posts filtered by status=published. The live schema confirms slug, updated_at and publish_date. A single Supabase query can be limited by the project's maximum returned rows, so paginate published slugs and escape XML instead of creating a duplicate static sitemap file. Keep the existing uncached response.
## Checklist
- [x] Inspect the existing sitemap, blog schema, and query behavior.
- [x] Correct any published-post coverage or XML issues found.
- [ ] Validate XML, published URL coverage, and project checks.
## Acceptance
The sitemap serves valid XML containing every published Supabase post and no drafts.