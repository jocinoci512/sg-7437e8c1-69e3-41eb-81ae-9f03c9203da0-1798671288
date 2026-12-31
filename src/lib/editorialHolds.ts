export const editorialHoldSlugs = new Set([
  "can-stolen-bitcoin-be-recovered-expert-analysis",
  "coinbase-scam-investigation-recovery-guide",
  "crypto-wallet-draining-prevention-recovery-guide",
  "cryptocurrency-consumer-protection-practical-guide",
  "cybersecurity-services-for-businesses-guide",
  "digital-forensics-services-complete-guide",
  "how-to-recover-money-from-crypto-scam",
  "how-to-recover-stolen-crypto-complete-guide",
  "how-to-recover-stolen-cryptocurrency-guide",
  "incident-response-services-emergency-guide",
  "ledger-wallet-investigation-recovery-security-guide",
  "metamask-security-guide-protect-wallet-hacks-scams",
  "trust-wallet-hacked-recovery-investigation-guide",
  "where-to-report-crypto-fraud-complete-guide",
  "who-can-recover-stolen-crypto-legitimate-experts",
]);

export function isEditorialHold(slug: string): boolean {
  return editorialHoldSlugs.has(slug);
}