---
title: Safety/evidence guide and manipulation tactics sections
status: in_progress
priority: high
type: feature
tags: [homepage, education]
created_by: agent
created_at: 2027-01-01T21:20:00Z
position: 54
---

## Notes
Two static educational panels, addition-only, no duplication of existing initial-response content already on homepage.
1) Immediate safety & evidence preservation guide: stop further payments, secure compromised accounts, contact financial institution, preserve records/communications, report through official channels, recognize follow-up recovery scams. Must add only genuinely new info beyond what already exists on the homepage initial-response section (check first).
2) Manipulation tactics section: urgency/fear, emotional manipulation, false authority, fake relationships, unrealistic promises, fabricated social proof, secrecy pressure, repeated money requests, AI impersonation. Short practical examples + independent verification tip per item.

## Checklist
- [ ] Review existing homepage initial-response section to avoid duplication
- [ ] Create src/data/safetySteps.ts and src/data/manipulationTactics.ts
- [ ] Create src/components/home/scam-awareness/SafetyEvidenceGuide.tsx
- [ ] Create src/components/home/scam-awareness/ManipulationTacticsSection.tsx
- [ ] Wire both into src/pages/index.tsx additively

## Acceptance
- Both sections appear on homepage with distinct content from the existing response guidance, each item has a practical example/tip.