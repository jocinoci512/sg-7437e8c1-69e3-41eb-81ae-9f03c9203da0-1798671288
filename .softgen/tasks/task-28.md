---
title: Indexing and crawlability corrections
status: in_progress
priority: high
type: bug
tags: [seo, indexing]
created_by: agent
created_at: 2026-12-31T01:40:45Z
position: 28
---
## Notes
Audit current live sitemap, robots directives, canonical domain, HTTP responses, public/private route boundaries, dynamic article routing, and historical Search Console findings. Preserve intentional exclusions. Do not request indexing.
## Checklist
- [ ] Compare live crawl signals with local sitemap, robots, canonical and route code.
- [ ] Correct confirmed indexing defects, including missing article HTTP status and inaccurate sitemap dates.
- [ ] Verify public URLs and intentional noindex exclusions with build and route checks.
## Acceptance
- Missing articles return HTTP 404; private routes are not promoted for indexing; sitemap lists only eligible URLs.