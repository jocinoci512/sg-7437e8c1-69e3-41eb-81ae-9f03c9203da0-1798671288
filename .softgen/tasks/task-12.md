---
title: PDF Keyword Content Expansion
status: in_progress
priority: high
type: f
...
y, not a live keyword tool — do not fabricate search volumes or rankings when writing these.

## Progress Log
**Article 1 of 22 — "Pig Butchering Scams: A Complete Guide"**: COMPLETE. slug `pig-butchering-scams-complete-guide`. Full content, all SEO fields (title/description/canonical/keyword/alt/og/twitter/word_count/read_time), table_of_contents, 2 FAQ items, featured image generated. Draft, not published.

**Article 2 of 22 — "Cryptocurrency Wallet Security: Best Practices"**: COMPLETE. slug `cryptocurrency-wallet-security-best-practices`. Full content (why it matters, seed phrases/private keys, cold vs hot wallets + 2FA, wallet drainer attacks + references), all SEO fields, table_of_contents, 1 FAQ item, featured image generated. Draft, not published.

**Article 3 of 22 — "Telegram and WhatsApp Cryptocurrency Scam Awareness"**: COMPLETE. slug `telegram-whatsapp-crypto-scam-awareness`. Full content (why scammers target these platforms, common scam patterns, warning signs, what to do + references), all SEO fields, table_of_contents, 1 FAQ item, featured image generated. Draft, not published. NOTE: user also asked for an article on "cryptocurrency recovery scams" this session — not created as a new entry since it already exists as one of the original 8 drafts (`how-to-recognize-cryptocurrency-recovery-scams`); this topic was substituted to avoid duplication.

**Article 4 of 22 — "Understanding USDT Scams and Stablecoin Security"**: COMPLETE. slug `usdt-stablecoin-scam-security`. Full content (why stablecoins are targeted, common scam patterns, warning signs, what to do + references), all SEO fields, table_of_contents, 1 FAQ item, featured image generated. Draft, not published.

**Root cause finally identified for this session's repeated SQL/file failures**: Postgres returned a precise error — "Character with value 0x0a must be escaped" — confirming literal newline characters were being injected into what should have been single-line SQL/JSON content mid-transmission. This explains the entire session's intermittent truncation/scrambling failures (SQL statements, the check-site-health.ts script, the analytics view). Workaround that reliably succeeds: keep every statement genuinely short and submit content in small incremental chunks (append-style UPDATEs) rather than one large statement — this is why the 4-chunk content build succeeded where single large INSERTs failed repeatedly.

**Infrastructure improvements this session**:
- Confirmed `sitemap.xml.tsx` is already fully dynamic (server-rendered per request from published `blog_posts`) — no separate "auto-update" script was needed or built, avoiding redundant code.
- Added a Related Articles section to the admin preview page (`admin/preview/[slug].tsx` + `PreviewArticleBody.tsx`), same-category matching — this is where drafts are actually viewable before publishing.
- Added Article JSON-LD structured data, `og:type`, `og:url`, and Twitter Card tags to the public blog template (`blog/[slug].tsx`) — improves real indexability for every article, current and future.

**Fixed this session**: pre-existing TypeScript error in `cmsAuditService.ts` — `types.ts` was missing a re-export of the `Json` type from `database.types.ts`; added it.

**Remaining backlog**: 18 of 22 articles not yet started.