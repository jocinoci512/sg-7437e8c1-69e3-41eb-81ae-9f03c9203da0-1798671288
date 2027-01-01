---
title: Report a new scam type form
status: done
priority: medium
type: feature
tags: [forms, supabase, admin]
created_by: agent
created_at: 2027-01-01T21:06:00Z
position: 52
---

## Notes
Standalone form distinct from /report-scam (victim case reporting) and /contact (general inquiries). Lets visitors suggest a scam pattern not yet covered on /scam-types. Submissions go to scam_type_submissions table, reviewed via a new admin RecordManager tab.

## Checklist
- [x] Create scam_type_submissions table with RLS (public insert, admin manage)
- [x] Create src/pages/report-new-scam-type.tsx with validated form and success state
- [x] Add admin "Scam Reports" tab using RecordManager with status workflow
- [x] Link from /scam-types page

## Acceptance
- Visiting /report-new-scam-type and submitting a valid entry shows a confirmation and creates a row visible in the admin Scam Reports tab.