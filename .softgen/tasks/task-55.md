---
title: Global fraud reporting directory
status: in_progress
priority: high
type: feature
tags: [homepage, education, international]
created_by: agent
created_at: 2027-01-01T21:20:00Z
position: 55
---

## Notes
Searchable country selector linking to verified official reporting resources (government/regulator/cybercrime portal), clearly labeled as independent public resources, not Cipher Trace partners. Covers US, UK, Canada, Australia, New Zealand, Germany, France, Netherlands, Spain, Italy, Switzerland, India, Singapore, South Africa, UAE, plus a generic "other countries" fallback. Direct outbound links only, no data submitted to Cipher Trace.

## Checklist
- [ ] Create src/data/globalReportingDirectory.ts with verified official URLs per country
- [ ] Create src/components/home/scam-awareness/GlobalReportingDirectory.tsx: search/select UI, outbound links, disclaimer
- [ ] Wire into src/pages/index.tsx additively

## Acceptance
- Visitor can search/select a country and reach the real official reporting page in a new tab; disclaimer is visible.