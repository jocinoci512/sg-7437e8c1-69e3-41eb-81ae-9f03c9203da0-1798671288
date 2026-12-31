# Cipherstracers.com • website audit and project handoff

31 December 2026 | Internal working document for the owner and the next GPT conversation

**Current decision — hold the application release.** The live website is running the earlier deployment. The CMS contains 17 verified corrections and two new unpublished drafts. The reviewed application changes are on a separate branch. A full preview has not passed. Google accepted the earlier sitemap, but its coverage report predates that submission.

## Instructions for the next conversation

Read this handoff first. Recheck the exact production commit, review branch, current CMS statuses and Search Console dates before making changes. Preserve the original design, existing functionality, authentication, database policies, private case records and newer Softgen work. Never paste credentials into chat or commit environment files. Use secure owner sign-in if needed.

The owner wants both consumer-protection articles published and the updated site submitted promptly. That request remains outstanding. Review the publication and verification checklist below before release. Do not duplicate the existing drafts, invent authors or claims, or treat a successful sitemap read as proof of indexing. No paid services were approved.

## At a glance

- Live application — Next.js Pages Router on Vercel, with Supabase-managed articles and administrative content. No WordPress plugin installed.
- Previous Google snapshot — 65 known URLs, 19 indexed, 46 excluded. Only 2 of the then 27 articles were indexed.
- Last sitemap — 68 unique URLs including 31 blog URLs. Two draft URLs were absent. The register below adds two historical utility URLs, giving 70 distinct entries.
- Browser review — 68 sitemap routes rendered. The article count and slug list matched the 31 published CMS entries. Static HTML can still override the database template.
- Changes actually saved — 13 content fields and 4 SEO records. Two additional drafts created, zero new posts published. The refreshed CMS showed 31 published and 2 drafts.
- Review code — 23 changed paths, three commits beyond the production checkpoint. Seven automated tests passed. Changes have not been merged or deployed to production.
- Latest data caveat — this is a dated record, not a live dashboard. Historical rows and proposals must not be represented as current Google decisions.

## 1. Access points and version history

