---
title: Recovery Scam Awareness & Trust Content Cluster
status: in_progress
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
- [ ] Article 2: "How to Verify a Cryptocurrency Company's Legitimacy" — Primary keyword: verify cryptocurrency company legitimacy. ~1500-2000 words
- [x] Article 3: "Why Blockchain Tracing Does Not Guarantee Fund Recovery" — critical trust/disclaimer piece per Part 5A section 48, link from every existing recovery article. Primary keyword: blockchain tracing fund recovery. ~1200-1800 words
- [ ] Article 4: "Cryptocurrency Consumer Protection: A Practical Guide" — pillar page tying the cluster together. Primary keyword: cryptocurrency consumer protection. ~2000-3000 words
- [ ] Generate one unique featured image per article (4 total), 1600x900, no fabricated people/logos — 2/4 done (Articles 1, 3)
- [ ] Add contextual internal links between the 4 new articles and to existing report-scam, track-case, where-to-report-crypto-fraud-complete-guide pages
- [ ] Add 2-3 FAQ items per article where appropriate (faq_schema / FAQPage structured data) — done for Articles 1, 3
- [ ] Confirm all 4 articles save with status = draft, excluded from sitemap.xml.tsx query and not linked from Header/Footer nav
- [ ] Run check_for_errors after the batch is complete

## Acceptance
- 4 new articles exist in blog_posts with status = draft, each with a unique primary keyword not duplicating Inventory A.
- The "Investment Fraud" content cluster's article_count reflects the 4 new articles.
- None of the new articles are publicly indexed or linked from main navigation until explicitly published by the user.