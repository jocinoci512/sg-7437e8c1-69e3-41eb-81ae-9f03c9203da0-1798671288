---
title: Interactive warning-sign checker and scam quiz
status: in_progress
priority: high
type: feature
tags: [homepage, interactive, education]
created_by: agent
created_at: 2027-01-01T21:20:00Z
position: 53
---

## Notes
Addition-only homepage features, no persistence, no case/sales workflow connection.
1) "Could This Be a Scam?" checklist: 10 warning signs (guaranteed profits, pressure to send money, password/seed phrase requests, unlock fees, unsolicited investment offers, suspicious payment instructions, remote access requests, unverifiable identity, unexpected crypto payment requests, threats/impersonation). Selecting signs shows matching prevention tips. Reset button. Disclaimer: educational only, cannot establish legitimacy. No data collected/stored/transmitted.
2) Scam awareness quiz: 8-10 MCQ questions across crypto, romance, investment, banking, phishing, AI impersonation, online shopping. Immediate explanation per answer, prevention tip, end summary, restart option. No data stored.

## Checklist
- [ ] Create src/data/warningSignsChecker.ts: 10 signs with id, label, tip, category
- [ ] Create src/components/home/scam-awareness/WarningSignsChecker.tsx: checkbox list, dynamic tips panel, reset, disclaimer
- [ ] Create src/data/scamQuiz.ts: 9 MCQ questions with options, correct index, explanation, tip
- [ ] Create src/components/home/scam-awareness/ScamQuiz.tsx: question flow, immediate feedback, summary screen, restart
- [ ] Wire both into src/pages/index.tsx additively

## Acceptance
- Visitor can check warning signs and see relevant tips update live, with a working reset.
- Visitor can complete the quiz and see a summary with option to restart; nothing is sent to the server.