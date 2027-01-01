---
title: Homepage case metrics and trust badges
status: in_progress
priority: high
type: feature
tags: [homepage, trust, metrics]
created_by: agent
created_at: 2027-01-01T20:12:00Z
position: 1
---

## Notes
Owner chose to display their own verified case figures. Figures not yet supplied; component must render nothing until real values exist — no placeholder or invented numbers. Each figure carries a period and a source note ("how we count"). Trust badges must only state verifiable practices (no seed-phrase requests, TLS in transit, official reporting referrals, no recovery guarantees) — no certification logos, partner marks or affiliations. Follow design brief: forensic case-file style, IBM Plex Sans/Mono, ink band, thin borders, sharp radius, primary blue accent.

## Checklist
- [x] Create src/lib/caseMetrics.ts: typed figures (people helped, countries, optional funds returned) with value, label, period, source; null until owner supplies data
- [x] Create CaseMetrics component: responsive 1/2/3-column ledger strip with mono labels, count-up on view, "how we count" footnote; hidden when no values
- [x] Create TrustBadges component: 4-5 practice badges with icons and one-line explanations, placed directly above the homepage footer
- [x] Add both to src/pages/index.tsx without changing existing sections

## Acceptance
- Trust badge band appears above the footer on mobile, tablet and desktop.
- Metrics section appears only after real figures are entered, each with its period and source.