---
title: Authorized draft preview page
status: in_progress
priority: high
type: feature
tags: [admin, blog, preview]
created_by: agent
created_at: 2026-12-31T02:14:20Z
position: 35
---
## Notes
Render current draft content directly from Supabase without publishing it. Reuse existing admin authentication and authorization; preview must not be indexed or cached publicly.
## Checklist
- [x] Inspect existing preview route, Supabase policies, admin content editor, and preview rendering.
- [x] Show live draft content and a usable preview link only to authorized admins.
- [ ] Confirm draft preview remains private and noindex; run project checks.
## Acceptance
An authorized admin can preview the latest saved draft while unauthenticated visitors cannot see it.