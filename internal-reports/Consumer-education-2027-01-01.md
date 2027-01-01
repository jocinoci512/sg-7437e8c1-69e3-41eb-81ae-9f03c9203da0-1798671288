# Consumer education release · 1 January 2027

**Production verified.** Nine existing guides expanded, no new articles, ten original diagrams. All 33 published records remain in the CMS. Four damaged posts have an editorial hold, leaving 29 in the blog listing. No database writes, schema changes, authentication changes, subscription purchases or production dependency changes.

## Search Console and sitemap

[Live XML](https://cipherstracers.com/sitemap.xml) returned HTTP 200. 65 unique URLs, previously 69. The only changes to membership were the four holds below. All nine updated guides appeared exactly once with a 2027-01-01 lastmod. No admin or preview routes. The earlier Search Console submission still showed 69 discovered URLs at inspection. This release used read-only URL Inspection and Test Live URL, without requesting indexing or resubmitting the sitemap.

| Existing guide | Recorded Google index status | Live inspection |
|---|---|---|
| [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Unknown to Google | Page can be indexed, 1 valid breadcrumb item |
| [sim-swap-account-takeover](https://cipherstracers.com/scam-types/sim-swap-account-takeover) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [ai-deepfake-voice-cloning](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning) | Indexed at inspection | Page can be indexed, 1 valid breadcrumb item |
| [bank-payment-fraud](https://cipherstracers.com/scam-types/bank-payment-fraud) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [business-fraud-email-compromise](https://cipherstracers.com/scam-types/business-fraud-email-compromise) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [government-prize-inheritance](https://cipherstracers.com/scam-types/government-prize-inheritance) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |
| [charity-rental-travel-prize-scams](https://cipherstracers.com/scam-types/charity-rental-travel-prize-scams) | Discovered, currently not indexed | Page can be indexed, 1 valid breadcrumb item |

An earlier crawl can cover older text. The live tests establish current eligibility only. Check again when Google refreshes the records. No ranking prediction.

## Editorial holds and preservation

The four bodies below contain literal ellipses between incomplete words and broken HTML in the CMS itself, confirmed independently against public output. The wallet text also contains an unsupported outcome generalization, and the USDT fragment makes an absolute claim about fees. No verified complete original was available here. Keep the originals intact. Recover an authorized full revision or review an evidence-based repair individually before removing each slug from incompleteBodies in src/lib/editorialHolds.ts. Check related links, direct rendering, citations, author, dates and the sitemap after restoration.

- [cryptocurrency-wallet-security-best-practices](https://cipherstracers.com/blog/cryptocurrency-wallet-security-best-practices) — HTTP 200, self-canonical, noindex, follow. Direct access retained.
- [pig-butchering-scams-complete-guide](https://cipherstracers.com/blog/pig-butchering-scams-complete-guide) — HTTP 200, self-canonical, noindex, follow. Direct access retained.
- [telegram-whatsapp-crypto-scam-awareness](https://cipherstracers.com/blog/telegram-whatsapp-crypto-scam-awareness) — HTTP 200, self-canonical, noindex, follow. Direct access retained.
- [usdt-stablecoin-scams-security](https://cipherstracers.com/blog/usdt-stablecoin-scams-security) — HTTP 200, self-canonical, noindex, follow. Direct access retained.

## Build and verification

- [Pull request 4](https://github.com/jocinoci512/sg-7437e8c1-69e3-41eb-81ae-9f03c9203da0-1798671288/pull/4) from 0b66526b0304b1284a5da7ad470901b6437a5f74. Tested revision b191ff77addec8cc3b9d72c1e3f9f85bb953e3ad. Production merge f9ebd059a46626d0073e34b2000e2528def4239c. Vercel preview dpl_DvPgMXS41gfnZjsyFvtyP8VTh5x1 and production dpl_UBv5ooYtXUuHTsY2bikiNvVTChZd reached READY. The canonical domain resolved to that production deployment. A subsequent documentation-only commit may advance main.
- Next.js production build passed compilation, lint and type stages with existing warnings. The first local Chromium executable was absent. The preview used isolated test-only Playwright Core 1.51.1 and Chromium 133, installed under /tmp outside the app. An early script failed to resolve encoded bracket filenames. The corrected script passed the final preview. No app package or lockfile changes.
- scripts/check-education.cjs tested all nine guide routes at 375 × 812 and 1440 × 960. All 18 passed with built HTML, CSS, JS and actual WebPs. Assertions cover horizontal overflow, image decode, alt text, lazy loading, heading count, full added paragraphs, anchor destinations, title, description, canonical, Open Graph image, robots, Article and BreadcrumbList. These are browser viewport simulations, not physical devices or a full accessibility audit.
- All nine live guides returned 200 and passed browser checks for horizontal fit, self-canonical, rendered H1 and artwork. All ten images decoded at 1080 pixels wide. Checked live JSON-LD, anchor URLs and metadata. All added internal destinations were in the original successful HTTP fetch set. Three existing sitemap tests and isolated hold regression checks passed. Hold-only routes received direct browser, HTML and robots checks. No layout changes were made to those articles.
- Compared all CMS publication forms before release, then verified the signed-in Blog tab, 33 published records, opening a post, Cancel and the SEO settings list after deployment. No save, account change, upload or private case test. All content additions live in src/data/consumerChecks.ts and the existing scam-type template.
- Reviewed the 26 distinct new external sources via primary sites including the FTC, FBI, FINRA, Investor.gov, Google, IRS, Federal Student Aid, PayPal, Zelle and Cash App. A CISA PDF could not be opened directly and was replaced by a verified Google passkey guide. Reporting and account portals were checked as destinations only. No forms submitted. Four pre-existing links could not be directly confirmed by the research tool (CISA phishing, CNN, NPR and USPIS). They were not used as sole evidence for added content. Retained pending separate confirmation. This is not evidence of a 404.
- The unchanged global navigation and pre-existing service links remain separate from the educational additions. No new intake, promotional recovery offers or guarantees. The site’s older false-positive sitemap submissions are outside this change.

## Decision record

All nine drafts were read in full. Compared the full stored bodies, titles, SEO titles, descriptions and keyword fields of 33 published CMS posts. Reviewed the public HTML of those 33 URLs, 22 scam guides and the QR guide. Two blog paths have separate static public bodies. All 56 public paths returned HTTP 200 before changes. No new article, URL or post was required. No CMS record was written or deleted.

| Draft | Decision |
|---|---|
| 1. Calendar invitations | The phishing guide already described urgent messages. Added a calendar control and separate-contact example. |
| 2. Sign-in sessions and MFA | The SIM swap guide covered phone loss. Added a sign-in prompt decision and session review. |
| 3. AI impersonation | Existing voice, deepfake and ad articles already cover general red flags. The new example separates identification from payment approval. Profile checks stay with marketplace safety and generated websites with phishing. |
| 4. Bank alerts and changed payment instructions | Split buyer-credit checks and supplier call-back procedures between existing consumer and business pages. |
| 5. Payment apps | Existing marketplace text covered fake sellers. Added a seller decision before dispatch, mistaken-payment handling and provider comparisons. |
| 6. Tolls and deliveries | Existing text mentioned redelivery. Added toll verification, original-order tracking and US text reporting. |
| 7. Seasonal shopping | Expanded the same shopping page with total cost, returns and giveaway checks. No holiday-specific doorway. |
| 8. Student loans and taxes | Added a US-specific choice of official federal account without promising eligibility. |
| 9. Vacation bookings | The rental guide mentioned copied listings. Added a two-host test and a second-deposit example. |

## Keyword coverage

None of the 45 complete phrases appeared in the baseline text comparison after case, whitespace and tag normalization. Similar topics were already present. “Exact” means the phrase appears in the added heading, paragraph or metadata, ignoring case. “Intent” means the page answers the question in natural wording. 16 exact matches and 29 intent matches. No volume, difficulty or ranking claims.

| Draft | Phrase | Primary destination | Coverage |
|---|---|---|---|
| 1 | Calendar phishing | [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Exact |
| 1 | Calendar invite scams | [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Intent |
| 1 | How to recognize a calendar phishing scam | [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Intent |
| 2 | Session hijacking phishing | [sim-swap-account-takeover](https://cipherstracers.com/scam-types/sim-swap-account-takeover) | Intent |
| 2 | MFA bypass phishing | [sim-swap-account-takeover](https://cipherstracers.com/scam-types/sim-swap-account-takeover) | Exact |
| 2 | How to protect your accounts from session hijacking | [sim-swap-account-takeover](https://cipherstracers.com/scam-types/sim-swap-account-takeover) | Intent |
| 2 | How to recognize MFA phishing | [sim-swap-account-takeover](https://cipherstracers.com/scam-types/sim-swap-account-takeover) | Intent |
| 3 | AI-generated scam websites | [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Exact |
| 3 | Live video deepfake scams | [ai-deepfake-voice-cloning](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning) | Exact |
| 3 | Fake celebrity investment ads | [ai-deepfake-voice-cloning](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning) | Exact |
| 3 | AI-generated phishing emails | [phishing-fake-websites](https://cipherstracers.com/scam-types/phishing-fake-websites) | Exact |
| 3 | How to verify an emergency phone call | [ai-deepfake-voice-cloning](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning) | Intent |
| 3 | How to identify fake social media profiles | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 3 | How to verify a celebrity investment advertisement | [ai-deepfake-voice-cloning](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning) | Intent |
| 4 | Fake bank credit messages | [bank-payment-fraud](https://cipherstracers.com/scam-types/bank-payment-fraud) | Exact |
| 4 | Business sender spoofing | [business-fraud-email-compromise](https://cipherstracers.com/scam-types/business-fraud-email-compromise) | Intent |
| 4 | Fake bank security alerts | [bank-payment-fraud](https://cipherstracers.com/scam-types/bank-payment-fraud) | Intent |
| 4 | How to identify a fake bank security alert | [bank-payment-fraud](https://cipherstracers.com/scam-types/bank-payment-fraud) | Intent |
| 4 | How to verify changed payment instructions | [business-fraud-email-compromise](https://cipherstracers.com/scam-types/business-fraud-email-compromise) | Exact |
| 4 | How to recognize a safe account scam | [bank-payment-fraud](https://cipherstracers.com/scam-types/bank-payment-fraud) | Intent |
| 5 | PayPal scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Zelle scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Cash App scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Fake PayPal payment confirmation | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Exact |
| 5 | Fake payment confirmation scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Fake payment refund messages | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Mobile payment scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | Payment app impersonation scams | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 5 | How to recognize a fake payment confirmation | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Exact |
| 5 | How to identify fake payment refund messages | [social-media-marketplace-scams](https://cipherstracers.com/scam-types/social-media-marketplace-scams) | Intent |
| 6 | Unpaid toll text scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 6 | What to do if you receive a fake toll text | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Exact |
| 6 | How to report a phishing text message | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 6 | How to recognize fake delivery notifications | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 6 | Holiday delivery scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 7 | Black Friday scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 7 | Cyber Monday scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 7 | Christmas scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 7 | Holiday shopping scams | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Exact |
| 7 | Fake holiday giveaways | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Exact |
| 7 | How to identify fake online shopping websites | [online-shopping-delivery-scams](https://cipherstracers.com/scam-types/online-shopping-delivery-scams) | Intent |
| 8 | Student loan scams | [government-prize-inheritance](https://cipherstracers.com/scam-types/government-prize-inheritance) | Exact |
| 8 | Fake student loan forgiveness messages | [government-prize-inheritance](https://cipherstracers.com/scam-types/government-prize-inheritance) | Intent |
| 8 | Fake tax refund messages | [government-prize-inheritance](https://cipherstracers.com/scam-types/government-prize-inheritance) | Exact |
| 9 | Vacation booking scams | [charity-rental-travel-prize-scams](https://cipherstracers.com/scam-types/charity-rental-travel-prize-scams) | Exact |

## Titles, descriptions and source register

### [Calendar phishing and fake sign-in pages | Cipher Trace](https://cipherstracers.com/scam-types/phishing-fake-websites)

Check an unexpected meeting invitation, limit calendar spam and respond to a fake login page without using the sender’s links.

**A meeting invite says your subscription renews today**

- [Google Calendar invitation and spam settings](https://support.google.com/calendar/answer/13155911?co=GENIE.Platform%3DDesktop&hl=EN)
- [FTC advice on suspicious emails](https://consumer.ftc.gov/consumer-alerts/2021/03/spotting-scammy-emails)
- [Check unfamiliar sessions and approvals](https://cipherstracers.com/scam-types/sim-swap-account-takeover)
- [Verify a delivery or toll message](https://cipherstracers.com/scam-types/online-shopping-delivery-scams)

### [Account takeover, MFA prompts and SIM swaps | Cipher Trace](https://cipherstracers.com/scam-types/sim-swap-account-takeover)

Respond to an unexpected sign-in request, check active sessions and secure your account if your phone number or password is compromised.

**You declined a sign-in. What should you check next?**

- [Google’s guide to reviewing sessions](https://support.google.com/accounts/answer/3067630?hl=en-EN)
- [Google’s guide to setting up passkeys](https://support.google.com/accounts/answer/13548313?hl=en)
- [Recognize a phishing invitation](https://cipherstracers.com/scam-types/phishing-fake-websites)

### [Deepfake calls and celebrity investment ads | Cipher Trace](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning)

Check a live video request, verify an emergency call and investigate a claimed celebrity endorsement before you send money.

**Live video deepfake scams and fake celebrity investment ads**

- [FINRA guidance on deepfakes and voice fraud](https://syndication.finra.org/content/deepfakes-and-vishing-what-you-need-know-stay-protected)
- [FTC family emergency guidance](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes)
- [Investor.gov investment checks](https://www.investor.gov/protect-your-investments/fraud/protect-your-money)
- [Confirm new supplier details](https://cipherstracers.com/scam-types/business-fraud-email-compromise)
- [Check a financial advertisement](https://cipherstracers.com/blog/understanding-ai-generated-financial-advertisements)
- [Respond to a cloned voice](https://cipherstracers.com/blog/how-ai-voice-cloning-is-used-in-financial-fraud)

### [Fake bank alerts and safe account scams | Cipher Trace](https://cipherstracers.com/scam-types/bank-payment-fraud)

Check a credit or fraud alert in your own banking app, spot a safe account scam and explain suspicious transfers to your bank.

**Fake bank credit messages and requests to pay money back**

- [FTC warning about fake bank calls](https://consumer.ftc.gov/consumer-alerts/2024/06/got-call-about-fraud-activity-your-bank-account-it-could-be-scammer)
- [Check a payment before shipping](https://cipherstracers.com/scam-types/social-media-marketplace-scams)

### [Supplier payment changes and email fraud | Cipher Trace](https://cipherstracers.com/scam-types/business-fraud-email-compromise)

Verify changed payment instructions with a known supplier contact, separate approval from data entry and respond to a misdirected transfer.

**How to verify changed payment instructions**

- [FBI business email compromise guidance](https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise)
- [FBI IC3 business payment fraud reporting](https://www.ic3.gov/CrimeInfo/BEC)
- [Verify a live video request](https://cipherstracers.com/scam-types/ai-deepfake-voice-cloning)
- [Preserve an original invoice email](https://cipherstracers.com/blog/digital-forensics-services-complete-guide)

### [Payment app scams and fake marketplace profiles | Cipher Trace](https://cipherstracers.com/scam-types/social-media-marketplace-scams)

Verify a payment before shipping, handle unexpected refund messages and check whether a marketplace profile belongs to someone you know.

**How to recognize a fake payment confirmation**

- [FTC guidance for online sellers](https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam)
- [PayPal email checks](https://www.paypal.com/us/cshelp/article/how-do-i-spot-a-fake-fraudulent-or-phishing-paypal-email-or-website-help164)
- [Zelle payment education](https://www.zelle.com/digital-payment-education)
- [Cash App reporting steps](https://cash.app/learn/protect-your-money/what-to-do-if-you-get-scammed-and-how-to-get-your-money-back)
- [Check a bank credit message](https://cipherstracers.com/scam-types/bank-payment-fraud)

### [Fake delivery texts, toll scams and online stores | Cipher Trace](https://cipherstracers.com/scam-types/online-shopping-delivery-scams)

Verify a delivery or toll text, report suspicious messages and check an unfamiliar store or holiday giveaway before you pay.

**What to do if you receive a fake toll text**

- [FTC toll text guidance](https://consumer.ftc.gov/consumer-alerts/2024/05/text-about-overdue-toll-charges-probably-scam)
- [FTC delivery text guidance](https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam)
- [How to report a phishing text](https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages)
- [Report fraud to the US FTC](https://reportfraud.ftc.gov/)
- [Check a suspicious sign-in page](https://cipherstracers.com/scam-types/phishing-fake-websites)

**Holiday shopping scams and fake holiday giveaways**

- [FTC online shopping checklist](https://consumer.ftc.gov/articles/online-shopping)
- [FTC prize scam warning](https://consumer.ftc.gov/consumer-alerts/2025/06/dont-pay-prize-scam)
- [Check a marketplace payment](https://cipherstracers.com/scam-types/social-media-marketplace-scams)

### [Government scams, student loans and fake tax refunds | Cipher Trace](https://cipherstracers.com/scam-types/government-prize-inheritance)

Verify US loan and tax messages through official portals and recognize government impersonation, inheritance and prize scams.

**Student loan scams and fake tax refund messages**

- [Federal Student Aid scam guidance](https://studentaid.gov/articles/scams/)
- [Open StudentAid.gov](https://studentaid.gov/)
- [IRS impersonation warnings](https://www.irs.gov/newsroom/beware-of-scammers-posing-as-the-irs)
- [Check your IRS refund](https://www.irs.gov/refunds)
- [Review account sessions](https://cipherstracers.com/scam-types/sim-swap-account-takeover)

### [Rental and vacation scams, charity and prize checks | Cipher Trace](https://cipherstracers.com/scam-types/charity-rental-travel-prize-scams)

Check vacation bookings and rental deposits, recognize fake charity appeals and spot prize offers that demand an upfront payment.

**Vacation booking scams when two hosts list the same home**

- [FTC rental listing checks](https://consumer.ftc.gov/articles/rental-listing-scams)
- [FTC travel scam guidance](https://consumer.ftc.gov/articles/avoid-scams-when-you-travel)
- [Check a payment request](https://cipherstracers.com/scam-types/bank-payment-fraud)

## Artwork and rights

Ten original vector diagrams created for this project using custom geometric paths and rasterized lettering, exported as WebP with Sharp. No stock images, third-party logos, actual accounts, people, client records or evidence. No external image attribution or license purchase required. Each 1080 × 550 image uses a fluid width, intrinsic dimensions and lazy loading. Use the diagrams as illustrations only.

| File | Bytes | Alt text |
|---|---:|---|
| [/guides/check-calendar.webp](https://cipherstracers.com/guides/check-calendar.webp) | 14008 | An unexpected calendar invitation is checked by calling a known contact. |
| [/guides/check-sessions.webp](https://cipherstracers.com/guides/check-sessions.webp) | 12960 | An unexpected phone prompt leads to a separate review of account security settings. |
| [/guides/check-video.webp](https://cipherstracers.com/guides/check-video.webp) | 14078 | A live video request is checked on a separate call to a number already on file. |
| [/guides/check-bank.webp](https://cipherstracers.com/guides/check-bank.webp) | 11376 | Compare a credit alert on a phone with the transaction history at your bank. |
| [/guides/check-supplier.webp](https://cipherstracers.com/guides/check-supplier.webp) | 14310 | A change request in an invoice email is verified using the supplier number on file. |
| [/guides/check-payment.webp](https://cipherstracers.com/guides/check-payment.webp) | 11350 | A payment notice is compared with the seller’s own account activity before goods change hands. |
| [/guides/check-toll.webp](https://cipherstracers.com/guides/check-toll.webp) | 12764 | A toll payment message leads to an independent search of the official toll account. |
| [/guides/check-shopping.webp](https://cipherstracers.com/guides/check-shopping.webp) | 10690 | A discounted shopping cart is compared with the seller’s full purchase and return terms. |
| [/guides/check-notice.webp](https://cipherstracers.com/guides/check-notice.webp) | 13856 | A loan or tax notice is verified through a separate official account. |
| [/guides/check-booking.webp](https://cipherstracers.com/guides/check-booking.webp) | 12810 | A rental listing is checked against the property address and independent booking records. |