- Website https://cipherstracers.com/
- Dashboard https://cipherstracers.com/admin
- Sitemap https://cipherstracers.com/sitemap.xml
- Robots https://cipherstracers.com/robots.txt
- [Search Console coverage](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fcipherstracers.com%2F) · [Sitemaps](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fcipherstracers.com%2F) · [Performance](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fcipherstracers.com%2F)
- [GitHub repository](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288) · [PR #1](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/pull/1) · [Review branch](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/tree/review/consumer-safety-2026-12-31)
- Vercel project sg-9577d87a-e912-407b-89a5-c8498a5f48ef, project ID prj_AGof1vcr5MmeohLkXsyVg57XoY5V. The project name differs from the GitHub repository name. Production was matched by domain and Vercel Git metadata.

| Reference | Commit | Meaning |
| --- | --- | --- |
| GitHub main observed | [d94a658086f57d49cd990e737e9f155da30c6233](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/d94a658086f57d49cd990e737e9f155da30c6233) | 14 commits behind the deployed SHA in the comparison. Refresh before integration. |
| review/content-accuracy-2026-12-30 | [04c36dfdd17967c6c0503248d31fd7a90f4c560f](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/04c36dfdd17967c6c0503248d31fd7a90f4c560f) | PR #1 was draft and non-mergeable. Relevant corrections were reapplied selectively. |
| Production checkpoint | [d646b57ab6afb9c041a12e8915aec850cd42054e](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/d646b57ab6afb9c041a12e8915aec850cd42054e) | READY • dpl_8dApLN2zhJJRu7gEuPkiT5ZDpXPR. Reconfirmed while preparing this file. |
| Review 1 | [b0dc8e2f1171e335d9b06ca7c19822dd05d5deba](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/b0dc8e2f1171e335d9b06ca7c19822dd05d5deba) | Safer public copy, two legacy articles, CMS checks, review controls, visual assets. |
| Review 2 | [849660330e14dd79c9a02d6b457379654549b4d5](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/849660330e14dd79c9a02d6b457379654549b4d5) | Synthetic regression tests for article and sitemap handling. |
| Review 3 • current head | [0c47ca1062b6f82ed4d00881e995eb971998f1aa](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/commit/0c47ca1062b6f82ed4d00881e995eb971998f1aa) | CMS title and description reader, safer service and contact copy, fourth new test. |

[Compare the live baseline with the review head](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/compare/d646b57ab6afb9c041a12e8915aec850cd42054e...0c47ca1062b6f82ed4d00881e995eb971998f1aa). GitHub reported 3 ahead, 0 behind. The review branch was based on the deployed revision to retain newer rendering, draft preview, sitemap and monitoring changes. No production environment variables, RLS policies or customer records were modified.

## 2. Release blockers and next steps in order

1. **Reconcile code safely.** Refresh the deployment and GitHub references. Compare against the deployed SHA, not just the default branch. Preserve newer changes. Do not merge PR #1 wholesale or force-push.
2. **Restore an isolated preview.** Vercel preview dpl_ZPhUWoFmzc6PQF3Ve327RabhYMaQ used review commit 1. Next.js completed compilation and the lint/type stage, then failed collecting page data for /admin because Supabase configuration was missing. Vercel scope inspection showed only production Supabase settings. The owner needs to connect an isolated preview project through secure settings. Never copy production private credentials or live customer data into testing.
3. **Rebuild the final head.** Use the repository lockfile and package manager. Run the production build, TypeScript, lint and Node 24 tests. Test all affected pages on mobile and desktop, including keyboard access, zoom, focus, contrast, image loading, navigation and metadata in initial HTML. Verify a nonexistent article is HTTP 404, database outages do not become false 404s, and unauthenticated users cannot read drafts or case records.
4. **Verify consumer-facing copy.** Check all 15 held articles, both standalone articles, the case intake prompts, About, Services and footer. Verify business identity and contact routing. Remove or substantiate claims before release. Verify that the new reporting links lead directly to appropriate authorities and never request passwords or recovery phrases. Confirm authorship, dates and image rights. Do not conflate a transaction trace with power to freeze or return funds.
5. **Review both drafts in the authenticated editor.** Check author, image, publication date, canonical, headings, related resources, byline fallback and final public template. Do not publish a duplicate or accidentally toggle another row. Confirm the rendered result and sitemap membership after any approved publication.
6. **Verify search eligibility after release.** Compare live XML with eligible published pages. Inspect canonical tags, HTTP status, public accessibility and noindex directives. Keep private utilities and editorial holds out of submissions. Inspect the two historical soft 404s individually. Request a fresh crawl only for accurate, eligible pages and record Google's response. Recheck coverage when its report date advances. Compare equal 28-day windows once sufficient data exists.

## 3. Live content and trust findings

- The last live check of /blog/blockchain-forensics-explained still showed unverified claims of more than $2 billion recovered and 87% identification success. The legacy file also described a $50 million example, an institutional product and unverified team attribution. The rewrite exists only on the review branch.
- /blog/how-to-recover-stolen-crypto-complete-guide still included 30–50% and 5–15% recovery estimates. Other examples are listed in the URL table. Figures about service fees or asset allocation need separate evidence and are not necessarily recovery rates.
- A cached homepage previously described a Mastercard company. The live homepage check did not show that phrase. Legacy CMS records did contain affiliation claims. Mastercard's acquisition of CipherTrace does not establish a relationship with this domain. [Mastercard announcement](https://investor.mastercard.com/investor-news/investor-news-details/2021/Mastercard-Strengthens-Digital-Asset-Security-with-Close-of-CipherTrace-Acquisition/default.aspx).
- The current live article template invited readers to share transaction details via a private report form. Review code redirects educational calls to action toward official resources. Private investigators cannot issue seizure orders. [FBI guidance, page 17](https://www.ic3.gov/AnnualReport/Reports/2023_ic3cryptocurrencyreport.pdf#page=17).
- About still displayed a team placeholder. The CMS contact number ending 0100 appears to be a placeholder and differs from a public contact route. No number, form destination or inbox was changed. Verify the correct owner-controlled contact details.
- The case studies page already identifies examples as hypothetical. Preserve those disclosures. Reviews currently lacks verified reviews. Do not invent endorsements, client stories, recovery totals or affiliations.
- Report Fraud replaced Action Fraud for England, Wales and Northern Ireland. Scotland uses Police Scotland on 101 for non-emergencies. Use local emergency services for immediate danger. Confirm current regional links before publication.

## 4. What changed in the CMS

The following 13 text records were saved and checked after reloading. The old column is a rollback record only. It contains unsupported wording. Saving a CMS field does not establish that React displays it.

| CMS key | Superseded copy • rollback only | Verified saved replacement |
| --- | --- | --- |
| history_heading | Our Story | What a transaction record can show |
| history_description | Acquired by Mastercard in 2021, Cipher Trace has become the gold standard in cryptocurrency intelligence and blockchain forensics. | A blockchain record can show transfers between addresses. It cannot establish identity by itself, and private investigators cannot issue seizure orders. |
| footer_copyright | © 2024 Cipher Trace. A Mastercard Company. All rights reserved. | © Cipher Trace. All rights reserved. |
| footer_about | Cipher Trace provides world-class blockchain intelligence to secure the crypto economy. | Check scam warning signs and find official reporting channels. No one can guarantee the return of stolen funds. |
| hero_description | World-class blockchain intelligence to combat fraud and protect your assets. | Learn how to check a suspicious request, protect your accounts and report fraud directly. |
| trust_heading | Trusted by Global Leaders | Three checks before you act |
| trust_stat_1 | 900+ Cryptocurrencies Tracked | Verify the sender independently |
| trust_stat_2 | 2,400+ Successful Recoveries | Never pay to release a refund |
| trust_stat_3 | Mastercard Owned & Operated | Keep recovery phrases private |
| services_description | Industry-leading tools for AML compliance, forensic investigations, and threat intelligence. | Learn what a transaction record shows and when to contact your payment provider or local authorities. |
| aml_compliance_desc | Sentry and Traveler solutions for comprehensive cryptocurrency transaction monitoring and compliance. | Transaction monitoring can flag unusual activity. An alert alone does not prove wrongdoing. |
| forensics_desc | Inspector tool for deep blockchain analysis and cryptocurrency tracing in fraud investigations. | A transaction hash helps locate a transfer. It does not identify the person behind an address or authorise a seizure. |
| contact_description | Reach out to our team for expert blockchain intelligence and security solutions. | Never send passwords, private keys, recovery phrases or one-time codes in a message. |

Four SEO records were saved and verified. All four public titles and descriptions still differed from the stored fields. The final branch reads public title and description pairs with a five-minute revalidation interval and reviewed fallback values. It does not wire every stored body field into each React component.

| Page | Saved title | Saved description | Editorial keywords |
| --- | --- | --- | --- |
| home | Cipher Trace \| Fraud reporting and account safety | Learn how to preserve payment records, protect account access and report suspected fraud directly to the appropriate authority. | fraud reporting, account safety |
| about | About Cipher Trace \| What a transaction record can show | Learn what a blockchain record can establish, what stays uncertain and where to report suspected fraud. | transaction records, tracing limitations |
| contact | Contact and privacy \| Cipher Trace | Do not send account passwords, private keys, wallet recovery phrases or one-time verification codes through a contact form. | privacy, secure communication |
| services | Blockchain tracing limitations \| Cipher Trace | Tracing may show where transactions moved. It cannot compel an exchange to freeze funds, issue seizure orders or guarantee a refund. | tracing limitations, transaction evidence |

The CMS social-image fields were blank. No live image URLs were inserted. Keywords here are editorial annotations, not a ranking guarantee. The public titles at the last check were as follows.

| Path | Rendered title |
| --- | --- |
| / | Cipher Trace \| Crypto Scam Reporting & Blockchain Tracing |
| /about | About Cipher Trace \| Our Mission & History in Blockchain Security |
| /contact | Contact Cipher Trace \| Get in Touch for Crypto Security Solutions |
| /services | Cipher Trace Services \| AML, Forensics, Threat Intelligence |

## 5. Two CMS drafts and two separate code revisions

Both private previews rendered on December 31. Each showed one H1, five H2 headings, source links and noindex, nofollow. Neither appeared in the refreshed 68-URL sitemap. The editor showed no explicit canonical or primary keyword in preview. Author and featured-image fields were left blank rather than inventing an author. Verify automatic fallback values. No publication date has been confirmed.

**Draft A — At a Bitcoin ATM with a caller on the line? Stop before you deposit cash**

- [Authenticated preview](https://cipherstracers.com/admin/preview/bitcoin-atm-caller-cash-deposit-scam)
- SEO title — Bitcoin ATM scams: What to do before or after a deposit
- Description — A caller wants you to scan a QR code at a Bitcoin kiosk. Learn when to stop, who to call and which records to keep if cash has already gone in.
- Decision guide for before and after inserting cash, preserving a receipt and avoiding follow-up approaches. Links to the QR guide, bank impersonation page, FTC and IC3.

**Draft B — How to help an older relative after a scam without taking over**

- [Authenticated preview](https://cipherstracers.com/admin/preview/help-older-relative-after-scam)
- SEO title — Helping an older relative after a scam
- Description — Use a respectful call script, protect account access and help a family member preserve evidence without asking for passwords or taking control.
- Consent-based family support, a sample call script, private identity checks and repeat targeting. Links to voice cloning, follow-up scams and [FTC family guidance](https://consumer.ftc.gov/consumer-alerts/2024/04/if-someone-you-care-about-paid-scammer-heres-how-help).

**Separate code revisions.** The two standalone guides below are revisions to existing public files, not the two new CMS drafts. Vercel clean URLs and the standalone files explain why these routes can bypass the dynamic article template. Their actual draft text lives in the review branch. Keep the database and static versions from diverging.

### What blockchain tracing can tell you

Source path — public/blog/blockchain-forensics-explained.html

Understand the limits of transaction records and prepare a useful report without exposing wallet secrets.

#### Start with a single payment

Imagine you sent a payment to an address supplied in a chat. A public transaction record may show the sending and receiving addresses, time, amount and network fee. The chat connects that payment to a request. Keep both records.

#### Separate observation from assumption

A second transfer does not prove the same person controlled both addresses. An exchange may pool deposits. A public label is a lead, not proof of identity. Write “the address received this payment” instead of naming a suspect without evidence.

#### Who can act?

Private investigators cannot issue seizure orders. An exchange may review a report under its own procedures. Neither a trace nor a police report guarantees a refund. See the FBI warning on recovery schemes.

Find official reporting channels · Recognise follow-up scams

### How to check a crypto offer before sending money

Source path — public/blog/how-to-spot-crypto-scams.html

Recognise fake profits, impersonation and demands for extra fees before making a transfer.

#### Check who started the conversation

Imagine a stranger moves a conversation to a private chat and sends a link to a trading dashboard. Stop before installing an app. Find the provider through an independent source and check its contact information against the relevant regulator’s register. A copied licence number is not proof.

#### Question the balance

A rising number on a screen can be invented. A small withdrawal does not establish that the rest of the money exists. If someone demands an extra payment to unlock your balance, stop. Read the Investor.gov warning about advance fees.

#### If you already paid

Call the payment provider immediately using a known number. Keep the original conversation and transaction details. Ignore offers to recover money for another fee.

Find official reporting channels · Recognise follow-up scams

## 6. Google Search Console and indexing history

| Report | 30 Dec audit | 31 Dec check |
| --- | --- | --- |
| Index coverage | 19 indexed, 46 excluded | Same 27 Dec snapshot. 40 discovered and 4 crawled without indexing are Google decisions. Only 2 soft 404s identified as errors. No intentional exclusions confirmed among those 46. |
| Sitemap | 63 entries • 17 indexed in old report | 68 discovered • successful 31 Dec. 31 articles vs 27. 2 previously indexed articles. No updated coverage for the five additions. Legacy / HTML submission and /cipherstracers.com/sitemap.xml fetch failure remain. |
| Web search | 29 Sep–28 Dec • 15 clicks / 707 impressions • 2.1% CTR • 63.2 position | 30 Sep–29 Dec • 15 / 711 • 2.1% • 63.3. A rolling window, before the latest deployment. Home 15 / 708. No evidence of an effect from the update. |
| Crawling | 562 requests • 128 ms | 29 Dec • 562 requests • 128 ms • 98% HTTP 200, 1% 301, under 1% each 404 and 304. No host problems. |
| Experience | No field assessment | 29 Dec • insufficient mobile and desktop data. 30 Dec • 16 HTTPS, 0 non-HTTPS. No manual action or security finding reported. |

The correct sitemap was resubmitted once on 31 December and Google confirmed success. Its previously displayed count of 64 became 68. This is discovery, not confirmation of indexing. No further submission was made after the final request. No manual URL-indexing requests were confirmed. The older HTML root and malformed sitemap entries were left untouched. Removing the incorrect submission record should never delete the homepage.

The coverage report was still dated 27 December. Of 63 prior sitemap entries, 17 were indexed. The other two indexed URLs were /admin and /track-case. Among 27 original articles, 2 were indexed, 19 discovered but not indexed, 4 crawled but not indexed and 2 soft 404s. The blog directory was separately indexed. The current index status of the five added URLs cannot be inferred.

- Both soft 404s were last crawled on 19 November. Googlebot smartphone could fetch them and indexing was permitted. Google’s stored inspections lacked a declared canonical. The later live pages rendered substantive text and a canonical. Only a new Google check can confirm resolution.
- The four crawled but excluded articles were Coinbase (20 September), wallet draining (10 September), legitimate recovery experts and incident response (30 August). Validation was previously started on 21 December for the crawled and soft 404 groups. The discovered group showed passed validation but remained excluded.
- No intentional exclusion was confirmed among the original 46. Google’s discovered and crawled statuses do not establish a penalty or a specific content defect. Administrative noindex and the proposed editorial holds are separate decisions.
- The earlier /blog inspection agreed with the declared canonical. The later scan found five individual article canonical problems. Earlier blanket canonical checks are superseded by the newer observations.
- Existing robots.txt allows the public site, disallows /api/ and lists the canonical sitemap. Production code already applies noindex to admin and case tracking. Search visibility can lag. Keep authentication independent of robots controls.
- The original crawl breakdown showed 77% JavaScript and 12% HTML requests. These are request shares, not proof of a rendering failure. Both mobile and desktop lacked adequate Core Web Vitals field data.
- The two performance periods are overlapping rolling windows. The second window predates the December 31 edits. No causal improvement can be inferred. Visible query rows account for only part of clicks. Page impressions can overlap. The initial workbook had 704 homepage impressions. The updated report showed 708, correcting the erroneous 705 in the intermediate HTML table.

### All 26 previously reported query rows

| Query | Prior clicks | Prior impressions | Prior CTR | Prior position | Updated clicks / impressions |
| --- | --- | --- | --- | --- | --- |
| ciphertrace | 2 | 121 | 1.7% | 74.9 | 2 / 122 |
| ciphertrace website | 2 | 13 | 15.4% | 6.4 | 2 / 13 |
| ciphertrace recovery | 1 | 2 | 50.0% | 42.0 | 1 / 2 |
| ciphertrace report | 0 | 64 | 0.0% | 77.2 | 0 / 65 |
| ciphertrace cryptocurrency intelligence | 0 | 63 | 0.0% | 87.7 | 0 / 64 |
| ciphertrace address | 0 | 59 | 0.0% | 63.2 | 0 / 60 |
| cryptotrace | 0 | 47 | 0.0% | 88.7 | 0 / 47 |
| ciphertrace armada | 0 | 44 | 0.0% | 86.9 | 0 / 44 |
| binance ciphertrace | 0 | 37 | 0.0% | 85.4 | 0 / 37 |
| ciphertrace linkedin | 0 | 35 | 0.0% | 51.9 | 0 / 35 |
| ciphertrace competitors | 0 | 27 | 0.0% | 83.0 | Not rechecked |
| ciphertrace binance | 0 | 18 | 0.0% | 82.8 | Not rechecked |
| cyber trace | 0 | 7 | 0.0% | 85.9 | Not rechecked |
| ciphertracing.com | 0 | 4 | 0.0% | 62.0 | Not rechecked |
| cipher forensics | 0 | 4 | 0.0% | 84.3 | Not rechecked |
| ciphertrace official website | 0 | 2 | 0.0% | 6.0 | Not rechecked |
| ciphertrace pricing | 0 | 2 | 0.0% | 84.5 | Not rechecked |
| evaluate the blockchain analytics company ciphertrace on crypto investigations | 0 | 2 | 0.0% | 85.0 | Not rechecked |
| cipher trace | 0 | 1 | 0.0% | 63.0 | Not rechecked |
| cipher rescue chain | 0 | 1 | 0.0% | 68.0 | Not rechecked |
| cypher trace | 0 | 1 | 0.0% | 69.0 | Not rechecked |
| cybertrace limited | 0 | 1 | 0.0% | 70.0 | Not rechecked |
| ciphertrace security | 0 | 1 | 0.0% | 72.0 | Not rechecked |
| blockciphertrac | 0 | 1 | 0.0% | 73.0 | Not rechecked |
| cybertrace | 0 | 1 | 0.0% | 79.0 | Not rechecked |
| mastercard ciphertrace | 0 | 1 | 0.0% | 79.0 | Not rechecked |

### All 16 previously reported landing pages

| Page | Prior clicks | Prior impressions | Prior CTR | Prior position | Updated clicks / impressions |
| --- | --- | --- | --- | --- | --- |
| https://cipherstracers.com/ | 15 | 704 | 2.1% | 63.5 | 15 / 708 |
| https://cipherstracers.com/about | 0 | 15 | 0.0% | 5.7 | 0 / 15 |
| https://cipherstracers.com/services | 0 | 12 | 0.0% | 5.9 | 0 / 12 |
| https://cipherstracers.com/case-studies | 0 | 10 | 0.0% | 7.3 | 0 / 10 |
| https://cipherstracers.com/how-we-help-individuals | 0 | 8 | 0.0% | 3.6 | 0 / 8 |
| https://cipherstracers.com/track-case | 0 | 6 | 0.0% | 7.3 | 0 / 6 |
| https://cipherstracers.com/report-scam | 0 | 5 | 0.0% | 7.0 | 0 / 5 |
| https://cipherstracers.com/contact | 0 | 5 | 0.0% | 8.6 | 0 / 5 |
| https://cipherstracers.com/faq | 0 | 5 | 0.0% | 8.6 | 0 / 5 |
| https://cipherstracers.com/resources | 0 | 5 | 0.0% | 8.6 | 0 / 5 |
| https://cipherstracers.com/blog | 0 | 3 | 0.0% | 4.3 | Not rechecked |
| https://cipherstracers.com/blog/blockchain-investigation-complete-guide | 0 | 2 | 0.0% | 10.0 | Not rechecked |
| https://cipherstracers.com/scam-types/recovery-scams-advance-fee | 0 | 1 | 0.0% | 2.0 | Not rechecked |
| https://cipherstracers.com/blog/coinbase-scam-investigation-recovery-guide | 0 | 1 | 0.0% | 7.0 | Not rechecked |
| https://cipherstracers.com/blog/how-to-recover-stolen-cryptocurrency-guide | 0 | 1 | 0.0% | 8.0 | Not rechecked |
| https://cipherstracers.com/blog/crypto-wallet-draining-prevention-recovery-guide | 0 | 1 | 0.0% | 9.0 | Not rechecked |

## 7. Full URL register • 68 sitemap entries plus 2 utilities

All paths are on https://cipherstracers.com. 31 blog entries, 22 scam types and 15 other sitemap entries rendered in the browser. The old Google snapshot is dated 27 December. “Included” in the last column describes the code path, not Google acceptance or editorial approval. The proposed 15 article holds plus /reviews would reduce 68 to 52 entries if deployed against unchanged data. No such reduction has been confirmed live.

| URL | Google snapshot | Last observed issue | Branch proposal |
| --- | --- | --- | --- |
| https://cipherstracers.com/ | Indexed | UK wording • client stories • review company identity | Included by template • editorial review pending |
| https://cipherstracers.com/report-scam | Indexed | Missing OG image | Included by template • editorial review pending |
| https://cipherstracers.com/how-we-help-individuals | Indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/services | Indexed | Missing OG image | Included by template • editorial review pending |
| https://cipherstracers.com/blog | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-help | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/glossary | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/resources | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/guides/qr-code-scams | New to map • status unknown | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/faq | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/about | Indexed | Unfinished team prompt, partnership claims, old image • Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/contact | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending |
| https://cipherstracers.com/case-studies | Indexed | Keep hypothetical scenario labels | Included by template • editorial review pending |
| https://cipherstracers.com/reviews | Excluded • Discovered – currently not indexed | No incoming link observed • no verified reviews • Missing OG image | Intentional noindex • exclude from XML |
| https://cipherstracers.com/scam-types/fake-investment-platforms | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/pig-butchering-romance-baiting | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/telegram-whatsapp-social-media | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/crypto-task-job-scams | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/wallet-drainers-seed-phrase-phishing | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/address-poisoning | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/usdt-stablecoin-fraud | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/defi-exploits-rug-pulls | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/sim-swap-account-takeover | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/recovery-scams-advance-fee | Indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/government-prize-inheritance | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/bank-payment-fraud | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/phishing-fake-websites | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/tech-support-fake-customer-service | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/social-media-marketplace-scams | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/job-recruitment-scams | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/business-fraud-email-compromise | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/identity-theft-synthetic-identities | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/online-shopping-delivery-scams | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/charity-rental-travel-prize-scams | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/scam-types/mining-nft-airdrop-scams | Excluded • Discovered – currently not indexed | Missing OG image | Included by template • editorial review pending • social card |
| https://cipherstracers.com/blog/ai-cryptocurrency-scams-emerging-threats-warning-signs | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/blockchain-forensics-explained | Excluded • Discovered – currently not indexed | Standalone HTML • unsupported recovery totals, byline and claims • Missing OG image • Missing canonical | Included by template • editorial review pending • standalone rewrite • social card |
| https://cipherstracers.com/blog/blockchain-investigation-complete-guide | Indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/can-cryptocurrency-be-traced-blockchain-forensics | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/can-stolen-bitcoin-be-recovered-expert-analysis | Excluded • Discovered – currently not indexed | 40–60% success claim | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/coinbase-scam-investigation-recovery-guide | Excluded • Crawled – currently not indexed | 60–80% success claim | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/crypto-wallet-draining-prevention-recovery-guide | Excluded • Crawled – currently not indexed | Allocation percentages and outcome estimates | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/cryptocurrency-consumer-protection-practical-guide | Excluded • Discovered – currently not indexed | Old UK reporting name | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/cryptocurrency-wallet-security-best-practices | New to map • status unknown | No incoming link observed • check guide directory cache • Malformed canonical and title | Included by template • editorial review pending • title and canonical fallback |
| https://cipherstracers.com/blog/cybersecurity-services-for-businesses-guide | Excluded • Discovered – currently not indexed | Two H1 elements | Review hold • noindex and exclude • body H1 becomes H2 |
| https://cipherstracers.com/blog/digital-forensics-services-complete-guide | Excluded • Discovered – currently not indexed | Two H1 elements | Review hold • noindex and exclude • body H1 becomes H2 |
| https://cipherstracers.com/blog/hardware-wallet-security-best-practices-guide | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/how-ai-voice-cloning-is-used-in-financial-fraud | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/how-to-identify-ai-deepfake-financial-fraud | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/how-to-recognize-cryptocurrency-recovery-scams | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/how-to-recover-money-from-crypto-scam | Excluded • Discovered – currently not indexed | Old UK reporting name | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/how-to-recover-stolen-crypto-complete-guide | Excluded • Soft 404 | 30–50% and 5–15% estimates • Old UK reporting name | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/how-to-recover-stolen-cryptocurrency-guide | Indexed | No specific exception in automated pass | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/how-to-spot-crypto-scams | Excluded • Discovered – currently not indexed | Standalone HTML • verify byline and dates • Missing OG image • Missing canonical | Included by template • editorial review pending • standalone rewrite • social card |
| https://cipherstracers.com/blog/how-to-verify-cryptocurrency-company-legitimacy | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/incident-response-services-emergency-guide | Excluded • Crawled – currently not indexed | Two H1 elements | Review hold • noindex and exclude • body H1 becomes H2 |
| https://cipherstracers.com/blog/ledger-wallet-investigation-recovery-security-guide | Excluded • Soft 404 | No specific exception in automated pass | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/metamask-security-guide-protect-wallet-hacks-scams | Excluded • Discovered – currently not indexed | Old UK reporting name | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/pig-butchering-scams-complete-guide | New to map • status unknown | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/telegram-whatsapp-crypto-scam-awareness | New to map • status unknown | Malformed canonical and title | Included by template • editorial review pending • title and canonical fallback |
| https://cipherstracers.com/blog/trust-wallet-hacked-recovery-investigation-guide | Excluded • Discovered – currently not indexed | 35–45% recovery claim | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/understanding-ai-generated-financial-advertisements | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/blog/usdt-stablecoin-scams-security | New to map • status unknown | Malformed canonical and title | Included by template • editorial review pending • title and canonical fallback |
| https://cipherstracers.com/blog/where-to-report-crypto-fraud-complete-guide | Excluded • Discovered – currently not indexed | Old UK reporting name | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/who-can-recover-stolen-crypto-legitimate-experts | Excluded • Crawled – currently not indexed | 10–25% fee figure | Review hold • noindex and exclude |
| https://cipherstracers.com/blog/why-blockchain-tracing-does-not-guarantee-fund-recovery | Excluded • Discovered – currently not indexed | No specific exception in automated pass | Included by template • editorial review pending |
| https://cipherstracers.com/admin | Indexed | Utility • keep protected | Intentional noindex • exclude from XML |
| https://cipherstracers.com/track-case | Indexed | Utility • keep protected | Intentional noindex • exclude from XML |

### Historical resource failures

| URL | Prior finding |
| --- | --- |
| https://cipherstracers.com/og-image.jpg | Historical 404 • 19 Dec |
| https://cipherstracers.com/_next/image?url=https://images.unsplash.com/photo-1639754390422-a97d07219757?ixlib%3Drb-4.0.3%26ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA==&auto=format&fit=crop&w=1000&q=80&w=1920&q=75 | Historical image 404 • 21 Nov |
| https://cipherstracers.com/_next/image?url=https://images.unsplash.com/photo-1639754390422-a97d07219757?ixlib%3Drb-4.0.3%26ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA==&auto=format&fit=crop&w=1000&q=80&w=3840&q=75 | Historical image 404 • 23 Nov |

## 8. Educational map • 61 pages

The topic and title columns are research-led suggestions, not verified autocomplete or People Also Ask results. There are no measured search volumes, keyword difficulty scores or Trends results. The linked sources are starting points. They do not validate every claim or brand-specific instruction. Verify every link before publication. The general homepage, commercial intake, contact, about and reviews are outside this educational map. Only two standalone rewrites and three malformed article metadata overrides were implemented from it.

| URL | Topic | Proposed title / question | Description and related terms | Related reading |
| --- | --- | --- | --- | --- |
| https://cipherstracers.com/blog | fraud education library | Find a safety guide by situation | Choose between securing accounts, verifying a message and reporting a payment. | /resources · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/scam-help | scam response | What to do when a message looks suspicious | Check the sender and decide which provider to contact if money has moved. | /resources · [reference](https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams) |
| https://cipherstracers.com/glossary | fraud glossary | Fraud and wallet terms in plain language | Learn what a transaction hash, approval and recovery phrase mean. | /resources · [reference](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/) |
| https://cipherstracers.com/scam-types | scam categories | Recognise a scam by the request | Compare money demands, fake support and requests for account access. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help) |
| https://cipherstracers.com/resources | report fraud by country | Where to report suspected online fraud | Use official reporting channels and keep original evidence private. | /scam-help · [reference](https://www.reportfraud.police.uk/reporting-a-fraud/) |
| https://cipherstracers.com/guides/qr-code-scams | QR code scams | How to check a QR code before paying | Watch for replacement stickers and check the destination independently. | /scam-types/phishing-fake-websites · [reference](https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet) |
| https://cipherstracers.com/faq | scam reporting questions | Questions about reporting and privacy | Learn what to save, who can act and what information to keep secret. | /resources · [reference](https://complaint.ic3.gov/) |
| https://cipherstracers.com/case-studies | hypothetical examples | How evidence changes a fraud report | Use hypothetical examples to separate observations from conclusions. | /resources · [reference](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf?via=appscribed#page=53) |
| https://cipherstracers.com/scam-types/fake-investment-platforms | Fake forex trading platforms | Is the withdrawal fee real? | Check for fabricated balances and requests to pay more to unlock supposed profits. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/scam-types/pig-butchering-romance-baiting | Relationship scams | When an online partner asks for money | Discuss requests privately with someone you trust before transferring anything. | /resources · [reference](https://consumer.ftc.gov/articles/what-know-about-romance-scams) |
| https://cipherstracers.com/scam-types/telegram-whatsapp-social-media | Messaging scams | Is that group administrator genuine? | Check the account independently and ignore unexpected direct messages offering support. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams) |
| https://cipherstracers.com/scam-types/crypto-task-job-scams | Task scams | Why does a job require a crypto deposit? | Recognise fake earnings dashboards and requests to top up an account to release wages. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams) |
| https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning | AI impersonation | What if a caller sounds exactly like family? | Use a known contact route to verify an urgent demand before you pay. | /blog/how-ai-voice-cloning-is-used-in-financial-fraud · [reference](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) |
| https://cipherstracers.com/scam-types/wallet-drainers-seed-phrase-phishing | Wallet phishing | How to recognise a wallet drainer | Check the approval request and reject any site asking for secret words. | /resources · [reference](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/) |
| https://cipherstracers.com/scam-types/address-poisoning | Address poisoning | Which wallet address should I copy? | Verify the full destination independently instead of copying recent transaction history. | /resources · [reference](https://support.ledger.com/article/scams-targeting-crypto-holders) |
| https://cipherstracers.com/scam-types/usdt-stablecoin-fraud | Stablecoin payment fraud | Spotting a fake stablecoin payment | Confirm the asset and network through trusted tools instead of relying on a screenshot. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/scam-types/defi-exploits-rug-pulls | DeFi and rug pulls | What should I check before connecting a wallet? | Review permissions, withdrawal restrictions and who can change the contract. | /resources · [reference](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/) |
| https://cipherstracers.com/scam-types/sim-swap-account-takeover | SIM swaps | Why did my phone lose service unexpectedly? | Contact the carrier from another phone and check email, payment and recovery settings. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) |
| https://cipherstracers.com/scam-types/recovery-scams-advance-fee | Advance fee scams | Why am I asked to pay before receiving a refund? | Spot invented taxes and release fees and report follow-up contacts. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help) |
| https://cipherstracers.com/scam-types/government-prize-inheritance | Government impersonation | Do officials ask for Bitcoin ATM payments? | Reject urgent payment demands and check the agency’s published number. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2024/09/scammers-use-bitcoin-atms-steal-your-money) |
| https://cipherstracers.com/scam-types/bank-payment-fraud | Bank impersonation | What is a safe account transfer scam? | End the call and use the number on your bank card before moving funds. | /resources · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/scam-types/phishing-fake-websites | Phishing links | How to check a suspicious sign-in link | Open the provider independently and inspect account activity without using the message. | /guides/qr-code-scams · [reference](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf#page=1) |
| https://cipherstracers.com/scam-types/tech-support-fake-customer-service | Fake tech support | What if a pop-up says to call support? | Avoid remote access and contact the provider through a trusted route. | /resources · [reference](https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams) |
| https://cipherstracers.com/scam-types/social-media-marketplace-scams | Marketplace impersonation | Is that payment notification genuine? | Verify receipt inside your own account before shipping an item. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2026/12/last-minute-reminder-about-how-avoid-holiday-shopping-scams-online) |
| https://cipherstracers.com/scam-types/job-recruitment-scams | Recruitment fraud | How to check an unexpected job offer | Confirm the employer and question requests to buy equipment or send identity documents. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams) |
| https://cipherstracers.com/scam-types/business-fraud-email-compromise | Business email compromise | How to verify changed bank details | Use an established number to check changes and require a second payment reviewer. | /resources · [reference](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf#page=1) |
| https://cipherstracers.com/scam-types/identity-theft-synthetic-identities | Identity theft | What if a scammer has my personal information? | Secure account recovery settings and find official identity protection resources. | /resources · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/scam-types/online-shopping-delivery-scams | Online shopping fraud | How to check a store before checkout | Review the seller, payment protections and return policy independently. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2026/12/last-minute-reminder-about-how-avoid-holiday-shopping-scams-online) |
| https://cipherstracers.com/scam-types/charity-rental-travel-prize-scams | Rental and prize scams | Should I pay a deposit before verification? | Check property access, charity identity or prize terms outside the message. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/scam-types/mining-nft-airdrop-scams | Mining and giveaway scams | Why do I have to send crypto to receive a giveaway? | Spot fake rewards and upfront payment requests before connecting a wallet. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/blog/ai-cryptocurrency-scams-emerging-threats-warning-signs | AI crypto impersonation | How do I verify a video call about crypto? | Use a separate channel to check a caller and preserve suspicious messages. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) |
| https://cipherstracers.com/blog/blockchain-forensics-explained | Blockchain tracing limits | What blockchain tracing can tell you | Understand the limits of transaction records and prepare a useful report without exposing wallet secrets. | /resources · [reference](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf?via=appscribed#page=53) |
| https://cipherstracers.com/blog/blockchain-investigation-complete-guide | Blockchain investigation evidence | What belongs in a transaction timeline? | Record the network, hash and time. Separate wallet movements from identity assumptions. | /resources · [reference](https://complaint.ic3.gov/) |
| https://cipherstracers.com/blog/can-cryptocurrency-be-traced-blockchain-forensics | Public crypto transactions | Can every transfer be traced to a person? | Compare transaction records with the extra evidence needed to identify someone. | /resources · [reference](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf?via=appscribed#page=53) |
| https://cipherstracers.com/blog/can-stolen-bitcoin-be-recovered-expert-analysis | Bitcoin loss reporting | What can I do after a Bitcoin theft? | Contact the provider, save transaction records and reject unsupported recovery estimates. | /scam-types/recovery-scams-advance-fee · [reference](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help) |
| https://cipherstracers.com/blog/coinbase-scam-investigation-recovery-guide | Coinbase account protection | How to lock a compromised Coinbase account | Use official account controls and secure the linked email. Avoid callers who ask for codes. | /scam-types/recovery-scams-advance-fee · [reference](https://help.coinbase.com/en/coinbase/privacy-and-security/account-compromised/my-account-was-compromised?contactusbanner=false) |
| https://cipherstracers.com/blog/crypto-wallet-draining-prevention-recovery-guide | Malicious wallet approvals | Disconnecting a wallet and revoking approvals | Check permissions through official wallet documentation after an unfamiliar signature request. | /scam-types/recovery-scams-advance-fee · [reference](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/) |
| https://cipherstracers.com/blog/cryptocurrency-consumer-protection-practical-guide | Crypto consumer reporting | Who should receive a fraud report? | Choose a reporting route based on location and payment method. Save a copy of the report. | /resources · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/blog/cryptocurrency-wallet-security-best-practices | Wallet backup security | Wallet security and recovery phrase safety | Learn how to keep wallet backups private and recognise fake support requests. | /scam-types/wallet-drainers-seed-phrase-phishing · [reference](https://support.ledger.com/article/scams-targeting-crypto-holders) |
| https://cipherstracers.com/blog/cybersecurity-services-for-businesses-guide | Business account protection | A small business account security checklist | Assign responsibility for access reviews, backups and payment verification. | /resources · [reference](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf#page=1) |
| https://cipherstracers.com/blog/digital-forensics-services-complete-guide | Digital evidence preservation | What to save after an online scam | Keep original files and timestamps separate from the copies you redact for sharing. | /resources · [reference](https://complaint.ic3.gov/) |
| https://cipherstracers.com/blog/hardware-wallet-security-best-practices-guide | Hardware wallet safety | How to verify a hardware wallet prompt | Read destination and amount on the device and decline unfamiliar signing requests. | /scam-types/wallet-drainers-seed-phrase-phishing · [reference](https://support.ledger.com/article/scams-targeting-crypto-holders) |
| https://cipherstracers.com/blog/how-ai-voice-cloning-is-used-in-financial-fraud | Voice cloning fraud | How to check an emergency call from a relative | Hang up and use a saved number. Agree on a second contact if the person cannot answer. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) |
| https://cipherstracers.com/blog/how-to-identify-ai-deepfake-financial-fraud | Deepfake verification | How to verify a financial video message | Check the source and contact the institution directly before following payment instructions. | /blog/how-ai-voice-cloning-is-used-in-financial-fraud · [reference](https://syndication.finra.org/content/deepfakes-and-vishing-what-you-need-know-stay-protected) |
| https://cipherstracers.com/blog/how-to-recognize-cryptocurrency-recovery-scams | Refund scams | What if someone offers to return lost money? | Recognise repeat targeting, advance fees and fake authority claims after a loss. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help) |
| https://cipherstracers.com/blog/how-to-recover-money-from-crypto-scam | Payment disputes | Which payment provider should I call first? | Use your bank or payment app’s official contact route and ask what options remain. | /scam-types/recovery-scams-advance-fee · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/blog/how-to-recover-stolen-crypto-complete-guide | Crypto incident timeline | How to document a suspicious crypto transfer | Record dates, amounts and addresses. Discard claims about fixed recovery windows. | /scam-types/recovery-scams-advance-fee · [reference](https://complaint.ic3.gov/) |
| https://cipherstracers.com/blog/how-to-recover-stolen-cryptocurrency-guide | Stolen wallet response | First steps after an unauthorised wallet transfer | Protect accounts and preserve evidence before following instructions from strangers. | /scam-types/recovery-scams-advance-fee · [reference](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed) |
| https://cipherstracers.com/blog/how-to-spot-crypto-scams | Crypto warning signs | How to check a crypto offer before sending money | Recognise fake profits, impersonation and demands for extra fees before making a transfer. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/blog/how-to-verify-cryptocurrency-company-legitimacy | Company verification | How to check a financial company’s identity | Compare contact details with official listings and watch for clones of genuine firms. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/blog/incident-response-services-emergency-guide | Incident response | What to do after unauthorised account access | Secure email from a trusted device and document unusual activity for the provider. | /resources · [reference](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf#page=1) |
| https://cipherstracers.com/blog/ledger-wallet-investigation-recovery-security-guide | Ledger safety | How to recognise a fake Ledger support request | Keep recovery words private and verify support channels using manufacturer guidance. | /scam-types/wallet-drainers-seed-phrase-phishing · [reference](https://support.ledger.com/article/scams-targeting-crypto-holders) |
| https://cipherstracers.com/blog/metamask-security-guide-protect-wallet-hacks-scams | MetaMask security | What to check after a suspicious MetaMask connection | Distinguish site connections from token permissions and check each separately. | /scam-types/wallet-drainers-seed-phrase-phishing · [reference](https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/) |
| https://cipherstracers.com/blog/pig-butchering-scams-complete-guide | Romance investment fraud | When a relationship turns into investment advice | Recognise pressure to move conversations or funds to an unfamiliar trading site. | /resources · [reference](https://consumer.ftc.gov/articles/what-know-about-romance-scams) |
| https://cipherstracers.com/blog/telegram-whatsapp-crypto-scam-awareness | Chat group scams | Crypto scams in Telegram and WhatsApp groups | Check unsolicited messages, trading group invitations and suspicious links before sending money. | /resources · [reference](https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams) |
| https://cipherstracers.com/blog/trust-wallet-hacked-recovery-investigation-guide | Trust Wallet security | What if a stranger asks for wallet backup words? | Avoid fake support forms. Use the wallet’s own help menu and never share a secret phrase. | /scam-types/recovery-scams-advance-fee · [reference](https://support.ledger.com/article/scams-targeting-crypto-holders) |
| https://cipherstracers.com/blog/understanding-ai-generated-financial-advertisements | Fake celebrity endorsements | How to verify an investment advertisement | Look for the original announcement and verify the firm outside the advertising platform. | /blog/how-ai-voice-cloning-is-used-in-financial-fraud · [reference](https://syndication.finra.org/content/deepfakes-and-vishing-what-you-need-know-stay-protected) |
| https://cipherstracers.com/blog/usdt-stablecoin-scams-security | USDT safety | USDT scams and counterfeit tokens | Check the network and token identity before relying on a displayed USDT balance. | /resources · [reference](https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud) |
| https://cipherstracers.com/blog/where-to-report-crypto-fraud-complete-guide | International fraud reporting | Where to report online fraud by country | Compare US, UK and Australian reporting routes and choose the correct local authority. | /resources · [reference](https://www.reportfraud.police.uk/reporting-a-fraud/) |
| https://cipherstracers.com/blog/who-can-recover-stolen-crypto-legitimate-experts | Fraudulent recovery companies | How to check a recovery offer | Investigate advance fees, guaranteed outcomes and demands for secret wallet information. | /scam-types/recovery-scams-advance-fee · [reference](https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help) |
| https://cipherstracers.com/blog/why-blockchain-tracing-does-not-guarantee-fund-recovery | Tracing versus seizure | Why tracing cannot guarantee a refund | Understand which records a ledger provides and why tracing does not confer seizure powers. | /scam-types/recovery-scams-advance-fee · [reference](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf?via=appscribed#page=53) |

### Editorial priorities

Group articles around wallet protection, common online scams, AI impersonation, account security and consumer reporting. Keep educational links independent of sales intake. Distinguish the general tracing guide from the article on legal authority. Consolidate only when genuine duplication is confirmed. Make related links crawlable from topic hubs. The wallet security guide and /reviews lacked an observed incoming link. Confirm blog directory freshness before declaring an orphan. Review official reporting destinations quarterly and when agencies change names.

## 9. Technical work and test evidence

Production already used server-side article loading, published-only queries, missing-record notFound handling, paginated XML, XML escaping and separate database errors. The two legacy HTML pages bypassed that template. The two historical soft 404s rendered content but require fresh Google inspection after corrections. No intentional deletion or redirects for those articles.

Branch changes include a central URL and review policy, safe JSON serialization, visible review notices, current official reporting links, noindex headers for utilities, and a local admin draft checklist. The blog template now prefers the route URL over arbitrary CMS canonical overrides. Review any legitimate cross-post exceptions. Published blog bodies remain unchanged. CMS page copy and SEO fields were corrected separately. The checklist is advisory and cannot replace sanitization, authenticated role checks or database policies.

Structured data checks covered the two standalone Article objects and source review of BlogPosting, WebPage references, BreadcrumbList and WebSite. Unverified author markup was removed from dynamic articles. No new legal entity or FAQ schema was asserted. Confirm verified authors and organisation identity before adding those fields. No rich-result certification.

Three monitor tests and four fixture tests passed on the final review branch. The initial preview build command reached page data collection after lint and type checks. No successful Next.js preview. Recheck mobile widths, keyboard navigation, contrast, hydration, OG fetches, redirects, HTTP response codes, every external link, live 404s, protected routes and preview data isolation. Do not treat browser rendering as an HTTP status test.

The production scan observed 132 image elements including repeats. No missing alt attributes or confirmed broken completed loads appeared in that sampling. Lazy images, the accuracy of alternatives and all third-party assets were not fully verified. No horizontal overflow was detected at the desktop viewport. Descriptions were present and no exact duplicate titles or descriptions were detected. This does not rule out overlapping article bodies. There was no complete independent HTTP, mobile, field performance or accessibility certification.

The review code adds a 640 × 400 original SVG safety diagram and a 1200 × 630 WebP sharing card. It replaces the older About image reference, fills social-image gaps on selected templates and corrects the default dynamic article social image. The card was visually checked. This is not a full-site image conversion.

Seven Node tests passed again during this handoff. The three pre-existing monitor tests exercise valid maps, broken links and private or empty sitemap failures. Four new tests exercise safe URL and script serialization, the missing-post and failure paths, sitemap pagination with synthetic rows and metadata fallback handling. The database fixtures are isolated. The tests do not certify a successful production build or all authorization policies. Local Next.js, lint and TypeScript command attempts lacked installed dependencies. Parsing succeeded. The initial Vercel compile and warnings are not a build of the final commit.

### Changed files on the review branch

| File relative to repository root | Change | Purpose |
| --- | --- | --- |
| next.config.mjs | modified | Utility and reviews noindex response headers |
| public/blog/blockchain-forensics-explained.html | modified | Legacy HTML revision, Article JSON-LD, canonical, navigation and source links |
| public/blog/how-to-spot-crypto-scams.html | modified | Legacy HTML revision, Article JSON-LD, canonical, navigation and source links |
| public/safety-card.webp | added | Original diagram or sharing card |
| public/safety-path.svg | added | Original diagram or sharing card |
| scripts/education-policy.test.mjs | added | Four additional regression tests |
| src/components/home/HowWeHelp.tsx | modified | Correct UK reporting name and region |
| src/lib/educationPolicy.ts | added | Review holds, normalized URLs, three title and description overrides, JSON serialization |
| src/lib/safetyMetadata.ts | added | Restricted public title and description lookup with reviewed fallback |
| src/pages/about.tsx | modified | Remove placeholder, unverified team and partnership claims. Add consumer guidance and reviewed metadata |
| src/pages/admin/index.tsx | modified | Draft heading, metadata, duplicate title, source, image and factual review prompts |
| src/pages/blog/[slug].tsx | modified | Self canonical, held article noindex, safer heading and source treatment, official guidance links |
| src/pages/blog/index.tsx | modified | Shared social preview image and accessible description |
| src/pages/contact.tsx | modified | Contact privacy warning and metadata reader |
| src/pages/faq.tsx | modified | Shared social preview image and accessible description |
| src/pages/glossary.tsx | modified | Shared social preview image and accessible description |
| src/pages/index.tsx | modified | Withhold unverified homepage stories without deleting records. Website schema and metadata lookup |
| src/pages/resources.tsx | modified | Direct official reporting links and social card |
| src/pages/scam-help.tsx | modified | Shared social preview image and accessible description |
| src/pages/scam-types.tsx | modified | Shared social preview image and accessible description |
| src/pages/scam-types/[slug].tsx | modified | Shared social preview image and accessible description |
| src/pages/services.tsx | modified | Remove unverified product and investigative capability claims. Explain limitations and read metadata |
| src/pages/sitemap.xml.tsx | modified | Review exclusions, slug filtering and deduplication. Preserve pagination and server rendering |

### Initial preview warnings • excerpts, grouped by build log order

| File | Warning |
| --- | --- |
| Project | "vercel" found in project dependencies and will be ignored. |
| ./src/components/blog/CommentSection.tsx | 'setComments' is assigned a value but never used.  @typescript-eslint/no-unused-vars |
| ./src/components/home/SuccessStories.tsx | 'Award' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/integrations/supabase/client.ts | Forbidden non-null assertion.  @typescript-eslint/no-non-null-assertion |
| ./src/integrations/supabase/client.ts | Forbidden non-null assertion.  @typescript-eslint/no-non-null-assertion |
| ./src/pages/admin/index.tsx | Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to |
| ./src/pages/contact.tsx | 'value' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/pages/contact.tsx | 'phoneNumber' is assigned a value but never used.  @typescript-eslint/no-unused-vars |
| ./src/pages/report-scam.tsx | 'CardDescription' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/pages/report-scam.tsx | React Hook useEffect has a missing dependency: 'formData'. Either include it or remove the dependency array. You can also do a function |
| ./src/pages/report-scam.tsx | 'whatsappNumber' is assigned a value but never used.  @typescript-eslint/no-unused-vars |
| ./src/pages/report-scam.tsx | 'phoneNumber' is assigned a value but never used.  @typescript-eslint/no-unused-vars |
| ./src/pages/track-case.tsx | 'Separator' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | 'User' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | Unexpected any. Specify a different type.  @typescript-eslint/no-explicit-any |
| ./src/services/authService.ts | 'error' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | 'error' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | 'error' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | 'error' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/authService.ts | 'error' is defined but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/cmsMediaService.ts | 'uploadData' is assigned a value but never used.  @typescript-eslint/no-unused-vars |
| ./src/services/emailFollowupService.ts | 'referenceId' is defined but never used.  @typescript-eslint/no-unused-vars |

## 10. Source directory and record boundaries

These sources supported the topic review and safety copy. Use current primary documentation for any claim that changes over time. Brand-specific instructions require direct manufacturer verification. A matching Trust Wallet primary source was not established in this pass.

| Reference | Publication |
| --- | --- |
| 1 | https://consumer.ftc.gov/articles/what-do-if-you-were-scammed |
| 2 | https://complaint.ic3.gov/ |
| 3 | https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams |
| 4 | https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes |
| 5 | https://www.investor.gov/protect-your-investments/fraud/types-fraud/advance-fee-fraud |
| 6 | https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf#page=1 |
| 7 | https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams |
| 8 | https://www.reportfraud.police.uk/reporting-a-fraud/ |
| 9 | https://www.cyber.gov.au/submit-a-report |
| 10 | https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet |
| 11 | https://support.metamask.io/fr/more-web3/dapps/disconnect-wallet-from-a-dapp/ |
| 12 | https://consumer.ftc.gov/consumer-alerts/2026/08/have-you-lost-money-scam-watch-scammers-who-say-they-can-help |
| 13 | https://consumer.ftc.gov/consumer-alerts/2026/11/new-report-ftcs-work-protect-older-adults |
| 14 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf?via=appscribed#page=53 |
| 15 | https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself |
| 16 | https://support.ledger.com/article/scams-targeting-crypto-holders |
| 17 | https://help.coinbase.com/en/coinbase/privacy-and-security/account-compromised/my-account-was-compromised?contactusbanner=false |
| 18 | https://consumer.ftc.gov/articles/what-know-about-romance-scams |
| 19 | https://consumer.ftc.gov/consumer-alerts/2026/12/last-minute-reminder-about-how-avoid-holiday-shopping-scams-online |
| 20 | https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-avoid-task-scams?stay= |
| 21 | https://syndication.finra.org/content/deepfakes-and-vishing-what-you-need-know-stay-protected |
| 22 | https://www.reportfraud.police.uk/news/report-fraud-service-goes-live/ |
| 23 | https://consumer.ftc.gov/consumer-alerts/2024/09/scammers-use-bitcoin-atms-steal-your-money |

### Original SEO values for rollback only

| CMS page | Old title | Old description | Old keywords |
| --- | --- | --- | --- |
| about | About Cipher Trace \| Leading Crypto Intelligence by Mastercard | Learn about Cipher Trace's mission to protect the blockchain economy through advanced cryptocurrency intelligence and fraud prevention solutions. | Cipher Trace about, Mastercard crypto, blockchain company, crypto intelligence |
| home | Cipher Trace \| World-Class Blockchain Intelligence & Crypto Security | Leading blockchain intelligence platform for crypto security, scam recovery, and AML compliance. A Mastercard Company protecting the crypto economy. | Cipher Trace, blockchain intelligence, crypto security, cryptocurrency forensics, scam recovery |
| contact | Contact Cipher Trace \| Expert Blockchain Intelligence Solutions | Get in touch with Cipher Trace for professional blockchain intelligence, scam recovery, and cryptocurrency security solutions. | contact Cipher Trace, crypto help, blockchain support, fraud investigation |
| services | Cipher Trace Services \| AML Compliance & Blockchain Forensics | Comprehensive cryptocurrency AML compliance, blockchain forensics, threat intelligence, and fraud investigation services. | AML compliance, blockchain forensics, crypto investigation, threat intelligence |

The four original OG image values were blank. A separate CMS-before.json snapshot was captured before edits. This document includes the prior and replacement text for handoff. It is not a full database backup. Do not republish obsolete claims. No account credentials, case files, client messages, authentication tokens or environment values are included.
