---
title: Dynamic blog post SEO metadata
status: in_progress
priority: high
type: feature
tags: [seo, blog]
created_by: agent
created_at: 2026-12-31T02:14:20Z
position: 34
---
## Notes
Use published Supabase blog fields for unique, server-rendered article metadata. Preserve canonical public URLs, never expose draft content in public article routes, and keep structured data aligned with visible content.
## Checklist
- [x] Inspect existing blog schema, article rendering, and metadata fields.
- [x] Render title, description, canonical, social image, and article metadata from the published Supabase row with safe fallbacks.
- [ ] Validate published and missing-article responses and project checks.
## Acceptance
Published article HTML contains its own Supabase-derived SEO tags; missing or unpublished posts do not render as public articles.