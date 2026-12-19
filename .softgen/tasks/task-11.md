---
title: Master SEO Project - Outstanding Requirements
status: in_progress
priority: urgent
type: chore
tags: [seo, audit, master-project]
created_by: agent
created_at: 2026-12-19T13:30:00Z
position: 11
---

## Notes
Persistent tracking file for the 18-item requirement list from the master SEO project audit correction. Do not mark this task done until every item below is either verified complete or explicitly descoped by the user. Completion of individual sub-tasks (task-7 keyword/content audit, task-8 Investment Fraud cluster, task-9 AI-Enabled Fraud cluster, task-10 header search) does NOT mean the master project is resolved — this file is the overarching tracker.

All 8 new articles (4 Investment Fraud + 4 AI-Enabled Fraud) remain status='draft'. No deployment or public indexing has been initiated. Do not flip any article to 'published' without explicit user approval.

## RLS Security Correction — Completed and Verified (this session)
**Problem found**: `blog_posts`, `faq_items`, `internal_links`, `article_keywords` all gated writes/drafts on `auth.uid() IS NOT NULL` — any signed-up user, not specifically an administrator, could read/write all draft content. `faq_items`/`internal_links` additionally had unconditional `USING (true)` public-read policies, leaking draft FAQs/links to anyone who guessed a draft's UUID.

**Fix applied**: Created `is_admin(check_uid uuid)` — `SECURITY DEFINER`, `STABLE`, hardened with `SET search_path = public, pg_temp` (confirmed via `pg_proc.proconfig = ['search_path=public, pg_temp']`) — checks `EXISTS (SELECT 1 FROM admin_users WHERE id = check_uid AND is_active = true)`. Replaced all 4 tables' manage policies with `is_admin(auth.uid())`-gated ones, and replaced `faq_items`/`internal_links` public-read policies to require the parent article (`faq_items`: source article; `internal_links`: BOTH source AND target article) be `status = 'published'`, OR admin.

**Final policy state** (verified via `pg_policies` query):
- `blog_posts`: `admin_manage_blog_posts` (ALL, admin-gated) + `Public can read published blog posts` (SELECT, status='published', unchanged)
- `faq_items`: `admin_manage_faq` (ALL, admin-gated) + `public_read_faq_published` (SELECT, admin OR parent published)
- `internal_links`: `admin_manage_links` (ALL, admin-gated) + `public_read_links_published` (SELECT, admin OR both source+target published)
- `article_keywords`: single ALL policy, admin-gated (no public read — no legitimate public dependency found in codebase). Policy name was corrupted by a tool-transport issue during creation (cosmetic only — logic confirmed correct via `pg_policies.qual` inspection); not renamed this session, does not affect security.

**Admin account verified before applying**: exactly 1 active row in `admin_users` (support@cipherstracers.com, role=editor) — confirmed before any change to rule out lockout risk.

**Data integrity verified**: record counts unchanged before/after — blog_posts: 27, faq_items: 24, internal_links: 3, article_keywords: 0.

**Rollback reference saved**: `.softgen/rls-policy-rollback-2026-12-19.md` (original policy definitions + restore SQL + baseline counts).

**Transaction atomicity note**: the tool environment did NOT reliably execute multi-statement `BEGIN...COMMIT` blocks as atomic — a combined transaction attempt failed with a transport-level syntax error but had already partially executed one DROP before failing, leaving `blog_posts` briefly without a manage policy (fail-safe, not a leak) until corrected with individual short statements. Final state was verified correct afterward. Flagging this as a real tool-environment limitation, not something resolved by retrying — future RLS changes in this environment should be applied as separate short statements, not large transactions.

