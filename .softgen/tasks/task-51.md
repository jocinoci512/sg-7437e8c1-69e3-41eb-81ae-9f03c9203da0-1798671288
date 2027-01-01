---
title: Homepage scam awareness education section
status: done
priority: high
type: feature
tags: [homepage, education, scam-types]
created_by: agent
created_at: 2027-01-01T20:50:00Z
position: 51
---

## Notes
Addition-only homepage section, visually inspired by public/Cipherstracers-homepage-visual-guide.pdf (dark ink card, single-line icon, one accent dot per category — adapted to the site's actual palette: ink navy, royal blue primary, crimson signal, not the PDF's teal).
Must not touch any existing homepage section, header, footer, nav, CMS, auth, or existing images.
Heading: "Recognize the Scam. Protect Yourself." Subtitle per user brief.
8 categories, each: unique generated image, heading, original explanation, 3-4 example scam types, 3-4 warning signs, 1 prevention tip, Learn More link to an EXISTING page (no new duplicate content pages):
1. Cryptocurrency scams -> /scam-types/wallet-drainers-seed-phrase-phishing
2. Romance & relationship scams -> /scam-types/pig-butchering-romance-baiting
3. Investment & trading scams -> /scam-types/fake-investment-platforms
4. Banking & payment fraud -> /scam-types/recovery-scams-advance-fee
5. Online & social media scams -> /scam-types/telegram-whatsapp-social-media
6. AI & technology scams -> /scam-types/ai-deepfake-voice-cloning
7. Employment & business scams -> /scam-types/crypto-task-job-scams
8. Other common scams -> /scam-types/government-prize-inheritance
"Explore All Scam Types" links to /scam-types.
No fabricated stats/testimonials/guarantees. Semantic h2/h3. Keyboard-accessible expand/collapse. Isolated component, scoped styling, no global CSS changes.

## Checklist
- [x] Create src/data/scamAwarenessCategories.ts: 8 categories with id, title, image, summary, examples[], warningSigns[], prevention, href
- [x] Generate 8 category images matching site palette (ink/royal blue/crimson), consistent aspect ratio
- [x] Create src/components/home/scam-awareness/ScamCategoryCard.tsx: expandable card, keyboard accessible
- [x] Create src/components/home/scam-awareness/ScamAwarenessSection.tsx: heading, subtitle, grid of 8 cards, Explore All Scam Types link
- [x] Wire isolated section into src/pages/index.tsx additively (no other changes to file)
- [x] Run check_for_errors and confirm no other homepage section changed
- [x] Add IntersectionObserver-based staggered scroll-reveal animation, motion-reduce safe, with JS-failure fallback
- [x] Verify all 8 Learn More hrefs against src/data/scamTypes.ts
- [x] Write QA/handoff report to internal-reports/

## Acceptance
- New "Recognize the Scam. Protect Yourself." section appears on the homepage with 8 expandable categories, each linking to a real existing page.
- No existing homepage section, image, link, or styling changed.