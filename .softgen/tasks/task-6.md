---
title: Admin audit log
status: in_progress
priority: high
type: feature
tags: [admin, audit, rbac]
created_by: agent
created_at: 2026-12-19T10:40:00Z
position: 6
---

## Notes
Track actions performed by admin users (super_admin/editor/viewer) for accountability. Every mutating action in the CMS dashboard (content edit, blog create/update/delete/publish, media upload/delete, SEO edit) writes an audit_logs row via a SECURITY DEFINER RPC (log_admin_action) so admins never need direct INSERT access to the table. Only super_admin can read the audit trail (new "Audit Log" tab, visible only to super_admin).

## Checklist
- [x] Create audit_logs table (admin_id, admin_email, admin_role, action, entity_type, entity_id, details jsonb, created_at) with indexes
- [x] RLS: SELECT restricted to super_admin only, no direct client INSERT
- [x] log_admin_action() SECURITY DEFINER RPC with locked search_path, EXECUTE restricted to authenticated
- [x] cmsAuditService.ts: logAction() + getAuditLogs()
- [x] AuditLogSection.tsx: super_admin-only tab listing actor, role, action, entity, timestamp
- [x] Wire logAction() calls into content/blog/media/seo mutations in admin/index.tsx
- [x] Validate with check_for_errors

## Acceptance
- Editing content, creating/publishing/deleting a blog post, uploading/deleting media, and editing SEO each create a visible audit_logs row.
- Only super_admin sees the Audit Log tab; editor/viewer do not.