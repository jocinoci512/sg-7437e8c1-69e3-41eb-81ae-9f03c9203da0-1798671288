---
title: Admin dashboard access and status
status: in_progress
priority: urgent
type: bug
tags: [admin, authentication, dashboard]
created_by: agent
created_at: 2026-12-19T15:51:05Z
position: 13
---

## Notes
The admin page currently renders the CMS after any authenticated Supabase session, before confirming that get_current_admin_role returns an active admin role. The dashboard should distinguish role loading from denied access, and show useful published/draft status without promising features that are not connected. Do not change existing RLS or authentication providers. Private workflows cannot be fully verified without an authorized test account.

## Checklist
- [x] Gate CMS rendering and content loading on a confirmed admin role; provide a clear non-admin state.
- [ ] Show a concise dashboard overview of available blog content and access level.
- [x] Validate TypeScript, lint, and build results.

## Acceptance
A signed-in non-admin cannot see the CMS; an authorized admin sees content status and existing management tools.