export interface HelpQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface HelpSection {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: HelpQuestion[];
}

export const checkSection: HelpSection = {
  id: "check",
  eyebrow: "Scam checker",
  title: "Check before you trust",
  intro: "Most scam identification happens before any money moves. These checks take minutes and work for websites, links, companies and transactions.",
  items: [
    { id: "website-scam", question: "How to know if a website is a scam", answer: "Check the domain age with a WHOIS lookup, look the company up on a regulator or company register, and search the site name together with the word scam. Run the address through Google Safe Browsing site status and a URL scanner such as VirusTotal. A website legitimacy checker only flags problems someone has already reported, so a clean result on a brand-new domain is not proof that it is safe." },
    { id: "link-safe", question: "How to check if a link is safe", answer: "Hover over or long-press the link to see the real destination, then compare the domain letter by letter with the brand's official site. Paste it into a scam link checker or URL safety checker like VirusTotal instead of opening it. Malicious URL detection tools miss new sites, so never enter a password or seed phrase on a page you reached from a message." },
    { id: "identify-scammer", question: "How to identify a scammer", answer: "A scammer creates urgency, asks for secrecy and steers payment to crypto, gift cards or wire transfers. They contact you first, avoid video calls and refuse independent verification. Judge the request rather than the person: any stranger asking for money or credentials is a red flag. There is no single public scammer database, so report the profile to the platform and to IC3 or your national fraud service." },
    { id: "fake-investment-website", question: "How to identify a fake investment website", answer: "Look the firm up on the regulator register for your country, such as FINRA BrokerCheck in the US or the FCA register in the UK. Fake investment websites promise fixed high returns, show testimonials you cannot verify and use recently registered domains. Investment scam warning signs also include withdrawal taxes and pressure to deposit more." },
    { id: "fake-exchanges", question: "How to identify fake cryptocurrency exchanges", answer: "Real exchanges are licensed or registered in at least one jurisdiction, have official app-store listings and are widely discussed by independent users. A fake crypto exchange usually arrives through a stranger's recommendation, has no verifiable company behind it and blocks withdrawals until you pay a fee." },
    { id: "fake-trading-platform", question: "How to identify a fake trading platform", answer: "Ask who holds the licence and confirm it with the regulator directly. Fake trading platforms show smooth profits on dashboards you cannot check on-chain, assign account managers who chat on WhatsApp, and invent fees when you try to withdraw." },
    { id: "company-registered", question: "How to check whether a company is registered", answer: "Search the official company register in the country where it claims to operate, such as Companies House in the UK or the Secretary of State business search in each US state. Business verification should match the address, directors and phone number to what the company told you. Business due diligence goes further, covering licences, ownership and litigation." },
    { id: "fake-support-numbers", question: "How to identify fake customer support numbers", answer: "Take support contacts only from the company's official website or app, typed in yourself. Fake customer support numbers appear in search ads, social media replies and copycat review pages. Genuine support never asks for your password, seed phrase or remote access to your device." },
    { id: "verify-investigation-company", question: "How to verify a financial investigation company", answer: "Check its company registration, physical address and the real names and qualifications of its staff. Ask what it can and cannot do, and how it charges. A legitimate firm explains recovery limitations plainly and never guarantees a result. Apply the same checks to Cipher Trace." },
    { id: "verify-recovery-company", question: "How to verify a recovery company", answer: "Recovery service verification starts with three questions: did they contact you first, do they guarantee recovery, and do they want an upfront fee in crypto? A yes to any of them is a recovery company warning sign. Confirm registration independently and speak to your bank, the police or a licensed lawyer before paying anyone." },
    { id: "verify-transaction", question: "How to verify a cryptocurrency transaction", answer: "Copy the transaction hash and look it up on a blockchain explorer for that network. Confirm the sending and receiving addresses, the amount, the token contract and the number of confirmations. If a platform shows a transaction that does not appear on the explorer, the balance is not real." },
  ],
};

export const spotSection: HelpSection = {
  id: "spot",
  eyebrow: "Scam awareness",
  title: "Spot the scam",
  intro: "Scam awareness is about patterns. The technology changes, from deepfakes to QR codes, but the requests stay the same: urgency, secrecy and payment you cannot reverse.",
  items: [
    { id: "pig-butchering", question: "What is a pig butchering scam?", answer: "A long con where a scammer builds a friendship or romance over weeks, then introduces a fake crypto investment platform. The victim's balance appears to grow until they try to withdraw, when fees and taxes appear. Many of these operations are run by organised criminal groups." },
    { id: "romance-scams", question: "How to recognize romance scams", answer: "Romance scam warning signs include a match who moves the chat off the dating app quickly, professes strong feelings early, avoids video calls and eventually mentions money, investments or an emergency. Online dating safety and romance fraud prevention come down to one rule: never send money or crypto to someone you have not met in person. Romance scam reporting goes to the dating platform and to the FTC or your national fraud service." },
    { id: "ai-scam", question: "How to identify an AI scam", answer: "AI scams make familiar tricks more convincing: a cloned voice, a deepfake video or a flawless phishing email. Judge the request, not the realism. Any urgent request for money, codes or secrecy should be verified through a channel you already trust." },
    { id: "deepfake-videos", question: "How to detect deepfake videos", answer: "Look for mismatched lip movements, unnatural blinking, blurring around the face and lighting that does not match the background. Deepfake detection tools exist but are unreliable, so the strongest check is to end the call and contact the person on a number you already have." },
    { id: "voice-cloning", question: "How to recognize voice cloning scams", answer: "A familiar voice calls from an unknown number with an emergency and a payment request. Agree a family code word, hang up and call back on the number you know. Accounts protected only by voice authentication are increasingly exposed to cloned voices." },
    { id: "phishing-emails", question: "How to identify phishing emails", answer: "Check the sender's full address, not just the display name, and hover over links before clicking. Phishing emails create urgency, ask you to log in or pay, and increasingly use perfect AI-written language. Email spoofing can make a message appear to come from a real domain, so verify unexpected requests separately." },
    { id: "recovery-scam", question: "How to recognize a cryptocurrency recovery scam", answer: "Recovery scams target people who have already lost money. They contact you first, guarantee results, claim to hack blockchains or work with government, and want an upfront fee. Cryptocurrency recovery risks include losing more money and handing over identity documents. Watch regulator recovery fraud alerts and send recovery scam reporting to IC3 or the FTC." },
    { id: "protect-yourself", question: "How to protect yourself from online scams", answer: "Slow down when a message is urgent, verify requests through official channels, and use unique passwords with app-based two-factor authentication. Scam prevention also means never paying a stranger with gift cards or crypto. Consumer fraud, cyber fraud and digital fraud all rely on pressure, so time is your best scam protection." },
    { id: "protect-identity", question: "How to protect your identity online", answer: "Use unique passwords and a password manager, turn on app or key-based two-factor authentication, freeze your credit where available and limit what you share publicly. Identity theft prevention also means shredding documents and watching statements for unfamiliar activity. Identity protection services can alert you, but they cannot stop every misuse." },
    { id: "latest-scams", question: "What are the latest scams in 2027?", answer: "Heading into 2027, the patterns to watch are deepfake investment ads, voice cloning, task scams, QR code phishing, address poisoning, and fake recovery services that target earlier victims. Each already appears in FBI IC3 and FTC warnings, so check those sites for the newest scam alert or scam warning before acting on any offer." },
  ],
};