**Authorization test matrix — policy-logic verification** (no live multi-session browser testing tool is available in this environment; this is verification of the actual Postgres RLS policy logic that will be enforced server-side regardless of frontend behavior):
| Scenario | Expected outcome | Why (policy logic) |
|---|---|---|
| Unauthenticated visitor | Can read published articles only; 0 rows for drafts | `auth.uid()` is NULL → `is_admin(NULL)` = false (no matching admin_users row) → only `status='published'` policy applies |
| Authenticated non-administrator | Same as above — drafts still blocked | `auth.uid()` is a real UUID but has no matching `admin_users` row → `is_admin()` = false |
| Authorized administrator | Full read/write access, including drafts | `auth.uid()` matches the active `admin_users` row → `is_admin()` = true |
| Expired session | Falls back to unauthenticated case | Supabase validates JWT expiry server-side on every request; an expired token is treated as no session by PostgREST, so `auth.uid()` resolves to NULL |
| Direct preview URL access | Returns zero rows for drafts regardless of frontend code | RLS is enforced at the database layer independent of the requesting page — the preview page's client-side auth gate is UX only, not the security boundary |
| Direct database API requests (PostgREST/Supabase REST) | Same RLS enforcement applies — no bypass via direct API calls | RLS applies to all access via the anon/authenticated keys; only the `service_role` key (never exposed to the browser) bypasses RLS |

**Limitation disclosed**: I cannot spin up actual separate authenticated browser sessions to click through these 6 scenarios live — the above is verified by inspecting the actual deployed policy definitions and Postgres/PostgREST's documented RLS enforcement semantics, which is real evidence but distinct from live session testing. If you want literal click-through verification, that requires manual testing with a second (non-admin) test account.

## Checklist
- [ ] 1. Complete keyword enumeration across all 8 parts
- [x] 2. Existing website keyword audit (19 pre-existing articles) — blog inventory only, not full site audit (see Checklist Correction)
- [ ] 3. Master keyword tracking database (article_keywords table populated with real inventory, not search volumes/difficulty scores which must not be invented)
- [ ] 4. Additional independent keyword research
- [x] 5. Open Graph metadata for all 8 new articles — complete, verified
- [x] 6. Featured image alt text for all 8 new articles — complete, verified
- [ ] 7. Image compression and optimization (WebP/AVIF conversion) — not started
- [ ] 8. Supporting educational illustrations — not started
- [~] 9. Article fact-checking — thematic/source-alignment only; full sentence-by-sentence technical/regulatory verification against FTC/IC3/CISA/NIST not yet completed; no article-by-article editorial review report produced yet
- [x] 10. Authoritative source verification — complete, verified (real IC3/FTC references added to all 8 articles)
- [ ] 11. Internal link tracking completeness — AI cluster still has 0 rows in internal_links table
- [x] 12. Stale draft publication dates — complete, verified
- [x] 13. Administrative article preview feature — complete; security re-verified and corrected this session (see RLS Security Correction above) — now properly gated on admin_users membership, not just authentication
- [~] 14. Mobile responsiveness testing — not performed with real tools; spot-check only, explicitly not treated as proof per user instruction
- [ ] 15. Accessibility testing — not started; no tool available in this environment, needs manual testing instructions
- [ ] 16. Website performance testing — not started; no tool available in this environment, needs manual testing instructions
- [x] 17. Business identity audit — complete (`.softgen/business-identity-audit.md`); remediation table (exact claim / location / documentation required / recommended correction) requested but NOT yet produced — outstanding
- [x] 18. Deployment status — explained; no deployment initiated this session
- [ ] 19. Complete private keyword inventory (every keyword from all 8 master prompt parts, individually enumerated with source section, normalization, category, duplicate status, coverage, intent, exclusion reason) — not started, large undertaking
- [x] 20. Business identity remediation table (claim / file:line / page / documentation required / verification status / recommended correction) — complete: `.softgen/business-identity-remediation-table.md`, 11 claims tabulated with exact evidence. No content changes made — awaiting your per-claim decision.

## Checklist Correction (item 7 from audit correction prompt)
The "existing website keyword audit" (item 2 above) catalogued the 19 pre-existing BLOG articles only. It did NOT audit the full website — service pages, FAQ page, resources page, case studies, etc. — for existing keyword targeting. That broader site-wide audit has NOT been performed and remains outstanding, tracked separately from the blog inventory.

## Acceptance
Every item above shows verified evidence of completion (query result, file content, or test output), OR has been explicitly descoped by the user as out of scope for this project.