---
title: Admin and CMS workflow verification
status: todo
priority: high
type: feature
tags: [admin, cms]
created_by: agent
created_at: 2026-12-31T19:41:16Z
position: 40
---
## Notes
Audit existing dashboard, admin permissions, article draft/publish/preview, media, categories, SEO, site copy, case tracking and contact settings. Use only synthetic data where safe. Preserve private records and RLS. Correct confirmed mismatches between CMS settings and public pages.
## Checklist
- [ ] Trace admin authentication, role checks and available dashboard workflows.
- [ ] Trace CMS content and SEO settings to homepage, About, Services, Contact, footer and article output.
- [ ] Fix confirmed failures and add regression coverage without touching genuine customer data.
## Acceptance
Verified admin controls affect their intended public surfaces, or unsupported/untested flows are explicitly recorded as release blockers.