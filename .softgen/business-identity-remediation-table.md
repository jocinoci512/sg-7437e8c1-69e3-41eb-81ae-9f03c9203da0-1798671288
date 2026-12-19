# Business Identity Remediation Table

Generated: 2026-12-19. Derived from `.softgen/business-identity-audit.md`. No content changes have been made to any file listed below — this is the actionable decision table requested, awaiting your authorization per claim.

| # | Exact Claim | File:Line | Public Page Affected | Documentation Required | Verification Status | Recommended Correction |
|---|---|---|---|---|---|---|
| 1 | "A Mastercard Company" / "Mastercard Acquired 2021" acquisition narrative | HeroSection.tsx:45; TrustSignals.tsx:51,200,222,228; Footer.tsx:101; _document.tsx:36; about.tsx:38,39,59,94,113,117; index.tsx:45,49,81,84,88,93,108 (incl. schema.org Organization `"name":"Mastercard"`) | Homepage, About, every page footer, search-engine structured data | Press release, licensing agreement, or official confirmation this entity IS the real Mastercard-owned CipherTrace | **Unverified — highest risk** | Provide documentation, OR authorize full removal/rewrite of all 20 occurrences as unaffiliated branding |
| 2 | "FBI Partnership" trust badge | TrustSignals.tsx:60 | Homepage | MOU or official FBI liaison confirmation | Unverified | Reword to "We report cases to FBI IC3" (reporting ≠ partnership) unless documented |
| 3 | "Europol Collaboration" trust badge + testimonial claim | TrustSignals.tsx:67; reviews.tsx:66 | Homepage, Reviews page | Official Europol liaison confirmation | Unverified | Reword or remove unless documented |
| 4 | Success rate: 99.8% | HeroSection.tsx:11; TestimonialsSection.tsx:111; TrustSignals.tsx:33 | Homepage | Internal recovery data supporting this figure | Internally inconsistent with #5 | Reconcile to one figure site-wide |
| 5 | Success rate: 73% | how-we-help-individuals.tsx:175,499 | How We Help (Individuals) page | Same as above | Internally inconsistent with #4 | Reconcile to one figure site-wide |
| 6 | Funds recovered: $754M+ | HeroSection.tsx:8 (matches SuccessStories.tsx:100-105 breakdown) | Homepage, Success Stories | Internal recovery ledger | Internally consistent with itself, but conflicts with #7/#8 | Pick one company-wide figure |
| 7 | Funds recovered: $2.8B | how-we-help-individuals.tsx:174,207,499 | How We Help (Individuals) page | Same as above | Conflicts with #6/#8 (3.7x discrepancy) | Reconcile to one figure site-wide |
| 8 | Funds recovered: $2.3M | AnalyticsSection.tsx:11 (admin dashboard) | Admin dashboard (internal, not public) | Clarify if this is a different metric (e.g. "this month") | Ambiguous labeling, not necessarily false | Label explicitly if it's a different time window/metric than #6/#7 |
| 9 | "2 arrests made in Malaysia" | case-studies.tsx:76 | Case Studies page | Case file, court record, or law enforcement confirmation | Unverified | Source it, or label as "Illustrative example based on typical case patterns" |
| 10 | "Platform operators identified in Eastern Europe. Criminal prosecution underway." | case-studies.tsx:118 | Case Studies page | Same as above | Unverified | Same as above |
| 11 | Video/written testimonials with specific dollar figures and law-enforcement coordination claims | reviews.tsx; TestimonialsSection.tsx; LazyVideoTestimonials.tsx | Reviews page, Homepage | Client consent to publish, or confirmation these are composite/illustrative | Unverified | Confirm real client consent, or add "illustrative testimonial" disclosure |

## Not Flagged (checked, not currently present)
Author professional credentials (e.g., "Certified Fraud Examiner", "Former FBI Agent") attached to named individuals were NOT found in the blog author system during this review — no action needed unless author bios are expanded later.

## Decision Needed From You
For each row above: (a) provide the required documentation, or (b) authorize the recommended correction/removal. No public deployment, indexing, or further SEO promotion should proceed until rows #1-#3 (the highest-risk, named-third-party claims) are resolved one way or the other.