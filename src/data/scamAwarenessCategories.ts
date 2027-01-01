export interface ScamAwarenessCategory {
  id: string;
  title: string;
  image: string;
  alt: string;
  summary: string;
  examples: string[];
  warningSigns: string[];
  prevention: string;
  href: string;
}

export const scamAwarenessCategories: ScamAwarenessCategory[] = [
  {
    id: "crypto",
    title: "Cryptocurrency scams",
    image: "/generated/awareness-crypto-scams.png",
    alt: "Line illustration of a digital wallet with a suspicious outgoing transfer, representing cryptocurrency scams",
    summary:
      "Fake exchanges, draining contracts and phishing sites that exist only to move coins out of a real wallet.",
    examples: [
      "Fake cryptocurrency exchanges",
      "Wallet draining and seed phrase phishing",
      "USDT and stablecoin scams",
      "NFT and airdrop scams",
    ],
    warningSigns: [
      "Any request for your seed phrase or private key, for any reason",
      "A site asking you to connect your wallet to claim a surprise airdrop",
      "Guaranteed returns or mining yields far above the market",
    ],
    prevention: "Never type a seed phrase into a website. Verify a platform's domain and licensing before depositing.",
    href: "/scam-types/wallet-drainers-seed-phrase-phishing",
  },
  {
    id: "romance",
    title: "Romance & relationship scams",
    image: "/generated/awareness-romance-scams.png",
    alt: "Line illustration of two profile icons separated by a broken connection, representing romance scams",
    summary:
      "An online-only relationship, built over weeks, that is eventually used to introduce an investment or an emergency.",
    examples: [
      "Online dating scams and catfishing",
      "Military and celebrity impersonation",
      "Romance investment scams",
      "Family emergency scams",
    ],
    warningSigns: [
      "A partner you've never met in person who avoids video calls",
      "Conversation steers toward a specific trading platform",
      "A sudden emergency that only money can fix",
    ],
    prevention: "Treat any online-only relationship that requests money or investment as a reason to pause and verify independently.",
    href: "/scam-types/pig-butchering-romance-baiting",
  },
  {
    id: "investment",
    title: "Investment & trading scams",
    image: "/generated/awareness-investment-fraud.png",
    alt: "Line illustration of a rising trading chart with a warning symbol, representing investment fraud",
    summary:
      "Polished platforms, fake advisors and pyramid structures built around one promise: returns that never really existed.",
    examples: [
      "Fake investment platforms and apps",
      "Ponzi and pyramid schemes",
      "Pig butchering scams",
      "Forex and stock trading scams",
    ],
    warningSigns: [
      "Guaranteed or unusually steady profits",
      "Withdrawals blocked by a new tax, fee or minimum balance",
      "Pressure to recruit others or deposit more before a 'window' closes",
    ],
    prevention: "Verify any platform against your national financial regulator's register before depositing funds.",
    href: "/scam-types/fake-investment-platforms",
  },
  {
    id: "banking",
    title: "Banking & payment fraud",
    image: "/generated/awareness-banking-fraud.png",
    alt: "Line illustration of a payment card and a security shield, representing banking and payment fraud",
    summary:
      "Impersonated bank alerts, urgent transfer requests and upfront fees disguised as loans or refunds.",
    examples: [
      "Bank impersonation and fake security alerts",
      "Wire transfer, Zelle and Cash App fraud",
      "Loan scams and advance-fee fraud",
      "Fake payment confirmations",
    ],
    warningSigns: [
      "A caller asks you to move funds to a 'safe' account",
      "A loan or refund that requires a fee before you are paid",
      "Urgency to act before you can call your bank back directly",
    ],
    prevention: "Hang up and call your bank back using the number on your card or official app, never a number given to you on the call.",
    href: "/scam-types/recovery-scams-advance-fee",
  },
  {
    id: "social",
    title: "Online & social media scams",
    image: "/generated/awareness-social-media-scams.png",
    alt: "Line illustration of a phone with a suspicious message and link, representing online and social media scams",
    summary:
      "Fake storefronts, phishing messages and impersonated support accounts spread across the platforms people use daily.",
    examples: [
      "Marketplace and online shopping scams",
      "Phishing emails and fake websites",
      "QR code scams and fake delivery notifications",
      "Telegram and WhatsApp impersonation",
    ],
    warningSigns: [
      "A support account that messages you first",
      "A link in a text or DM that doesn't match the official domain",
      "A delivery or toll notice demanding immediate payment by link",
    ],
    prevention: "Open the official app or type the known web address yourself instead of tapping a link you were sent.",
    href: "/scam-types/telegram-whatsapp-social-media",
  },
  {
    id: "ai",
    title: "AI & technology scams",
    image: "/generated/awareness-ai-deepfake-scams.png",
    alt: "Line illustration of a face outline with an audio waveform, representing AI and deepfake scams",
    summary:
      "Cloned voices, deepfake videos and AI-written ads that make an impersonation look and sound convincing.",
    examples: [
      "Deepfake video and voice cloning scams",
      "AI-generated investment advertisements",
      "Fake technical support and MFA phishing",
      "SIM swapping and account takeover",
    ],
    warningSigns: [
      "A familiar voice or face making an unusual, urgent request",
      "Small glitches in lip-sync, lighting, or audio tone",
      "A request for a one-time passcode you didn't request",
    ],
    prevention: "Confirm any urgent request through a phone number or channel you already had saved, not one given in the message.",
    href: "/scam-types/ai-deepfake-voice-cloning",
  },
  {
    id: "employment",
    title: "Employment & business scams",
    image: "/generated/awareness-employment-scams.png",
    alt: "Line illustration of a briefcase and an invoice, representing employment and business scams",
    summary:
      "Fake jobs that demand a deposit, and business-email fraud that redirects a real supplier payment.",
    examples: [
      "Fake job offers and work-from-home scams",
      "Cryptocurrency task scams",
      "Business email compromise and invoice fraud",
      "Supplier payment fraud",
    ],
    warningSigns: [
      "A job offer with no interview and unusually high pay",
      "You must deposit money before you can withdraw your 'earnings'",
      "A supplier email suddenly changing its payment details",
    ],
    prevention: "Verify any changed payment details or job offer by phone, using a number you already had, before paying or sharing documents.",
    href: "/scam-types/crypto-task-job-scams",
  },
  {
    id: "other",
    title: "Other common scams",
    image: "/generated/awareness-other-common-scams.png",
    alt: "Line illustration of a parcel and a gift box with a warning symbol, representing other common scams",
    summary:
      "Government impersonation, prize notifications and rental listings that all ask for payment before anything is real.",
    examples: [
      "Government and IRS impersonation scams",
      "Lottery, prize and inheritance scams",
      "Charity and rental property scams",
      "Gift card and unpaid toll text scams",
    ],
    warningSigns: [
      "A government agency demanding payment by gift card or crypto",
      "A prize, inheritance or rental you never applied for",
      "Being told to keep the request secret from family or your bank",
    ],
    prevention: "Real agencies and landlords never demand gift cards, crypto, or secrecy. Verify independently before paying anything.",
    href: "/scam-types/government-prize-inheritance",
  },
];

export const exploreAllHref = "/scam-types";