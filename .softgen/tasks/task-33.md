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
The user wants the sitemap to regenerate automatically when content changes. The sitemap uses getServerSideProps and reads published blog posts from Supabase on each uncached request. Its previous s-maxage=3600, stale-while-revalidate=86400 header could serve older XML. The existing GitHub Actions daily site-health cron already requests /sitemap.xml; make this refresh explicit rather than introducing a duplicate scheduled service. Preserve only public published URLs and accurate modification dates.
## Checklist
- [x] Inspect sitemap route, content updates and scheduling configuration.
- [ ] Implement the smallest reliable automatic refresh mechanism appropriate to the existing architecture.
- [ ] Validate newly published or edited content appears without a deployment and run project checks.
## Acceptance
- Sitemap reflects published content changes automatically without manual rebuilding.
- Existing daily health monitor continues to work.