---
title: Security and content safety review
status: todo
priority: high
type: bug
tags: [security, privacy, editorial]
created_by: agent
created_at: 2026-12-31T19:41:16Z
position: 42
---
## Notes
Review auth, RLS, draft/privacy boundaries, sanitization, sensitive form prompts and unsupported affiliations or recovery claims from handoff. Do not expose or mutate real customer records.
## Checklist
- [ ] Inspect auth boundaries, RLS policies and public exposure paths.
- [ ] Review actionable form and content claims; correct verified hazards without inventing credentials or authority.
- [ ] Validate privacy and consumer-safety regressions.
## Acceptance
No confirmed private draft/customer leakage or prohibited sensitive-data prompts remain in reviewed paths.