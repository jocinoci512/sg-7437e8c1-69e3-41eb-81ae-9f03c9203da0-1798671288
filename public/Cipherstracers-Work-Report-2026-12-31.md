# Cipherstracers — Work Report

Date: 31 December 2026
Scope: everything completed in this working session, verified against the live site at https://cipherstracers.com

> Note: this file sits in the public folder, so anyone with the exact URL can read it. Download it, then ask for it to be deleted if you prefer it not to stay online.

---

## 1. Summary

| Area | Status |
| --- | --- |
| Live site matches the latest code | **Yes**: verified by direct HTTP checks on 31 Dec 2026 |
| Production build, TypeScript, lint, automated tests | **Passing** |
| Sitemap (live) | **Working**: 52 URLs, published posts only, held articles and private pages excluded |
| Missing articles return a real 404 | **Yes** |
| Unsupported claims removed from public pages | **Mostly**: see open items in section 6 |
| Two CMS drafts (Bitcoin ATM, older relative) | **Not published**: need attribution, image and editorial review |
| 15 held articles | **Still on hold**: noindexed and out of the sitemap, but still reachable by direct link |
| Google indexing | **Unknown**: requires your Search Console sign-in (section 7) |

**"Live and working" means the checked routes respond correctly and match the code. It does not mean Google has indexed them or that every page was manually reviewed.**

---

## 2. Live verification (31 Dec 2026)

Each route was requested from both the local build and https://cipherstracers.com and compared.

| Route | Result |
| --- | --- |
| `/`, `/about`, `/services`, `/contact`, `/resources`, `/blog` | HTTP 200, live matches local |
| `/reviews` | HTTP 200, `noindex`, excluded from sitemap |
| `/blog/blockchain-investigation-complete-guide` | HTTP 200, self-referencing canonical |
| `/blog/how-to-recover-stolen-crypto-complete-guide` (held) | HTTP 200, `noindex` live |
| `/blog/blockchain-forensics-explained` | HTTP 200, corrected static version served |
| `/blog/how-to-spot-crypto-scams` | HTTP 200, corrected static version served |
| `/blog/no-such-article-2026` | HTTP 404 (genuine, not a soft 404) |
| `/sitemap.xml` | HTTP 200, valid XML, 52 entries on both local and live |

---

## 3. Work completed

### 3.1 Sitemap
- `/sitemap.xml` reads published posts directly from Supabase on every request (`Cache-Control: no-store`), so new or edited posts appear without a rebuild.
- Queries are paginated (500 rows per page), so large catalogs aren't cut off.
- URLs and dates are XML-escaped; slugs are URL-encoded.
- Excludes drafts, the 15 held articles and `/reviews`.
- The existing daily GitHub Actions health check requests the sitemap and checks its links.

### 3.2 Search and social metadata
- New shared `SEO` component (title, description, canonical, Open Graph, Twitter card, social image).
- Applied to: About, Services, Resources, Contact, FAQ, Reviews, Scam Types, Glossary.
- Social images added to: Blog index, Scam Help, Report a Scam, Case Studies, all 22 scam-type pages.
- Duplicate default social tags removed from `_document.tsx`, so pages no longer emit two sets.
- Blog posts read title, description, Open Graph and Twitter fields from Supabase, with safe fallbacks.
- Every blog post now uses its own URL as the canonical (arbitrary CMS overrides ignored).
- Structured data (BlogPosting, BreadcrumbList) is safely escaped; unverified author attribution removed.
- All checked social image URLs return images.

### 3.3 Draft preview
- `/admin/preview/[slug]` now requires the admin role, not just any signed-in account.
- Sends `noindex, nofollow` and `private, no-store`; no draft content appears in the initial HTML.
- Not tested end-to-end with a real admin login (no admin session was available).

### 3.4 Content and trust corrections
- **About**: removed the team placeholder, the Mastercard affiliation and unsupported partnership claims.
- **Services**: removed named products and identity-attribution claims; explains what tracing can and cannot do.
- **Contact**: removed the unverified phone, WhatsApp and SMS channels and the unverified 24–48 hour reply promise. Added a warning never to send passwords, private keys, recovery phrases or one-time codes. Updated UK reporting to Report Fraud (England, Wales, Northern Ireland) and Police Scotland.
- **Homepage**: unverified client stories hidden (records kept in the database, not deleted); unverified phone number removed from structured data.
- **Standalone articles**: `blockchain-forensics-explained.html` and `how-to-spot-crypto-scams.html` rewritten without the $2 billion / 87% claims; canonicals added.
- **Blog listing and articles**: unverified author names no longer displayed.

