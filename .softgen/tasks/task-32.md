---
title: Daily sitemap and link health monitor
status: in_progress
priority: high
type: feature
tags: [seo, monitoring]
created_by: agent
created_at: 2026-12-31T02:07:07Z
position: 32
---
## Notes
Monitor the published Cipher Trace site daily without requiring database credentials. Inspect existing scripts before implementing. Check sitemap availability and XML URL entries, verify listed pages and their internal links, and make failures visible through a scheduled job and local command. Avoid crawling external websites or private routes.
## Checklist
- [ ] Review existing URL and site-health scripts and package commands.
- [ ] Add a bounded sitemap and internal-link monitor with clear failure reporting and nonzero exit status.
- [ ] Schedule the monitor daily and provide a manual invocation.
- [ ] Validate success and failure paths and run project checks.
## Acceptance
- A daily scheduled job checks the public sitemap and internal links and exposes broken URLs in its output.
- The same check runs locally and exits nonzero for unhealthy sitemap or broken links.