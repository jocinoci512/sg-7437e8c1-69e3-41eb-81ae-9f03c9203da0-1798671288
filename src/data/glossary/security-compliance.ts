import { defineTerms } from "./types";

export const securityTerms = defineTerms("Security", [
  ["private-key", "Private key", "The secret value that controls a wallet. Anyone with the private key can move the funds, and no legitimate service will ever ask for it."],
  ["seed-phrase", "Seed phrase", "A list of 12 or 24 words that can regenerate every private key in a wallet. Keep it offline, and never type it into a website or share it with anyone.", "cryptocurrency-wallet-security-best-practices"],
  ["hot-wallet", "Hot wallet", "A wallet connected to the internet, such as a browser extension or mobile app. Convenient for daily use, but more exposed to malware and phishing.", "metamask-security-guide-protect-wallet-hacks-scams"],
  ["cold-wallet", "Cold wallet", "A wallet whose keys stay offline, such as a hardware device. Better suited to holding larger amounts for the long term.", "hardware-wallet-security-best-practices-guide"],
  ["self-custody", "Self-custody", "Holding your own keys instead of leaving funds on an exchange. It gives full control and full responsibility: there is no password reset."],
  ["two-factor-authentication", "Two-factor authentication (2FA)", "A second check beyond a password, such as an authenticator app code or a security key. App or hardware 2FA is far stronger than SMS codes, which a SIM swap can intercept."],
  ["passkey", "Passkey", "A phishing-resistant login that replaces a password with a cryptographic key stored on your device."],
  ["encryption", "Encryption", "Scrambling data so only someone with the right key can read it. It protects wallet backups, messages and stored credentials."],
  ["access-control", "Access control", "Rules that limit who can view or move assets, for example a multi-signature wallet that needs several approvals for each transfer."],
  ["smart-contract-audit", "Smart contract audit", "An independent code review that looks for vulnerabilities before a contract goes live. An audit reduces risk, but it does not prove a project is honest."],
  ["wallet-vulnerability-assessment", "Wallet vulnerability assessment", "A review of how a wallet is set up, including device security, backups, approvals and connected apps, to find weaknesses before attackers do."],
]);

export const complianceTerms = defineTerms("Compliance", [
  ["aml", "AML (anti-money laundering)", "Laws and controls that require financial firms, including crypto exchanges, to detect and report attempts to disguise criminal proceeds."],
  ["kyc", "KYC (Know Your Customer)", "Identity checks a regulated exchange performs when you open an account. KYC records are often what allows law enforcement to identify who controls an address."],
  ["kyt", "KYT (Know Your Transaction)", "Screening deposits and withdrawals in real time against risk signals such as links to scams, mixers or sanctioned addresses."],
  ["ctf", "CTF (counter-terrorist financing)", "Controls that stop funds from reaching terrorist groups, usually run alongside an AML programme."],
  ["sanctions-screening", "Sanctions screening", "Checking customers and wallet addresses against government sanctions lists, such as the list published by the US Treasury's Office of Foreign Assets Control (OFAC)."],
  ["customer-due-diligence", "Customer due diligence (CDD)", "Verifying who a customer is and assessing their risk, including how they intend to use the account."],
  ["source-of-funds", "Source of funds verification", "Confirming that money comes from a legitimate origin, such as salary, business income or a documented sale."],
  ["transaction-monitoring", "Transaction monitoring", "Ongoing review of account activity to flag unusual patterns, such as funds moving straight through an account or deposits from high-risk sources."],
  ["travel-rule", "Travel Rule", "A Financial Action Task Force (FATF) standard requiring crypto service providers to share sender and recipient information when they transfer funds between each other."],
  ["wallet-risk-scoring", "Wallet risk scoring", "A score estimating how likely an address is linked to illicit activity, based on its transaction history and known connections."],
  ["suspicious-activity-report", "Suspicious activity report (SAR)", "A confidential report a financial institution files with authorities, such as FinCEN in the United States, when it suspects money laundering or fraud."],
  ["vasp", "VASP (virtual asset service provider)", "A business, such as an exchange or custodian, that handles crypto on behalf of customers and is covered by AML rules."],
  ["proof-of-reserves", "Proof of reserves", "A public attestation that an exchange holds the assets it reports. On its own it does not show the exchange's full liabilities."],
]);