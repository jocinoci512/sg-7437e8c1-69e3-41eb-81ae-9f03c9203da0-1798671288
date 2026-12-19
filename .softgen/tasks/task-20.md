---
title: Scam keyword expansion
status: in_progress
priority: high
type: feature
tags: [seo, keywords, content]
created_by: agent
created_at: 2026-12-19T17:20:00Z
position: 20
---

## Notes
Source: public/Scam_chips.txt (454 phrases). Coverage script scripts/keyword-coverage.mjs found 91 covered, 363 missing against all 40 sitemap pages. User rules: add only, never remove keywords. News outlets = cite real news coverage and official sources as references (no "as featured in" claims). Service keywords (fund recovery, chargeback assistance, asset freezing, litigation support, expert witness, forensic accounting) = educational explainers only, never claimed as Cipher Trace services. No fabricated statistics; statistics must cite FBI IC3 or FTC. Every external link must be verified to exist before use.

## Checklist
- [ ] Gather verified news and official source URLs
- [ ] Glossary: add ~70 terms incl. new "Recovery & legal" category (chargebacks, asset freezing orders, restitution, expert witness, OSINT, BEC, smishing/vishing/quishing, APP fraud)
- [ ] Scam types: add 10 categories (bank and payment, phishing and fake websites, tech support, social media, job, business and BEC, identity theft, government and celebrity impersonation, shopping and delivery, prize/charity/rental/travel)
- [ ] Scam types: extend aliases on existing 12 with missing variants; add cited sources to every entry
- [ ] /scam-help page: 45 question keywords as headings with answers, scam checker tools, IC3/FTC statistics, scams to watch in 2027, FAQPage JSON-LD
- [ ] Add /scam-help to sitemap, header search and footer
- [ ] Re-run keyword coverage and close remaining gaps

## Acceptance
- Re-running scripts/keyword-coverage.mjs shows the large majority of Scam_chips.txt phrases present on live pages.
- Every cited source link opens a real page.