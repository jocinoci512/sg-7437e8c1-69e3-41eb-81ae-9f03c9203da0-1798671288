// Older records must stay excluded if a database restore brings their old titles back.
const reviewedTitles = new Map<string, string>([
  ["can-stolen-bitcoin-be-recovered-expert-analysis", "Can a Bitcoin transaction be reversed after a scam?"],
  ["coinbase-scam-investigation-recovery-guide", "What to do after a suspicious Coinbase sign-in"],
  ["crypto-wallet-draining-prevention-recovery-guide", "Wallet drainer warning signs before and after signing"],
  ["cryptocurrency-consumer-protection-practical-guide", "Cryptocurrency Consumer Protection: A Practical Guide"],
  ["cybersecurity-services-for-businesses-guide", "How to evaluate a business cybersecurity proposal"],
  ["digital-forensics-services-complete-guide", "How to preserve digital evidence before an investigation"],
  ["how-to-recover-money-from-crypto-scam", "How to report a scam when you paid by bank and then crypto"],
  ["how-to-recover-stolen-crypto-complete-guide", "What to do first after discovering cryptocurrency theft"],
  ["how-to-recover-stolen-cryptocurrency-guide", "How to document a missing cryptocurrency transfer"],
  ["incident-response-services-emergency-guide", "Incident response planning for a compromised business account"],
  ["ledger-wallet-investigation-recovery-security-guide", "Ledger device lost or recovery phrase exposed?"],
  ["metamask-security-guide-protect-wallet-hacks-scams", "MetaMask permissions after a suspicious website visit"],
  ["trust-wallet-hacked-recovery-investigation-guide", "Trust Wallet security after an unexpected transfer"],
  ["where-to-report-crypto-fraud-complete-guide", "Where to report cryptocurrency fraud and what to include"],
  ["who-can-recover-stolen-crypto-legitimate-experts", "How to check a cryptocurrency recovery offer"],
]);

// Stored HTML contains literal omissions and broken tags. Preserve rows and URLs for review.
const incompleteBodies = new Set([
  "cryptocurrency-wallet-security-best-practices",
  "pig-butchering-scams-complete-guide",
  "telegram-whatsapp-crypto-scam-awareness",
  "usdt-stablecoin-scams-security"
]);
export const editorialHoldSlugs = new Set([...Array.from(reviewedTitles.keys()), ...Array.from(incompleteBodies)]);

export function isEditorialHold(slug: string, title?: string, description?: string | null): boolean {
  return incompleteBodies.has(slug) || reviewedTitles.has(slug) && (reviewedTitles.get(slug) !== title || !description?.trim());
}

export function usesReviewedCopy(slug: string): boolean {
  return reviewedTitles.has(slug) || ["blockchain-forensics-explained", "how-to-spot-crypto-scams",
    "bitcoin-atm-caller-cash-deposit-scam", "help-older-relative-after-scam"].includes(slug);
}

export function articleSummary<T extends { slug: string; excerpt: string | null; seo_description: string | null }>(post: T) {
  return usesReviewedCopy(post.slug) ? post.seo_description || null : post.excerpt;
}
