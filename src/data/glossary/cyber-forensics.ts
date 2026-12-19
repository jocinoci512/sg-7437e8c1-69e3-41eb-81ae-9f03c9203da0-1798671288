import { defineTerms } from "./types";

export const cyberForensicsTerms = defineTerms("Forensics", [
  ["cryptocurrency-forensics", "Cryptocurrency forensics", "Applying forensic methods to cryptocurrency: reconstructing transactions, attributing wallets and documenting findings to evidential standards. Crypto forensic analysis is central to any blockchain crime investigation."],
  ["on-chain-intelligence", "On-chain intelligence", "Insights drawn from blockchain data, such as which wallets interact with scams, exchanges or mixers. It feeds blockchain risk analysis and blockchain transaction monitoring."],
  ["wallet-attribution", "Wallet attribution", "Linking a wallet to a known person, service or group. Wallet analysis studies a wallet's history and counterparties to support a crypto wallet investigation."],
  ["digital-asset-investigation", "Digital asset investigation", "An inquiry into how crypto was moved, stolen or laundered, combining digital asset tracing with off-chain evidence. Bitcoin tracing, Ethereum transaction analysis and USDT transaction tracing are common parts of the work, known together as blockchain tracing or crypto transaction tracing."],
  ["transaction-investigation", "Transaction investigation", "Examining individual transfers in detail: amounts, timing, counterparties and the services involved. It turns a list of hashes into a narrative investigators can act on."],
  ["computer-forensics", "Computer forensics", "Recovering and examining data from computers, such as browser history, downloaded malware or deleted files, in a way that preserves its value as evidence."],
  ["mobile-device-forensics", "Mobile device forensics", "Extracting messages, app data and call logs from phones. In scam cases it often preserves chats from WhatsApp, Telegram or dating apps."],
  ["network-forensics", "Network forensics", "Analysing network traffic and logs to understand how an attacker got in and what they accessed."],
  ["website-forensics", "Website forensics", "Investigating a fraudulent website: who registered the domain, where it is hosted, when it was created and which other scam sites share its infrastructure."],
  ["electronic-evidence", "Electronic evidence", "Any information stored or transmitted digitally that can be used in an investigation, from emails to blockchain records. Digital evidence analysis checks that it is complete and authentic."],
  ["forensic-data-analysis", "Forensic data analysis", "Structured analysis of large datasets, such as bank or exchange records, to spot fraud patterns and quantify losses."],
  ["open-source-intelligence", "Open source intelligence (OSINT)", "Information gathered from public sources such as websites, social media, company registers and domain records. An OSINT investigation can link scam websites, usernames and wallets to one operation."],
  ["cyber-threat-intelligence", "Cyber threat intelligence", "Evidence-based knowledge about attackers, their tools and their targets, used for threat detection and planning defences. Digital intelligence covers insight drawn from any online data."],
  ["cyber-incident-response", "Cyber incident response", "The structured process of containing, investigating and recovering from a security incident, such as a ransomware investigation or a data breach investigation."],
  ["corporate-intelligence", "Corporate intelligence", "Research into companies and the people behind them, including ownership, history and reputation, used in corporate investigations."],
  ["cybercrime-investigation", "Cybercrime investigation", "Investigating crimes committed through computers or networks, from phishing to ransomware. Financial crime investigation focuses on following the money in the same cases."],
]);

export const cyberSecurityTerms = defineTerms("Security", [
  ["cybersecurity", "Cybersecurity", "Protecting systems, accounts and data from digital attacks. For individuals, online security and digital security mostly come down to unique passwords, app-based two-factor authentication and caution with links."],
  ["information-security", "Information security", "Protecting the confidentiality, integrity and availability of information, whether digital or on paper."],
  ["threat-detection", "Threat detection", "Identifying malicious activity early, such as suspicious logins or unusual transfers. Malware detection tools scan files and devices for known and suspicious code."],
  ["cyber-risk-assessment", "Cyber risk assessment", "A review of systems and processes to find weaknesses and prioritise fixes. Digital risk protection extends it to threats outside your network, such as lookalike domains and impersonating accounts."],
  ["security-awareness-training", "Security awareness training", "Teaching people to recognise phishing, social engineering and payment fraud. It is one of the most cost-effective forms of cyber fraud prevention."],
  ["cybersecurity-consulting", "Cybersecurity consulting", "Independent advice on securing systems and responding to incidents, usually covering assessments, policies and incident response planning."],
  ["identity-verification", "Identity verification", "Confirming a person is who they claim to be using documents, biometrics or trusted records. KYC checks at exchanges are one form."],
  ["domain-verification", "Domain verification", "Checking who owns a website's domain and how old it is. A domain registered weeks ago that imitates a known brand is a strong warning sign."],
  ["phishing-detection", "Phishing detection", "Tools and habits that catch phishing before it works: email filters, browser warnings and checking a link's real destination. Phishing protection is strongest with hardware security keys or passkeys."],
  ["deepfake-detection", "Deepfake detection", "Spotting AI-generated video or audio through visual glitches and unnatural speech, and above all by verifying the request through a separate channel. AI scam detection tools help but are not foolproof."],
  ["ai-voice-authentication", "AI voice authentication", "Voice-based identity checks used by some banks and call centres. Voice cloning has weakened them, so voice alone should not be trusted to approve payments."],
  ["account-takeover-prevention", "Account takeover prevention", "Measures that stop criminals hijacking accounts: unique passwords, app or key-based 2FA, login alerts and a carrier PIN against SIM swaps. Financial account security depends on all of them."],
  ["payment-security", "Payment security", "Protections around how you pay, such as card tokenisation, transaction alerts and confirming payee details before sending a bank transfer."],
  ["ai-cybersecurity", "AI cybersecurity", "Using machine learning to detect attacks, and defending against attacks that use AI, such as AI-generated phishing. AI fraud prevention applies the same two-sided approach."],
]);