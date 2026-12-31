---
title: Automatic sitemap refresh
status: done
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
- [x] Implement the smallest reliable automatic refresh mechanism appropriate to the existing architecture.
- [x] Verify uncached HTTP 200 XML response and run monitor tests and project checks; a real content mutation was not performed.
## Acceptance
- Sitemap reflects published content changes automatically without manual rebuilding.
- Existing daily health monitor continues to work.