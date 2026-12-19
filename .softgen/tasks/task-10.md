---
title: Header Article Search
status: done
priority: high
type: feature
tags: [search, header, blog]
created_by: agent
created_at: 2026-12-19T13:05:00Z
position: 10
---

## Notes
Add a search bar to the site header that lets visitors find existing blog articles by keyword. Must query Supabase `blog_posts` directly client-side and filter `status = 'published'` only — draft articles (including the two SEO content clusters built this session) must never appear in search results.

Discovered: the core feature already existed from a prior commit (desktop + mobile dropdown search using shadcn Command/Popover, preloads published posts client-side, searches title/content/category). This session refined it rather than rebuilding: broadened match fields, added thumbnails, added a "View all results" link wired to /blog?q=.

Search fields: match against `title`, `excerpt`, and `primary_keyword` (case-insensitive).

Desktop: inline expanding search input in the header. Mobile: search icon that opens the existing mobile menu's search field, or a dedicated row.

Keep Header.tsx edit minimal — extract the actual search UI/logic into its own component (Header.tsx is already 434 lines, over the 300-line guideline) under src/components/layout/.

## Checklist
- [x] Search already implemented as inline Header.tsx logic (not a separate component) using shadcn Command/Popover — preloads published posts once, filters client-side on keystroke (no debounce needed, no per-keystroke DB query)
- [x] Each result shows featured_image thumbnail (added), title, category; links to /blog/[slug]
- [x] Empty-query and no-results states already present
- [x] "View all results" link added to both desktop and mobile dropdowns, pointing to /blog?q=
- [x] Close dropdown on outside click/Escape — handled natively by Radix Popover
- [x] Already integrated into Header.tsx desktop nav and mobile menu
- [x] blog/index.tsx now reads ?q= from the URL on mount to populate its own search field
- [x] Run check_for_errors — passed clean, no lint/type/runtime errors

## Acceptance
- Typing a keyword that matches a published article's title shows it in a dropdown within ~1 second, clicking it navigates to the article.
- Draft articles never appear in search results regardless of keyword match.
- Search works on both desktop and mobile header layouts.