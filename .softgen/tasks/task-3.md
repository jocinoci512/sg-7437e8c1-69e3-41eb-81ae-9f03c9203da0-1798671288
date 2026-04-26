---
title: "Header background enhancement and navigation fix"
status: done
priority: urgent
type: feature
tags: [header, navigation, ui, hero]
created_by: agent
---

## Notes
The user wants strict enhancements to the Header and Hero section without redesigning the layout, colors, fonts, or branding. The focus is on a premium cybersecurity background with subtle motion, and fixing the navigation links and CTA button text.

Design Constraints:
- DO NOT change overall layout, structure, text, or branding.
- Hero image style: futuristic cybersecurity, holographic interface, deep blue/neon cyan, 4K, optimized.
- Overlay: `rgba(0,0,0,0.4-0.6)` for readability.
- Motion: Subtle parallax or slow-pan effect.

## Checklist
- [x] Update `HeroSection.tsx` background with a high-quality cybersecurity image (e.g., from Unsplash) using a dark blue gradient overlay for text readability.
- [x] Add a subtle, smooth CSS animation (parallax or slow zoom/pan) to the hero background image.
- [x] Update `Header.tsx` desktop navigation links to exactly: "Home", "About Us", "Services", "Teams" (anchor to `/about#team`), "Testimonials" (link to `/reviews`), and "Contact Us".
- [x] Implement a mobile responsive menu (using a Sheet or similar accessible pattern) in `Header.tsx` that includes all the updated navigation links.
- [x] Update the CTA buttons in the `Header.tsx` and `HeroSection.tsx` to exactly read "Report Fraud Case" and ensure they link to `/report-scam`.

## Acceptance
- The hero background has a premium, cybersecurity-themed image with subtle motion and readable high-contrast text.
- The navigation bar includes the exact requested links, including a functional "Home" button.
- The "Report Fraud Case" CTA works instantly and routes correctly on both desktop and mobile.
- The mobile menu works perfectly without layout breakage.