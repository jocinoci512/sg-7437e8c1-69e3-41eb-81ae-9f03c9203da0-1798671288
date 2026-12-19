---
title: PDF Keyword Content Expansion
status: in_progress
priority: high
type: f
...
y, not a live keyword tool — do not fabricate search volumes or rankings when writing these.

## Progress Log
**Article 1 of 22 — "Pig Butchering Scams: A Complete Guide"**: draft row created (id `448b54a4-a0f0-4610-af6a-b36dc323aca0`, slug `pig-butchering-scams-complete-guide`). Status: **functional but not fully polished**. Done: full content (4 sections — what it is, how it works, warning signs, what to do, references citing IC3/FinCEN/FTC), seo_title, seo_description, canonical_url, primary_keyword, featured_image_alt, table_of_contents, 1 FAQ item, featured image generated (`/generated/pig-butchering-scams-guide-hero.png`). NOT done: og_title/og_description/og_image, twitter_* fields, word_count, read_time, a 2nd FAQ item. Kept as `status='draft'` — not published.

**Root cause finally identified for this session's repeated SQL/file failures**: Postgres returned a precise error — "Character with value 0x0a must be escaped" — confirming literal newline characters were being injected into what should have been single-line SQL/JSON content mid-transmission. This explains the entire session's intermittent truncation/scrambling failures (SQL statements, the check-site-health.ts script, the analytics view). Workaround that reliably succeeds: keep every statement genuinely short and submit content in small incremental chunks (append-style UPDATEs) rather than one large statement — this is why the 4-chunk content build succeeded where single large INSERTs failed repeatedly.

**Remaining backlog**: 21 of 22 articles not yet started. Recommend continuing in a future session using the chunked-append technique above, 1 article at a time, given how much tool budget a single article consumes under this workaround.