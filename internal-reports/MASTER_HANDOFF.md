# Cipherstracers project handoff · 1 January 2027

## Latest release · Consumer education

[Read the implementation report, complete keyword map, source register and image credits](./Consumer-education-2027-01-01.md). This supersedes earlier sitemap and listing totals. Nine guides expanded in place. The CMS retains all 33 posts, 29 are listed, and four truncated articles remain on editorial hold. XML now contains 65 unique URLs. Search Console live tests passed for all nine updated guides. Only one was recorded as indexed at inspection. Production application revision f9ebd059a46626d0073e34b2000e2528def4239c.

## 1 January 2027 production follow-up

This section supersedes the hold, draft and deployment status in the December history below.

- PR #2 merged at 11342874d09bfeeba5899e61ff5d5c6806fbe0e1. Vercel preview dpl_D6fpB9ydXSpRFnTeKjv7ZADRnimj passed the Next build with isolated placeholder configuration. Production dpl_C2dJJ4nbwoFQSUjBacGAWp9GJUfu matched the GitHub merge on the canonical domain. No private database credentials copied to preview. Earlier preview attempts exposed build-time dependencies on /blog and /resources, now server rendered with a two-minute shared cache and one minute of stale-while-revalidate.
- All 15 revised posts passed the production checks for one H1, self-canonical, no robots noindex tag, matching visible and social descriptions, and non-empty article text. They entered the sitemap. The eligibility check requires a matching reviewed title and a populated SEO description. A title edit to one of those 15 needs a matching registry update after review. This check does not examine the whole body. Older excerpt fields may remain in storage. The listing, related posts, public header and share metadata use reviewed text instead.
- Published [Bitcoin ATM safety](https://cipherstracers.com/blog/bitcoin-atm-caller-cash-deposit-scam) and [helping an older relative](https://cipherstracers.com/blog/help-older-relative-after-scam) through the CMS. Owner confirmed Cipher Trace Team. Verified visible bylines, original 1200 × 630 SVG diagrams loaded, and both new cards appeared in the refreshed 33-article blog.
- Live XML had 69 unique locations and no admin, preview or review paths. Search Console confirmed Success with 69 discovered URLs. Its receipt displayed 31 December. Both newly published guides received separate priority queue confirmations. No ranking or inclusion assurance.
- The recorded index report still listed two November soft 404s. Google live tests on both showed URL available, Page can be indexed and one valid breadcrumb item each. Both are in the accepted sitemap. Automatic approval review declined the combined manual request because of those historical classifications. Individual priority requests were made only for the two new articles. No separate manual submission of the two historical examples occurred in this release.
- PR #3 preview dpl_HT9cRu3LAqUupxzcJwFHeNeF8oEB passed. Production dpl_GMBnvzX9kAofxcYHfKd6bbqxra7Y confirmed on cipherstracers.com at e03a7aaf879d2d291b245bc29c730bc1af65a6c7. The latest GitHub documentation commit may be ahead of that application revision. All nine files changed across the two PRs matched the merged versions. No preview deployment was promoted.
- The original drafts had creation dates stored as publication dates. Saved verified first publication times for family support (2027-01-01T06:30:40.550Z) and Bitcoin ATM (2027-01-01T06:30:41.604Z). Verified visible dates, Open Graph timestamps, BlogPosting datePublished and organization author, and loaded diagrams on both routes. Rechecked all 15 released articles and 69 XML entries after the final deploy.
- Testing included the three sitemap monitor cases, isolated checks for all 15 reviewed titles and stale or missing metadata, UTC correction validation, Vercel compilation, type checking and static generation. Existing lint warnings remained. No full device lab or private case workflow test. Preview used placeholder Supabase settings, so only production verified real editorial data. Recheck Google’s index report after recrawl. Submission receipts do not establish indexing.

## Historical checkpoint · 31 December 2026

Continue from this checkpoint. The production CMS was edited on 31 December 2026. This GitHub documentation update does not contain the database revisions. Preserve them during Softgen sync. Do not replay the older review branch over production.

## Search Console receipts

Google confirmed submission of [sitemap.xml](https://cipherstracers.com/sitemap.xml) once on 31 December. Success, 52 discovered pages, zero videos, previously 68. Live XML contained 52 unique URLs, 16 blog URLs. Rechecked 52 after CMS writes. The 15 holds and /reviews are absent. Old submissions / and /cipherstracers.com/sitemap.xml remain separate invalid entries. Do not submit those paths.

Both [blockchain tracing](https://cipherstracers.com/blog/blockchain-forensics-explained) and [checking crypto offers](https://cipherstracers.com/blog/how-to-spot-crypto-scams) were discovered, currently not indexed at inspection. Google confirmed priority crawl queue acceptance for each. No indexing guarantee. Check the [property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fcipherstracers.com%2F) after the report date advances. Do not repeat the requests while queued.

Latest coverage seen during this session was 19 indexed, 46 excluded (40 discovered, 4 crawled, 2 soft 404). This snapshot predates the sitemap refresh. Both soft 404 examples below had successful smartphone fetches on 19 November without a declared canonical then. Validation began 21 December. Both now render full pages with self-canonicals and intentional noindex. No request made for either. Google has yet to confirm reclassification.

## CMS changes and verification

19 records saved through the existing editor. Reopened records to compare. The two public static guides above now have matching CMS article text, titles and descriptions. Those static files still control the public routes. The editor displays a default team author on re-opening a blank byline. That display is not proof of authorship.

Two existing drafts were expanded and previewed under authenticated access with one H1 and noindex, nofollow. **Unpublished** pending confirmed attribution and rights-cleared artwork. No identities inferred.

- help-older-relative-after-scam adds permission-based remote access containment and US reporting.
- bitcoin-atm-caller-cash-deposit-scam adds an operator call script and recording the response.

Reviewed the CMS SEO list for /home, /about, /contact and /services. Verified blog edit, save, read-back, metadata and draft preview. Did not test changes to global settings, role management, private cases, uploads or account permissions. Keep access controls intact.

## Held article register

All 15 were already published by direct URL. All were edited in place. Each rendered with the revised title, one H1, matching meta description, self-canonical and noindex, follow. Keep the hold list intact while reviewing excerpts. Fourteen Open Graph titles matched visible titles. Consumer protection uses a shorter SEO title. Older introductions persisted separately from body edits, including expert wording on the historical soft 404s. The shared article template also invites sharing wallet details. Verify the excerpt, social fields, related cards and intake wording before releasing any hold. A CMS save alone cannot remove the code-level hold.

| Article | Editorial change |
|---|---|
| [can-stolen-bitcoin-be-recovered-expert-analysis](https://cipherstracers.com/blog/can-stolen-bitcoin-be-recovered-expert-analysis) | Bitcoin confirmation vs reversal, removed recovery rates |
| [coinbase-scam-investigation-recovery-guide](https://cipherstracers.com/blog/coinbase-scam-investigation-recovery-guide) | Coinbase lock and email security, removed insurance claims |
| [crypto-wallet-draining-prevention-recovery-guide](https://cipherstracers.com/blog/crypto-wallet-draining-prevention-recovery-guide) | Wallet drainer approvals, removed portfolio allocations |
| [cryptocurrency-consumer-protection-practical-guide](https://cipherstracers.com/blog/cryptocurrency-consumer-protection-practical-guide) | Updated UK reporting route and link to FBI checklist |
| [cybersecurity-services-for-businesses-guide](https://cipherstracers.com/blog/cybersecurity-services-for-businesses-guide) | Business security procurement, removed service and cost claims |
| [digital-forensics-services-complete-guide](https://cipherstracers.com/blog/digital-forensics-services-complete-guide) | Authorized evidence preservation, removed fees and promises |
| [how-to-recover-money-from-crypto-scam](https://cipherstracers.com/blog/how-to-recover-money-from-crypto-scam) | Bank purchase vs onward transfer |
| [how-to-recover-stolen-crypto-complete-guide](https://cipherstracers.com/blog/how-to-recover-stolen-crypto-complete-guide) | First response checklist, historical soft 404 |
| [how-to-recover-stolen-cryptocurrency-guide](https://cipherstracers.com/blog/how-to-recover-stolen-cryptocurrency-guide) | Missing deposit vs unauthorized transaction |
| [incident-response-services-emergency-guide](https://cipherstracers.com/blog/incident-response-services-emergency-guide) | Incident response roles, removed response guarantees |
| [ledger-wallet-investigation-recovery-security-guide](https://cipherstracers.com/blog/ledger-wallet-investigation-recovery-security-guide) | Device loss vs phrase exposure, historical soft 404 |
| [metamask-security-guide-protect-wallet-hacks-scams](https://cipherstracers.com/blog/metamask-security-guide-protect-wallet-hacks-scams) | MetaMask connections vs allowances, removed percentages |
| [trust-wallet-hacked-recovery-investigation-guide](https://cipherstracers.com/blog/trust-wallet-hacked-recovery-investigation-guide) | Trust Wallet app lock vs phrase exposure, removed rates |
| [where-to-report-crypto-fraud-complete-guide](https://cipherstracers.com/blog/where-to-report-crypto-fraud-complete-guide) | US, UK and Australian reporting channels |
| [who-can-recover-stolen-crypto-legitimate-experts](https://cipherstracers.com/blog/who-can-recover-stolen-crypto-legitimate-experts) | Independent verification of recovery offers |

## Evidence used for edits

- [FBI IC3 cryptocurrency reports](https://www.ic3.gov/PSA/2023/psa230824), [FTC payment methods](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed), [FTC follow-up scams](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help)
- [UK Report Fraud](https://www.reportfraud.police.uk/reporting-a-fraud/), [Australian cyber reporting](https://www.cyber.gov.au/submit-a-report)
- [Coinbase](https://help.coinbase.com/en/coinbase/privacy-and-security/account-compromised/my-account-was-compromised), [Ledger](https://support.ledger.com/contact-us), [MetaMask](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/), [Trust Wallet](https://trustwallet.com/blog/security/protecting-your-crypto-security-features-in-trust-wallet)
- [CISA sector incident response guide](https://www.cisa.gov/sites/default/files/2024-10/WWS-Sector_Incident-Response-Guide.pdf), [FTC family guidance](https://consumer.ftc.gov/consumer-alerts/2024/04/if-someone-you-care-about-paid-scammer-heres-how-help), [FTC Bitcoin ATM warnings](https://consumer.ftc.gov/consumer-alerts/2024/09/scammers-use-bitcoin-atms-steal-your-money)

## Revision evidence

GitHub main before this note was 19271adff9d51f73703540901e786a33c0a1bff1. Vercel READY deployment dpl_33EzKbGqFiVcUQU2Uuwg4WfCxaFL reported d715277e61abee521184e1d407b9cceb2fc7dac9, unresolved on GitHub. All 17 compared source files matched byte for byte at that checkpoint. This establishes sampled parity only. No force push, rollback or manual deployment.

Compared MASTER_HANDOFF.md, homepage, about, services, contact, resources, dynamic blog, blog index, editorialHolds, both public HTML guides, sitemap route, admin index, cmsBlogService, admin preview, monitor-sitemap.mjs and its test. All three monitor tests passed with Node 24. No full production build, mobile QA, fresh performance measurement or isolated database preview in this pass. Do not restore the CMS by rolling back Vercel. Content changes are separate and no durable database snapshot was verified.

## Prior reports

- [Full earlier handoff](./Cipherstracers-Master-Handoff-2026-12-31.md)
- [Softgen work report](./Cipherstracers-Work-Report-2026-12-31.md)
- [Educational keyword research](./Part-2-SEO-Research-2026-12-31.md)
