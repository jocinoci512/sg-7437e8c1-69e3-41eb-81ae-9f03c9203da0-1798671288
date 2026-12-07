---
title: Admin Dashboard Security Upgrade
status: in_progress
priority: urgent
type: bug
tags: [admin, auth, security, messages]
created_by: agent
created_at: 2026-12-07T00:32:39Z
position: 4
---
## Notes
Admin dashboard at /admin used a hardcoded client-side password check ("admin"/"cipheradmin2024" visible in bundled JS source - src/pages/admin/index.tsx). No real authentication. Additionally, contact form submissions (contact.tsx, report-scam.tsx) only go to Web3Forms email - never stored in Supabase, so the Messages tab (which also wasn't wired into the dashboard UI) had nothing real to show.

Fix: migrate admin login to real Supabase Auth (authService.ts already exists and is unused by admin). Add contact_messages table with RLS (public insert, authenticated-only select) and wire Contact/Report-Scam forms to save submissions there in addition to the existing Web3Forms email. Wire MessagesSection into the dashboard tabs. Replace fully-fake AnalyticsSection numbers with real counts where feasible (blog post count, message count).

## Checklist
- [x] Create contact_messages table + RLS (public insert, authenticated select only)
- [x] Create cmsMessagesService.ts for fetching/updating messages
- [x] Replace hardcoded admin login with Supabase Auth sign-in (+ first-time account creation)
- [x] Wire MessagesSection into admin dashboard tabs with real Supabase data
- [ ] Wire contact.tsx to also save submission to contact_messages table
- [ ] Wire report-scam.tsx to also save submission to contact_messages table
- [ ] Replace fake Analytics numbers with real counts (blog posts, messages) where feasible
- [ ] check_for_errors and confirm clean

## Acceptance
- Admin can log in at /admin with a real Supabase Auth email/password (no hardcoded credentials in source)
- Messages tab in dashboard shows real contact form and report-scam submissions
- Analytics tab reflects real blog post and message counts, not entirely fabricated numbers