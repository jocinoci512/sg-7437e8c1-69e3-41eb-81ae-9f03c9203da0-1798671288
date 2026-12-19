import type { ScamType } from "./scamTypes";
import { SOURCES } from "./sources";

export const additionalScamTypes: ScamType[] = [
  {
    code: "SC-13",
    slug: "bank-payment-fraud",
    name: "Bank & payment fraud",
    aliases: ["Bank fraud", "Banking scam", "Bank transfer scam", "Wire transfer fraud", "Credit card fraud", "Debit card fraud", "Payment fraud", "Unauthorized transaction", "Bank impersonation", "Bank phishing", "Mobile banking scam", "Money transfer scam", "Contactless payment fraud", "Financial transaction fraud", "Authorized push payment fraud", "APP fraud", "Payment redirection fraud", "Gift card scam"],
    summary: "Scams that get money out of bank accounts and cards, either by stealing access or by tricking you into sending it.",
    howItWorks:
      "Criminals call or text pretending to be your bank's fraud team and talk you into moving money to a 'safe account', reading out a one-time code, or approving a payment in your banking app. Others steal card details through fake checkout pages. Because you authorised the transfer, getting it back depends on your bank's rules, which is why speed matters.",
    warningSigns: [
      "Your 'bank' asks you to move money to protect it",
      "Requests to read out a one-time passcode or approve an in-app prompt you did not start",
      "Pressure to pay by wire, money transfer app or gift cards",
      "Changed bank details for a familiar payee, sent by email or text",
    ],
    sources: [SOURCES.cfpb, SOURCES.ftcGiftCards, SOURCES.ukReportFraud],
  },
  {
    code: "SC-14",
    slug: "phishing-fake-websites",
    name: "Phishing, smishing & fake websites",
    aliases: ["Phishing scam", "Phishing email", "Phishing website", "Phishing link", "Smishing", "Vishing", "Quishing", "QR code scam", "Fake website", "Fraudulent website", "Malicious website", "Suspicious link", "Fake login page", "Email spoofing", "Brand impersonation", "AI-generated phishing", "Employment phishing"],
    summary: "Messages and sites that imitate trusted brands to steal logins, card details or crypto.",
    howItWorks:
      "A message by email, text (smishing), phone (vishing) or QR code (quishing) creates urgency, such as a locked account, a missed delivery or an unpaid toll, and links to a fake login page. The site copies the real brand's design but sits on a lookalike domain. AI now writes these messages in fluent, personalised language, so spelling mistakes are no longer a reliable tell.",
    warningSigns: [
      "A link whose real domain differs from the brand it claims to be",
      "Urgent warnings about account suspension or failed payments",
      "QR codes on stickers, posters or unexpected emails",
      "Requests to log in or pay from a message instead of the official app",
    ],
    sources: [SOURCES.ftcPhishing, SOURCES.cisa, SOURCES.ncsc],
  },
  {
    code: "SC-15",
    slug: "tech-support-fake-customer-service",
    name: "Tech support & fake customer service",
    aliases: ["Tech support scam", "Fake customer support", "Fake antivirus scam", "Amazon impersonation scam", "Refund scam", "Subscription scam"],
    summary: "Fake help desks that take control of your device or your accounts.",
    howItWorks:
      "A pop-up claims your computer is infected, or a search ad shows a fake support number for a bank, exchange or retailer. The agent asks you to install remote-access software, then shows a fake refund or threat and asks you to send money, buy gift cards or move crypto. Refund scams and subscription scams follow the same script.",
    warningSigns: [
      "Pop-ups with a phone number telling you not to shut down",
      "A support number found in an ad or social media reply",
      "Requests to install remote-access apps",
      "A refund that 'accidentally' overpaid and must be sent back",
    ],
    sources: [SOURCES.ftcTechSupport],
  },
  {
    code: "SC-16",
    slug: "social-media-marketplace-scams",
    name: "Social media & marketplace scams",
    aliases: ["Facebook scams", "Facebook Marketplace scams", "Instagram scams", "TikTok scams", "TikTok Shop scams", "Snapchat scams", "Discord scams", "YouTube scams", "LinkedIn scams", "Twitter scams", "X impersonation scams", "Social media fraud", "Fake social media account", "Fake influencer scam", "Social media investment fraud", "Social media phishing", "Account impersonation", "Online advertising scams"],
    summary: "Fake accounts, influencers, giveaways and sellers across Facebook, Instagram, TikTok, Discord, YouTube, LinkedIn and X.",
    howItWorks:
      "Scammers hijack or clone accounts to message followers, run ads for fake products or investments, and pose as influencers promising giveaways. On marketplaces, fake sellers take payment for items that never ship, and fake buyers send phishing links to 'receive payment'. Hacked Discord and X accounts are often used to post malicious mint or airdrop links.",
    warningSigns: [
      "A friend's account suddenly promoting an investment",
      "Giveaways that require a fee, a wallet connection or personal details",
      "Sellers who insist on payment outside the platform",
      "Accounts created recently or with a slightly misspelled handle",
    ],
    sources: [SOURCES.ftcShopping, SOURCES.ftcReport],
  },
  {
    code: "SC-17",
    slug: "job-recruitment-scams",
    name: "Job & recruitment scams",
    aliases: ["Job scam", "Employment scam", "Recruitment scam", "Work from home scam", "Remote job scam", "Online job fraud", "Fake job offer", "Fake recruitment agency", "Job application scam", "Fake employer", "AI job scam"],
    summary: "Fake employers and recruiters that take money or personal information from job seekers.",
    howItWorks:
      "Offers arrive by text, WhatsApp, LinkedIn or job boards, often for remote or work-from-home roles with high pay. The fake employer asks for payment for training or equipment, sends a fake check to deposit, or collects ID documents and bank details for identity theft. AI now produces convincing job ads and even interview chatbots.",
    warningSigns: [
      "A job offer without a real interview",
      "Requests to pay for equipment, training or a background check",
      "A check you must deposit and partly send back",
      "Requests for your ID and bank details before a signed contract",
    ],
    sources: [SOURCES.ftcJobs],
  },
  {
    code: "SC-18",
    slug: "business-fraud-email-compromise",
    name: "Business fraud & email compromise",
    aliases: ["Business fraud", "Corporate fraud", "Business email compromise", "CEO fraud", "Invoice fraud", "Vendor fraud", "Payroll fraud", "Supplier impersonation", "Fake invoice scam", "Corporate identity theft", "Business identity theft"],
    summary: "Fraud aimed at companies, their finance teams and their suppliers.",
    howItWorks:
      "Criminals compromise or spoof an executive's or supplier's email, then request an urgent payment or announce new bank details. Fake invoices, payroll diversion and deepfake video calls with a fake CFO follow the same pattern. Business email compromise is one of the costliest categories in FBI IC3 reporting.",
    warningSigns: [
      "Changed bank details for an existing supplier",
      "Urgent, confidential payment requests from executives",
      "Email domains that differ by a single character",
      "Pressure to skip normal approval steps",
    ],
    sources: [SOURCES.ic3Report2024, SOURCES.cnn],
  },
  {
    code: "SC-19",
    slug: "identity-theft-synthetic-identities",
    name: "Identity theft & synthetic identities",
    aliases: ["Identity theft", "Identity fraud", "Stolen identity", "Identity impersonation", "Personal information theft", "Synthetic identity fraud", "Synthetic identity theft", "AI-generated fake identity", "Document fraud", "Fake identity"],
    summary: "Stolen or invented identities used to open accounts, take loans and pass verification checks.",
    howItWorks:
      "Personal data from breaches, phishing or stolen mail is used to open accounts, take over existing ones or file tax returns. Synthetic identity fraud blends real and invented details into a new person, and AI-generated documents and selfies are now used to get past identity verification checks.",
    warningSigns: [
      "Bills or accounts you do not recognise",
      "Debt collection for loans you never took",
      "Missing mail or a sudden loss of phone service",
      "A notice that a tax return was already filed in your name",
    ],
    sources: [SOURCES.identityTheftGov, SOURCES.ftcIdentity],
  },
  {
    code: "SC-20",
    slug: "online-shopping-delivery-scams",
    name: "Online shopping & delivery scams",
    aliases: ["Online shopping scam", "Fake online store", "E-commerce fraud", "Marketplace scam", "Online purchase fraud", "Fake product website", "Counterfeit products", "Delivery scam", "Parcel scam", "USPS scam", "DHL scam", "FedEx scam", "Brushing scam", "Vehicle purchase scam"],
    summary: "Fake stores, counterfeit goods and delivery texts that steal payment details.",
    howItWorks:
      "Fake online stores advertise heavily discounted products on social media and search ads, then ship counterfeit products or nothing at all. Delivery scam texts pretend to come from USPS, DHL or FedEx and ask for a small redelivery fee on a fake website. Vehicle purchase scams take deposits for cars that do not exist.",
    warningSigns: [
      "Prices far below every other retailer",
      "A store with no verifiable address or a newly registered domain",
      "Delivery texts asking for a fee or card details",
      "Payment only by wire transfer, gift card or crypto",
    ],
    sources: [SOURCES.ftcShopping, SOURCES.uspis],
  },
  {
    code: "SC-21",
    slug: "charity-rental-travel-prize-scams",
    name: "Charity, rental, travel & prize scams",
    aliases: ["Fake charity scam", "Rental scam", "Travel scam", "Fake ticket scam", "Lottery scam", "Prize scam", "Sweepstakes scam"],
    summary: "Fake causes, listings and winnings that ask for money up front.",
    howItWorks:
      "Fake charities appear after disasters, rental scams copy real property listings and ask for deposits before a viewing, and travel scams sell holidays or event tickets that do not exist. Lottery, prize and sweepstakes scams say you have won, then demand fees or taxes before the prize is released.",
    warningSigns: [
      "A prize from a contest you never entered",
      "A deposit requested before you have seen the property",
      "A charity that cannot give a registration number",
      "Tickets or holidays sold only through social media messages",
    ],
    sources: [SOURCES.ftcPrizes],
  },
  {
    code: "SC-22",
    slug: "mining-nft-airdrop-scams",
    name: "Mining, NFT & airdrop scams",
    aliases: ["Crypto mining scam", "Cloud mining scam", "NFT scam", "Crypto airdrop scam", "Crypto pump and dump", "Cryptocurrency extortion"],
    summary: "Fake mining contracts, NFT mints and free-token offers that take deposits or drain wallets.",
    howItWorks:
      "Cloud mining scams sell contracts for computing power that does not exist and pay early returns from new deposits. NFT scams use fake mints and counterfeit collections, while airdrop scams send free tokens that lead to a draining site. Pump and dump groups hype low-value tokens so organisers can sell at the peak.",
    warningSigns: [
      "Fixed daily returns from a mining contract",
      "Mint links shared in DMs or hijacked Discord channels",
      "Unknown tokens appearing in your wallet with a claim link",
      "Groups promising coordinated pumps",
    ],
    sources: [SOURCES.ftcCrypto],
  },
];