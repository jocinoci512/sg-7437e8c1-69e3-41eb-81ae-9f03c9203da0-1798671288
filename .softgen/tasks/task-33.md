---
title: Automatic sitemap refresh
status: in_progress
priority: high
type: feature
tags: [seo, sitemap, scheduling]
created_by: agent
created_at: 2026-12-31T02:09:27Z
position: 33
---
## Notes
The user wants the sitemap to regenerate automatically when content changes. Inspect existing sitemap generation, CMS mutations, deployment scheduling, and caching before implementing; do not introduce a redundant cron if the route is already generated on each request. Preserve only public published URLs and accurate modification dates.
## Checklist
- [ ] Inspect sitemap route, content updates and scheduling configuration.
- [ ] Implement the smallest reliable automatic refresh mechanism appropriate to the existing architecture.
- [ ] Validate newly published or edited content appears without a deployment and run project checks.
## Acceptance
- Sitemap reflects published content changes automatically without manual rebuilding.
- Existing daily health monitor continues to work.