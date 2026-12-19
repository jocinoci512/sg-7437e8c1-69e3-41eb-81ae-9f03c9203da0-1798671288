---
title: Admin role-based UI controls
status: in_progress
priority: high
type: feature
tags: [admin, auth, rbac]
created_by: agent
created_at: 2026-12-19T10:22:51Z
position: 5
---

## Notes
admin_users.role is constrained to super_admin / editor / viewer (admin_users_role_check). Added public.get_current_admin_role() SECURITY DEFINER SQL function (search_path locked, EXECUTE restricted to authenticated) returning the caller's role. authService.getAdminRole() wraps the RPC. AdminLayout now shows a role badge. admin/index.tsx gates UI by role: viewer = read-only (no edit/create/delete/upload), editor = can edit/create but not delete, super_admin = full access including Messages and Analytics tabs (hidden entirely for viewer/editor).

## Checklist
- [x] Add get_current_admin_role() SQL function with search_path and authenticated-only EXECUTE
- [x] Add authService.getAdminRole()
- [x] Add role badge to AdminLayout
- [ ] Gate admin/index.tsx controls (content edit, blog create/edit/delete/publish, media upload/delete, seo edit, Messages/Analytics tabs) by role
- [ ] Validate with check_for_errors

## Acceptance
- A viewer-role admin sees all CMS tabs except Messages/Analytics and cannot edit, create, delete, or upload anything.
- An editor-role admin can edit/create content but cannot delete blog posts or media, and cannot see Messages/Analytics.
- A super_admin sees and can do everything, including deletes and Messages/Analytics.