### 3.5 Editorial holds
The 15 articles flagged in the handoff are kept off the public listings, homepage, Resources, related-article links and sitemap, and carry `noindex`. Their database records are unchanged.

### 3.6 Research
A page-by-page editorial intent map for the 61 educational URLs, with primary sources checked (FTC, IC3, Investor.gov, Report Fraud UK): [/Part-2-SEO-Research-2026-12-31.md](/Part-2-SEO-Research-2026-12-31.md).
No search volumes, difficulty scores or trend claims were invented; that data needs Search Console or a keyword tool.

---

## 4. Files changed

`src/pages/sitemap.xml.tsx` · `src/pages/blog/[slug].tsx` · `src/pages/blog/index.tsx` · `src/pages/admin/preview/[slug].tsx` · `src/components/admin/PreviewArticleBody.tsx` · `src/components/SEO.tsx` (new) · `src/lib/editorialHolds.ts` · `src/pages/index.tsx` · `src/pages/about.tsx` · `src/pages/services.tsx` · `src/pages/contact.tsx` · `src/pages/resources.tsx` · `src/pages/faq.tsx` · `src/pages/reviews.tsx` · `src/pages/glossary.tsx` · `src/pages/scam-types.tsx` · `src/pages/scam-types/[slug].tsx` · `src/pages/scam-help.tsx` · `src/pages/report-scam.tsx` · `src/pages/case-studies.tsx` · `src/pages/_document.tsx` · `public/blog/blockchain-forensics-explained.html` · `public/blog/how-to-spot-crypto-scams.html` · `.github/workflows/site-health.yml`

**Database:** no schema, policy or content changes were made in this session.

**Recent commits:** `493363c` (article noindex/canonical), `5cf5c05` (remove unverified attribution), `1b6a464` (validate routes and canonicals), `44e2b14` (research map and route validation), `d8d59a0` (schema attribution and query filters).

---

## 5. Test results

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit`) | Pass |
| ESLint | Pass (older warnings in untouched files remain) |
| Automated tests (`scripts/*.test.mjs`) | Pass |
| Production build (`next build`) | Pass |
| Softgen error check | Pass |

---

## 6. Open items (not done)

1. **Database copy of `how-to-spot-crypto-scams` still contains "Mastercard" and an unsupported claim.** Visitors currently see the corrected static file instead, so it is not visible live. If that static file is ever removed, the old text would appear. Fix: edit the post body in the admin dashboard.
2. **15 held articles** still need factual review (recovery percentages, old UK reporting names, duplicate H1s). They are noindexed but reachable by direct link.
3. **Two drafts** need a confirmed author, a featured image with usage rights, and an editor review before publishing.
4. **Admin dashboard** functions (editing, images, SEO settings, case management) were not tested end-to-end with a real admin login.
5. **CMS-to-page wiring**: some saved CMS text fields still don't control their public components; those pages use corrected hardcoded copy instead.
6. **Rank Math-style SEO tooling** (redirect manager, broken-link and orphan detection in the dashboard) was not built.
7. **Core Web Vitals and accessibility** were not measured.
8. **Isolated preview environment** for Vercel needs a separate Supabase project connected by you.

---

## 7. What you need to do in Google Search Console

1. Sign in at https://search.google.com/search-console and select `https://cipherstracers.com/`.
2. **Sitemaps** → submit `https://cipherstracers.com/sitemap.xml` once. It changed from 68 to 52 URLs, so one resubmission is justified. Don't resubmit repeatedly.
3. **URL Inspection** → check the two historical soft 404s (`/blog/how-to-recover-stolen-crypto-complete-guide`, `/blog/ledger-wallet-investigation-recovery-security-guide`). Both are now intentionally noindexed while on hold, so don't request indexing for them.
4. Request indexing only for corrected, eligible pages, such as `/about`, `/services`, `/blog/blockchain-forensics-explained` and `/blog/how-to-spot-crypto-scams`.
5. Recheck **Pages** once its report date moves past 31 Dec. Sitemap acceptance is not proof of indexing.

---

## 8. Rollback

- **Code:** in Softgen, open **Version History** and restore any earlier version, then click **Publish**.
- **Deployment:** in Vercel → project → Deployments, choose a previous deployment and select **Promote to Production**.
- **Content:** no database content was changed this session, so no data rollback is needed.