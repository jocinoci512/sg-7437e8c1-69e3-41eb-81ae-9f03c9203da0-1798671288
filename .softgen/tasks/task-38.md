---
title: Blog post social and search metadata
status: in_progress
priority: high
type: feature
tags: [seo, blog, social]
created_by: agent
created_at: 2026-12-31T02:34:40Z
position: 38
---
## Notes
Audit the existing Supabase-powered published post page and shared SEO metadata for correctness, canonical safety, image fallbacks and social previews. Drafts must remain private and noindex.
## Checklist
- [x] Inspect published post SEO rendering and schema-backed fields.
- [x] Verify Supabase post metadata, canonical and image fallback handling; no further change required.
- [x] Validate rendered tags, missing-post behavior and project checks.
## Acceptance
Published articles render Supabase-derived metadata and valid social image references without exposing drafts.