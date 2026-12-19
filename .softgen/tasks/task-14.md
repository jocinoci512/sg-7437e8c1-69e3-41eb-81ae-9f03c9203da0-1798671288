---
title: Homepage professional redesign
status: in_progress
priority: urgent
type: feature
tags: [homepage, design, credibility]
created_by: agent
created_at: 2026-12-19T15:51:05Z
position: 14
---

## Notes
User feedback: the homepage does not look professional and needs a proper redesign, not section patches. Keep the brand palette from the project brief (royal blue primary, crimson accent reserved for alerts/scam signals, slate neutrals). Direction: forensic case-file / ledger aesthetic — strong typographic hierarchy, monospace for addresses and hashes, sharp edges, deliberate whitespace. Signature element: a traced-transaction visual in the hero showing a fund path hop by hop. No fabricated statistics, certifications, testimonials, or recovery guarantees. Real routes only: /report-scam, /blog, /contact, /services, /track-case. Latest guides section keeps pulling real published posts via getStaticProps.

## Checklist
- [x] Replace unsupported trust claims in TrustSignals with practical next steps and working links
- [ ] Hero: clear headline, short subcopy, primary CTA to /report-scam, secondary to /blog, traced-transaction visual with staggered reveal
- [ ] Process section: 3-4 numbered steps of how a case is reviewed, plain language
- [ ] Services section: concise rows for individuals vs businesses with links to /services
- [ ] Latest guides section restyled to match (real published posts, shimmer images)
- [ ] Closing CTA band with report link and safety reminder (never share seed phrases)
- [ ] Remove generic gradient page background; consistent section rhythm and spacing
- [ ] Validate lint, TypeScript, and build

## Acceptance
- A first-time visitor can tell within seconds what the site does and how to start a report.
- Every homepage link leads to an existing page; no unverifiable claims appear.
- The page renders without errors on mobile and desktop.