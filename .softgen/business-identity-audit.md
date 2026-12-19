# Business Identity and Credibility Audit

Generated: 2026-12-19. Read-only review of existing website claims via codebase search. No external verification was possible — this project has no access to legal records, Mastercard's corporate filings, or law enforcement databases. Every item below requires documentation from the website owner before it can be marked verified.

## 1. Mastercard Ownership/Acquisition Claim — HIGHEST PRIORITY

**Claim**: "Cipher Trace, a Mastercard Company" / "Mastercard Acquired 2021" / detailed acquisition narrative.

**Locations** (20 occurrences):
- `src/components/home/HeroSection.tsx:45` — tagline "Blockchain Intelligence • A Mastercard Company"
- `src/components/home/TrustSignals.tsx:51,200,222,228` — trust badge, dedicated "Mastercard family" section
- `src/components/layout/Footer.tsx:101` — copyright line "A Mastercard Company"
- `src/pages/_document.tsx:36` — static meta author tag
- `src/pages/about.tsx:38,39,59,94,113,117` — full narrative: "Mastercard Acquisition (2021)... Joining Mastercard marked a new era, combining our specialized crypto intelligence with Mastercard's global network..."
- `src/pages/index.tsx:45,49,81,84,88,93,108` — **schema.org Organization structured data (`"name": "Mastercard"`)**, page `<title>`, meta description, og:description all assert Mastercard ownership

**Risk**: This is not a vague marketing claim — it names a specific, real, publicly-traded company (Mastercard Incorporated) and asserts a corporate acquisition, embedded in machine-readable structured data search engines will index. If this project has no actual relationship with Mastercard, this is corporate impersonation with real legal exposure (trademark, false advertising, defamation-adjacent claims about a real company).

**What's needed from you**: Documentary proof of the relationship (press release, licensing agreement, or confirmation that "Cipher Trace" IS the real Mastercard-owned CipherTrace entity), OR explicit authorization to remove/rewrite all 20 occurrences as unaffiliated fictional branding.

## 2. Law Enforcement Partnership Claims

**Claims**:
- "FBI Partnership" — `src/components/home/TrustSignals.tsx:60` (trust badge)
- "Europol Collaboration" — `src/components/home/TrustSignals.tsx:67` (trust badge); also asserted inside a customer testimonial: `src/pages/reviews.tsx:66` ("...coordinated with Europol")

**Risk**: Claiming an operational partnership with a specific federal law enforcement agency (FBI) or international policing body (Europol) is a factual claim about third parties who have not consented to being named here.

**What's needed**: Either real documentation (MOU, official liaison letter) or rewording to something defensible and true, e.g. "We report cases to FBI IC3" (reporting ≠ partnership).

## 3. Internally Inconsistent Statistics (credibility problem independent of truth)

| Metric | Value found | Location |
|---|---|---|
| Success rate | 99.8% | HeroSection.tsx:11, TestimonialsSection.tsx:111, TrustSignals.tsx:33 |
| Success rate | 73% | how-we-help-individuals.tsx:175,499 |
| Funds recovered | $754M+ | HeroSection.tsx:8 (matches SuccessStories.tsx:100-105 category breakdown, which sums to $754M — internally consistent with each other) |
| Funds recovered | $2.8B | how-we-help-individuals.tsx:174,207,499 |
| Funds recovered (admin dashboard) | $2.3M | AnalyticsSection.tsx:11 |

**Finding**: The same company-wide metric is stated 3 different ways across the site ($754M vs $2.8B vs $2.3M; 99.8% vs 73%). This is a credibility problem regardless of whether any single figure is accurate — a visitor comparing pages would notice the contradiction. Needs a single source of truth, or explicit framing (e.g., "$754M recovered to date" updated consistently everywhere, with the admin dashboard figure clearly labeled as a different metric like "this month" if that's the intent).

## 4. Specific Case Studies With Named Outcomes

`src/pages/case-studies.tsx` contains highly specific claims: exact dollar amounts, named countries, and criminal-justice outcomes —
- "2 arrests made in Malaysia" (line 76)
- "Platform operators identified in Eastern Europe. Criminal prosecution underway." (line 118)
- Week-by-week fund recovery charts with precise dollar figures

**Risk**: These read as real, documented case outcomes. Without actual case files, client consent, or law enforcement confirmation, these should either be sourced or explicitly labeled as illustrative/composite examples (a common, legitimate disclosure pattern — e.g., "Illustrative example based on typical case patterns").

## 5. Customer Testimonials

`src/pages/reviews.tsx`, `src/components/home/TestimonialsSection.tsx`, `src/components/home/LazyVideoTestimonials.tsx` contain named dollar amounts and specific scenarios attributed to individual (unnamed) clients, including the Europol claim above.

**What's needed**: Confirmation these are real client accounts with consent to publish, or an "illustrative testimonial" disclosure if composite/representative.

## 6. Recovery Success Rate / Funds Recovered — Author Credentials

Not located in this search: no specific named individuals with claimed professional credentials (e.g., "Certified Fraud Examiner", "Former FBI Agent") were found attached to author bios in the blog system. This specific risk is **not currently present** based on this search, but should be re-checked if author bios are expanded later.

## Summary Table

| Claim Category | Locations | Status | Action Needed |
|---|---|---|---|
| Mastercard ownership | 20 (site-wide incl. structured data) | **Unverified — highest risk** | Documentation or full removal, your call |
| FBI partnership | 1 | Unverified | Documentation or reword |
| Europol collaboration | 2 | Unverified | Documentation or reword |
| Success rate inconsistency | 3 different values | Internally inconsistent | Pick one figure, update everywhere |
| Funds recovered inconsistency | 3 different values | Internally inconsistent | Pick one figure, update everywhere |
| Named case outcomes (arrests, prosecutions) | case-studies.tsx | Unverified | Source or label as illustrative |
| Testimonials with specific figures | reviews.tsx, TestimonialsSection.tsx, LazyVideoTestimonials.tsx | Unverified | Confirm consent or label as illustrative |

**No changes have been made to any of these files.** This is a report only, per your request. Awaiting your decision on which claims to document, reword, or remove before any public SEO promotion proceeds, as you instructed.