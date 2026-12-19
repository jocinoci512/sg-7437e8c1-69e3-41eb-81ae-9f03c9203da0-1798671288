---
title: Header Article Search
status: in_progress
priority: high
type: feature
tags: [search, header, blog]
created_by: agent
created_at: 2026-12-19T13:05:00Z
position: 10
---

## Notes
Add a search bar to the site header that lets visitors find existing blog articles by keyword. Must query Supabase `blog_posts` directly client-side and filter `status = 'published'` only — draft articles (including the two SEO content clusters built this session) must never appear in search results.

Search fields: match against `title`, `excerpt`, and `primary_keyword` (case-insensitive).

Desktop: inline expanding search input in the header. Mobile: search icon that opens the existing mobile menu's search field, or a dedicated row.

Keep Header.tsx edit minimal — extract the actual search UI/logic into its own component (Header.tsx is already 434 lines, over the 300-line guideline) under src/components/layout/.

## Checklist
- [ ] Create HeaderSearch.tsx: debounced (300ms) input, queries blog_posts (title/excerpt/primary_keyword ilike, status=published), limit 6 results
- [ ] Each result shows featured_image thumbnail, title, category; links to /blog/[slug]
- [ ] Empty-query state (hidden/collapsed), loading state, and "no results found" state
- [ ] "View all results" link at bottom of dropdown when there are matches, pointing to /blog with a search query param
- [ ] Close dropdown on outside click and Escape key
- [ ] Integrate into Header.tsx desktop nav (expanding icon-to-input pattern) and mobile menu
- [ ] If src/pages/blog/index.tsx does not already support a ?q= filter, add minimal support so "View all results" works correctly
- [ ] Run check_for_errors

## Acceptance
- Typing a keyword that matches a published article's title shows it in a dropdown within ~1 second, clicking it navigates to the article.
- Draft articles never appear in search results regardless of keyword match.
- Search works on both desktop and mobile header layouts.