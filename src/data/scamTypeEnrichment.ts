import { SOURCES, type ScamSource } from "./sources";

export const extraAliases: Record<string, string[]> = {
  "fake-investment-platforms": [
    "Investment scam", "Investment fraud", "Online investment scam", "Crypto investment scam", "Crypto trading scam",
    "Fake crypto trading platform", "Fake trading platform", "Trading scam", "Forex scam", "Forex trading fraud",
    "Fake Forex broker", "Stock market scam", "Binary options fraud", "Ponzi scheme", "Pyramid scheme",
    "Crypto Ponzi scheme", "Crypto pyramid scheme", "Investment platform fraud", "Fake financial advisor",
    "High-yield investment scam", "Unregulated investment broker", "Fake investment website",
    "Real estate investment fraud", "Retirement investment scam", "AI trading scam", "AI investment scam",
    "Fake trading bot", "Copy trading scam", "Fake crypto exchange", "Fake crypto wallet",
  ],
  "pig-butchering-romance-baiting": [
    "Pig butchering scam", "Romance scam", "Romance fraud", "Online dating scam", "Love scam", "Catfishing scam",
    "Military romance scam", "Celebrity romance scam", "Facebook romance scam", "WhatsApp romance scam",
    "Telegram romance scam", "Tinder scam", "Dating app scams", "Crypto romance scam", "Crypto romance fraud",
    "Fake relationship scam", "AI romance scam", "Deepfake romance scam",
  ],
  "telegram-whatsapp-social-media": ["Crypto giveaway scam", "Crypto impersonation", "Fake giveaway scam"],
  "crypto-task-job-scams": ["Task scam"],
  "ai-deepfake-voice-cloning": [
    "AI scams", "AI fraud", "Artificial intelligence scams", "Deepfake scam", "AI voice scam", "Voice cloning scam",
    "Deepfake video fraud", "Fake video call scam", "AI-powered fraud", "AI chatbot scam", "AI phone call scam",
    "AI cryptocurrency scam", "AI celebrity scam",
  ],
  "wallet-drainers-seed-phrase-phishing": ["Crypto phishing", "Crypto wallet drainer"],
  "usdt-stablecoin-fraud": ["USDT scam", "Tether scam"],
  "defi-exploits-rug-pulls": ["Crypto rug pull", "DeFi scam", "Ethereum scam", "Solana scam", "BNB scam", "Crypto exchange hack"],
  "sim-swap-account-takeover": ["Bank account takeover", "Account takeover prevention"],
  "recovery-scams-advance-fee": [
    "Recovery scam", "Crypto recovery scam", "Fund recovery fraud", "Fake recovery company", "Fake recovery agent",
    "Fake cryptocurrency investigator", "Fake blockchain investigator", "Fake asset recovery service",
    "Fraudulent recovery website", "Fake government recovery program", "Advance-fee recovery scam",
    "Secondary scam", "Refund recovery fraud",
  ],
  "government-prize-inheritance": [
    "Government impersonation scam", "Police impersonation scam", "FBI impersonation scam", "IRS scam",
    "Tax refund scam", "Social Security scam", "Fake law firm scam", "Celebrity impersonation scam",
    "Crypto ATM scam", "Inheritance scam",
  ],
};

export const sourcesBySlug: Record<string, ScamSource[]> = {
  "fake-investment-platforms": [SOURCES.ftcCrypto, SOURCES.brokercheck, SOURCES.fca],
  "pig-butchering-romance-baiting": [SOURCES.propublica, SOURCES.ftcRomance],
  "telegram-whatsapp-social-media": [SOURCES.ftcCrypto],
  "crypto-task-job-scams": [SOURCES.ftcJobs],
  "ai-deepfake-voice-cloning": [SOURCES.cnn, SOURCES.npr],
  "wallet-drainers-seed-phrase-phishing": [SOURCES.ftcCrypto, SOURCES.cisa],
  "usdt-stablecoin-fraud": [SOURCES.ftcCrypto],
  "defi-exploits-rug-pulls": [SOURCES.ic3Report2024],
  "sim-swap-account-takeover": [SOURCES.ftcIdentity],
  "recovery-scams-advance-fee": [SOURCES.ftcCrypto, SOURCES.ic3],
  "government-prize-inheritance": [SOURCES.irs, SOURCES.ssa],
};