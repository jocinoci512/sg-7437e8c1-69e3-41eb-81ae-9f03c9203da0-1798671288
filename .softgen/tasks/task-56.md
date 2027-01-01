---
title: Additional educational resource links
status: in_progress
priority: medium
type: feature
tags: [homepage, education]
created_by: agent
created_at: 2027-01-01T21:20:00Z
position: 56
---

## Notes
Compact card/link grid pointing to existing reviewed pages only (no new articles, no duplicate content): prevention checklists, evidence preservation, account security, wallet protection, fraud terminology, protecting older relatives, recognizing fraudulent websites, avoiding recovery scams. Verify every href resolves to a real existing page before shipping.

## Checklist
- [ ] Confirm real existing target pages for all 8 topics (scam-help, glossary, scam-types slugs, faq)
- [ ] Create src/components/home/scam-awareness/AdditionalResourcesGrid.tsx
- [ ] Wire into src/pages/index.tsx additively

## Acceptance
- All 8 links resolve to real, existing pages with no 404s.