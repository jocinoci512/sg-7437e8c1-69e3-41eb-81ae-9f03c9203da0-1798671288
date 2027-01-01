import type { ScamSource } from "./sources";
import { extraAliases, sourcesBySlug } from "./scamTypeEnrichment";
import { additionalScamTypes } from "./scamTypesExtended";

export interface ScamType {
  code: string;
  slug: string;
  name: string;
  aliases: string[];
  summary: string;
  howItWorks: string;
  warningSigns: string[];
  guide?: string;
  sources?: ScamSource[];
}

const baseScamTypes: ScamType[] = [
  {
    code: "SC-01",
    slug: "fake-investment-platforms",
    name: "Fake investment & trading platforms",
    aliases: ["Crypto investment fraud", "Fraudulent trading platforms", "Fake crypto exchanges", "Forex scams", "Ponzi schemes"],
    summary: "Websites and apps that look like real exchanges or trading desks but exist only to collect deposits.",
    howItWorks:
      "Victims see a polished dashboard with a rising balance, and small early withdrawals may be allowed to build trust. When the victim tries to take out a larger amount, the platform invents taxes, verification fees or minimum balances. Ponzi-style schemes pay early investors with newer deposits until recruitment slows and the site disappears.",
    warningSigns: [
      "Guaranteed or unusually steady returns",
      "You found it through a stranger, an ad or a group chat rather than a regulator register",
      "Withdrawals need an upfront tax, unlock or verification fee",
      "The domain is new or differs slightly from a known brand",
    ],
    guide: "how-to-verify-cryptocurrency-company-legitimacy",
  },
  {
    code: "SC-02",
    slug: "pig-butchering-romance-baiting",
    name: "Pig butchering & romance baiting",
    aliases: ["Pig butchering scams", "Crypto romance scams", "Romance baiting", "Online dating fraud", "Romance scams"],
    summary: "A long con where a fake friend or partner spends weeks building trust before introducing an investment.",
    howItWorks:
      "Contact often starts with a wrong-number text or a dating match. The scammer moves the chat to WhatsApp or Telegram, talks about their own trading success and offers to coach the victim. Deposits go to a fake platform controlled by the scammers, and the pressure to add more grows as the fake balance climbs.",
    warningSigns: [
      "A new online contact you have never met steers conversations toward crypto",
      "They avoid or keep postponing video calls",
      "They insist on a specific platform you cannot verify independently",
      "Urgency to deposit more before an opportunity closes",
    ],
    guide: "pig-butchering-scams-complete-guide",
  },
  {
    code: "SC-03",
    slug: "telegram-whatsapp-social-media",
    name: "Telegram, WhatsApp & social media scams",
    aliases: ["Telegram scams", "WhatsApp scams", "Social media impersonation", "Crypto giveaway scams"],
    summary: "Group chats, fake admins and impersonated accounts that push fake signals, giveaways or support.",
    howItWorks:
      "Scammers fill groups with fake members celebrating profits, or impersonate a project's admins and an exchange's support staff. A support agent who messages you first will ask you to verify your wallet on a link, share your screen or move funds somewhere safe. Giveaway scams promise to double any crypto you send.",
    warningSigns: [
      "Someone from support contacts you first",
      "Requests to connect your wallet or enter a seed phrase to verify it",
      "Giveaways that require you to send crypto first",
      "Trading signals with countdowns and pressure to buy now",
    ],
    guide: "telegram-whatsapp-crypto-scam-awareness",
  },
  {
    code: "SC-04",
    slug: "crypto-task-job-scams",
    name: "Crypto job & task scams",
    aliases: ["Crypto task scams", "Crypto job scams", "Fake remote jobs", "Employment fraud", "Fake job offers"],
    summary: "Fake remote jobs that pay small amounts for simple online tasks, then demand crypto deposits.",
    howItWorks:
      "Recruiters offer flexible work rating products, liking videos or optimising apps. Early tasks pay small sums to build trust. Then a special combination task pushes the account balance negative, and the worker is told to deposit crypto to continue and unlock their earnings.",
    warningSigns: [
      "An unsolicited job offer by text or WhatsApp with no interview",
      "High pay for trivially easy tasks",
      "You must deposit money to receive your wages",
      "Earnings exist only inside a site you cannot withdraw from",
    ],
  },
  {
    code: "SC-05",
    slug: "ai-deepfake-voice-cloning",
    name: "AI deepfake & voice cloning scams",
    aliases: ["AI cryptocurrency scams", "AI deepfake scams", "Deepfake investment scams", "AI voice cloning scams", "AI impersonation"],
    summary: "AI-generated video, images or voices of real people used to sell fake investments or request urgent payments.",
    howItWorks:
      "Deepfake videos of celebrities, politicians or business leaders appear in ads and livestreams endorsing trading platforms. Cloned voices of relatives or executives call asking for urgent transfers. The technology makes the impersonation convincing, but the request stays the same: send money quickly, outside normal channels.",
    warningSigns: [
      "A famous person endorsing a platform in an ad or livestream",
      "A speaker discourages you from checking through a separate channel",
      "An urgent money request from a family member on a new number",
      "Pressure to act before you can call back on a number you know",
    ],
    guide: "how-to-identify-ai-deepfake-financial-fraud",
  },
  {
    code: "SC-06",
    slug: "wallet-drainers-seed-phrase-phishing",
    name: "Wallet drainers & seed phrase phishing",
    aliases: ["Wallet drainer attacks", "Seed phrase phishing", "Cryptocurrency phishing", "Wallet compromise", "Bitcoin phishing"],
    summary: "Phishing sites and malicious approvals that empty a wallet the moment you sign.",
    howItWorks:
      "Fake airdrops, mint pages and wallet sync sites ask you to connect your wallet and sign a request. That signature grants a contract permission to move your tokens, or a form captures your seed phrase directly. Funds are usually swept within minutes.",
    warningSigns: [
      "Any site that asks for your seed phrase, for any reason",
      "Unexpected airdrop or mint links in DMs, replies or search ads",
      "A signature request you do not fully understand, such as an approval or permit",
      "Countdown pressure to claim something now",
    ],
    guide: "crypto-wallet-draining-prevention-recovery-guide",
  },
  {
    code: "SC-07",
    slug: "address-poisoning",
    name: "Address poisoning",
    aliases: ["Address poisoning attacks", "Lookalike address scams", "Zero-value transfer scams"],
    summary: "Lookalike addresses planted in your transaction history so you copy the wrong one.",
    howItWorks:
      "Attackers watch for active wallets, then send tiny or zero-value transactions from an address that shares the first and last characters with one you use. The next time you copy a recipient from your history, you may pick theirs and send funds straight to the attacker.",
    warningSigns: [
      "Unknown tiny or zero-value transfers in your history",
      "An address that only matches at the start and end",
      "Copying recipients from history instead of a saved address book",
    ],
  },
  {
    code: "SC-08",
    slug: "usdt-stablecoin-fraud",
    name: "USDT & stablecoin fraud",
    aliases: ["USDT scams", "Tether fraud", "Stablecoin fraud", "Stablecoin security"],
    summary: "Scams that rely on dollar-pegged tokens for their stability, speed and familiarity.",
    howItWorks:
      "Many investment, job and romance scams ask for payment in USDT because transfers are cheap and fast. Counterfeit tokens with the same name, discounted flash USDT offers and fake OTC desks are also common. Issuers can freeze tokens at specific addresses, which makes fast reporting important.",
    warningSigns: [
      "Requests to pay in USDT to a personal address",
      "Offers of discounted or flash USDT",
      "A token with the right name but a different contract address",
      "OTC traders who insist you send first",
    ],
    guide: "usdt-stablecoin-scams-security",
  },
  {
    code: "SC-09",
    slug: "defi-exploits-rug-pulls",
    name: "DeFi exploits & rug pulls",
    aliases: ["Rug pulls", "DeFi exploits", "Fraudulent liquidity pools", "Malicious smart contracts", "Ethereum scams"],
    summary: "Projects that collapse by design, and contracts written to trap buyers' funds.",
    howItWorks:
      "Developers launch and heavily promote a token, then withdraw the liquidity or mint themselves a large supply and sell. Honeypot contracts let you buy but block you from selling. Separately, poorly reviewed protocols are exploited through flaws in their smart contract code.",
    warningSigns: [
      "Anonymous team and no independent audit",
      "Liquidity that is not locked, or contract owners who can mint at will",
      "You can buy, but small test sales fail",
      "Yields far above established protocols",
    ],
  },
  {
    code: "SC-10",
    slug: "sim-swap-account-takeover",
    name: "SIM swap & account takeover",
    aliases: ["SIM swap fraud", "SIM swapping", "Account takeover", "Identity theft"],
    summary: "Criminals take over your phone number or accounts to reset passwords and move funds.",
    howItWorks:
      "Using leaked personal data, attackers convince your mobile carrier to move your number to their SIM. They then receive your SMS codes and reset email and exchange passwords. Account takeover can also come from reused passwords or malware on your device.",
    warningSigns: [
      "Your phone suddenly loses signal",
      "Password reset emails you did not request",
      "New devices or withdrawal addresses added to your exchange account",
      "SMS codes as your only second factor",
    ],
  },
  {
    code: "SC-11",
    slug: "recovery-scams-advance-fee",
    name: "Recovery scams & advance-fee fraud",
    aliases: ["Crypto recovery scams", "Fake recovery agents", "Advance-fee fraud", "Loan fraud", "Recovery scam awareness"],
    summary: "A second scam aimed at people who have already lost money.",
    howItWorks:
      "After a loss, victims are contacted by recovery experts, hackers, lawyers or fake government agencies promising to get funds back. They ask for an upfront fee, then more fees for taxes or release costs. Some are run by the same groups behind the original scam.",
    warningSigns: [
      "Anyone guaranteeing that your funds will be recovered",
      "Upfront fees, especially paid in crypto",
      "They contacted you first, often in comments or by DM",
      "Claims they can hack the blockchain or reverse transactions",
    ],
    guide: "how-to-recognize-cryptocurrency-recovery-scams",
  },
  {
    code: "SC-12",
    slug: "government-prize-inheritance",
    name: "Government, prize & inheritance scams",
    aliases: ["Government impersonation fraud", "Fake lottery winnings", "Inheritance scams", "Estate fraud", "Scholarship fraud"],
    summary: "Official-looking demands and windfalls that require payment in crypto.",
    howItWorks:
      "Callers pretend to be police, tax authorities or a bank's fraud team and say your money must be moved to a safe wallet or paid at a Bitcoin ATM. Others announce a lottery win, inheritance or scholarship that requires a processing fee before it can be released.",
    warningSigns: [
      "A government agency demanding payment in crypto or at a Bitcoin ATM",
      "Being told to keep the call secret from your bank or family",
      "A prize or inheritance you never applied for",
      "A fee required to release your own winnings",
    ],
  },
];

export const scamTypes: ScamType[] = [
  ...baseScamTypes.map((scam) => ({
    ...scam,
    aliases: Array.from(new Set([...scam.aliases, ...(extraAliases[scam.slug] ?? [])])),
    sources: [...(scam.sources ?? []), ...(sourcesBySlug[scam.slug] ?? [])],
  })),
  ...additionalScamTypes,
];

export interface ResponseStep {
  number: string;
  title: string;
  description: string;
}

export const responseSteps: ResponseStep[] = [
  { number: "01", title: "Stop sending money", description: "Do not pay any fee to unlock, release or recover funds." },
  { number: "02", title: "Preserve the evidence", description: "Save transaction hashes, wallet addresses, screenshots, website URLs and chat logs before they disappear." },
  { number: "03", title: "Alert the platforms", description: "Report the receiving addresses to the exchange or stablecoin issuer involved. Funds that have not moved can sometimes be frozen." },
  { number: "04", title: "Report it", description: "File with IC3 or the FTC in the US, the Canadian Anti-Fraud Centre, or your national police fraud service." },
  { number: "05", title: "Secure what is left", description: "Change passwords, revoke token approvals and move remaining funds to a new wallet." },
];