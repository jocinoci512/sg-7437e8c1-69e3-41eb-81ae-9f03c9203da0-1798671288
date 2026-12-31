export const origin = "https://cipherstracers.com";
const pendingReview = new Set([
  "can-stolen-bitcoin-be-recovered-expert-analysis",
  "coinbase-scam-investigation-recovery-guide",
  "crypto-wallet-draining-prevention-recovery-guide",
  "cryptocurrency-consumer-protection-practical-guide",
  "how-to-recover-money-from-crypto-scam",
  "how-to-recover-stolen-crypto-complete-guide",
  "metamask-security-guide-protect-wallet-hacks-scams",
  "trust-wallet-hacked-recovery-investigation-guide",
  "where-to-report-crypto-fraud-complete-guide",
  "who-can-recover-stolen-crypto-legitimate-experts",
  "how-to-recover-stolen-cryptocurrency-guide",
  "ledger-wallet-investigation-recovery-security-guide",
  "incident-response-services-emergency-guide",
  "digital-forensics-services-complete-guide",
  "cybersecurity-services-for-businesses-guide"
]);
export const held = (slug: string) => pendingReview.has(slug);
export const articleUrl = (slug: string) => origin + "/blog/" + encodeURIComponent(slug);
export const cleanup: Record<string, [string, string]> = {
  "cryptocurrency-wallet-security-best-practices": ["Wallet security and recovery phrase safety", "Learn how to keep wallet backups private and recognise fake support requests."],
  "telegram-whatsapp-crypto-scam-awareness": ["Crypto scams in Telegram and WhatsApp groups", "Check unsolicited messages, trading group invitations and suspicious links before sending money."],
  "usdt-stablecoin-scams-security": ["USDT scams and counterfeit tokens", "Check the network and token identity before relying on a displayed USDT balance."]
};
export const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
