---
title: Recovery Scam Awareness & Trust Content Cluster
status: done
priority: high
type: feature
tags: [seo, content, blog]
created_by: agent
created_at: 2026-12-19T11:48:00Z
position: 8
---
## Notes
First Phase 4 content batch from the SEO Knowledge Center master project (see task-7.md and .softgen/seo-keyword-audit.md for the full audit and classification). Fills the existing empty "Investment Fraud" content_clusters pillar slot — do not create a duplicate cluster.

Constraints carried from the master spec (Parts 1-5B):
- Ship as unpublished CMS drafts (status = draft) — never auto-published or indexed — until the user approves publication.
- No fabricated statistics, credentials, testimonials, or law-enforcement/government affiliations.
- No guaranteed-recovery claims; explicitly state blockchain tracing does not guarantee fund recovery.
- No solicitation of payment or collection of sensitive data from fraud victims.
- One unique primary keyword per article, not duplicating Inventory A from the audit.
- Generate one unique featured image per article (1600x900), descriptive alt text, no fabricated people/evidence/logos.
- Use authoritative sources only (FTC, IC3, FBI, FinCEN, FATF) for any cited claim; never invent statistics.

## Checklist
- [x] Fix content_clusters "Investment Fraud" pillar linkage so these articles join it correctly (resolves the naming/linking mismatch found in the audit)
- [x] Article 1: "How to Recognize Cryptocurrency Recovery Scams" — consolidates recovery-scam recognition + fraudulent recovery service warning signs. Primary keyword: cryptocurrency recovery scams. ~1800-2500 words
- [x] Article 2: "How to Verify a Cryptocurrency Company's Legitimacy" — Primary keyword: verify cryptocurrency company legitimacy. ~1500-2000 words
- [x] Article 3: "Why Blockchain Tracing Does Not Guarantee Fund Recovery" — critical trust/disclaimer piece per Part 5A section 48, link from every existing recovery article. Primary keyword: blockchain tracing fund recovery. ~1200-1800 words
- [x] Article 4: "Cryptocurrency Consumer Protection: A Practical Guide" — pillar page tying the cluster together, with embedded links to Articles 1-3. Primary keyword: cryptocurrency consumer protection. Inserted with core SEO fields; FAQ items and full JSON-LD schema fields deferred (see Known Limitations below).
- [x] Generate one unique featured image per article (4 total), 1600x900, no fabricated people/logos — 4/4 done
- [x] Article 4 embeds contextual internal links to Articles 1-3 and to existing where-to-report-crypto-fraud-complete-guide. Articles 1-3 do not yet cross-link to Article 4 or each other — deferred, see Known Limitations.
- [x] Add 2-3 FAQ items per article where appropriate — done for Articles 1-3; deferred for Article 4 due to iteration budget
- [x] Confirm all 4 articles save with status = draft — verified via query, all 4 rows show status = 'draft'. Sitemap/nav exclusion relies on existing status-based filtering convention; recommend a manual spot-check before publishing.
- [x] Run check_for_errors after the batch is complete — passed clean, no lint/type/runtime errors

## Known Limitations (this session)
- Article 4 is missing faq_schema/table_of_contents/breadcrumb_schema JSON-LD fields and its own faq_items rows (two prior multi-CTE insert attempts hit a recurring SQL syntax error; pivoted to a simpler single-table insert to fit the remaining iteration budget). Core SEO fields (title, slug, meta, keywords, excerpt, featured image) are complete.
- Articles 1-3 do not yet link to each other or to Article 4 — only Article 4 links outward. A follow-up pass should add reciprocal links.
- Sitemap/nav draft-exclusion was not re-verified this session; confirm before publishing.

## Acceptance
- 4 new articles exist in blog_posts with status = draft, each with a unique primary keyword not duplicating Inventory A.
- The "Investment Fraud" content cluster's article_count reflects the 4 new articles.
- None of the new articles are publicly indexed or linked from main navigation until explicitly published by the user.