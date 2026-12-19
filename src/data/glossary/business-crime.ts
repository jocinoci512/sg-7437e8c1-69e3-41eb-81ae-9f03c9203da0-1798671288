import { defineTerms } from "./types";

export const businessComplianceTerms = defineTerms("Compliance", [
  ["aml-compliance", "AML compliance", "The policies, screening and reporting a regulated firm must maintain under anti-money laundering law. Crypto AML compliance applies the same duties to exchanges and other virtual asset service providers."],
  ["aml-screening", "AML screening", "Checking customers and transactions against sanctions lists, politically exposed person lists and adverse media."],
  ["kyc-verification", "KYC verification", "The identity-check step of Know Your Customer, usually a photo ID plus a selfie or liveness test."],
  ["kyt-screening", "KYT screening", "Automated screening of crypto deposits and withdrawals under Know Your Transaction rules, flagging links to scams, mixers or sanctioned wallets."],
  ["enhanced-due-diligence", "Enhanced due diligence", "Deeper checks for higher-risk customers or transactions, such as verifying source of wealth and closer ongoing monitoring."],
  ["counterparty-risk", "Counterparty risk", "The risk that the business or wallet on the other side of a transaction is fraudulent, sanctioned or unable to deliver."],
  ["financial-intelligence", "Financial intelligence", "Analysis of financial data, including suspicious activity reporting, to detect money laundering and fraud. Most countries have a financial intelligence unit that receives these reports."],
  ["regulatory-compliance", "Regulatory compliance", "Meeting the laws and regulator rules that apply to a business, including licensing, AML and consumer protection."],
  ["fraud-risk-assessment", "Fraud risk assessment", "Identifying where a business is most exposed to fraud and which controls reduce it. Financial risk management covers fraud alongside credit and market risk."],
  ["business-due-diligence", "Business due diligence", "Checking a company before working with it: registration, ownership, licences, litigation and reputation. Business verification is the quick version of the same check."],
  ["financial-crime-prevention", "Financial crime prevention", "Controls that stop fraud, money laundering and sanctions breaches before they happen, from staff training to transaction monitoring."],
  ["blockchain-risk-analysis", "Blockchain risk analysis", "Assessing the risk of a wallet or transaction from its on-chain links. Crypto compliance teams use it alongside blockchain transaction monitoring."],
]);

export const businessCrimeTerms = defineTerms("Financial crime", [
  ["business-email-compromise", "Business email compromise (BEC)", "Criminals hack or spoof a company email account to redirect payments. CEO fraud and supplier impersonation are the most common forms."],
  ["ceo-fraud", "CEO fraud", "An email, call or deepfake that impersonates a senior executive and pressures staff into an urgent, confidential payment."],
  ["invoice-fraud", "Invoice fraud", "Fake or altered invoices sent to a business, often with changed bank details. Vendor fraud and the fake invoice scam work the same way."],
  ["payment-redirection-fraud", "Payment redirection fraud", "Tricking someone into sending a genuine payment to a criminal's account, usually through a spoofed email announcing new bank details."],
  ["payroll-fraud", "Payroll fraud", "Diverting salaries by impersonating an employee and changing their bank details, or adding fake employees to the payroll."],
  ["corporate-identity-theft", "Corporate identity theft", "Using a real company's name, registration number or directors' details to open accounts, take credit or run scams. Also called business identity theft."],
  ["authorized-push-payment-fraud", "Authorized push payment fraud (APP fraud)", "A victim is tricked into authorising a bank transfer to a criminal. Because the victim approved it, banks historically refused refunds; UK rules introduced in 2024 now require reimbursement in many cases."],
  ["wire-transfer-fraud", "Wire transfer fraud", "Fraud using bank wires, which settle quickly and are hard to reverse. Property purchases and business payments are frequent targets."],
  ["chargeback-fraud", "Chargeback fraud", "Falsely disputing a legitimate card purchase to get a refund, sometimes called friendly fraud. Merchants bear the loss."],
  ["synthetic-identity-fraud", "Synthetic identity fraud", "Building a fake identity from a mix of real and invented details. AI-generated fake identity documents make it easier, and synthetic identity theft harms the person whose real details were used."],
  ["document-fraud", "Document fraud", "Forging or altering identity documents, bank statements or certificates to deceive a business or authority."],
  ["cryptocurrency-extortion", "Cryptocurrency extortion", "Threats demanding payment in crypto, such as sextortion emails, threats to leak stolen data, or ransomware."],
  ["financial-misconduct", "Financial misconduct", "Improper financial behaviour by a firm or individual, from misleading investors to misusing client funds, which may or may not amount to a crime."],
  ["money-laundering-investigation", "Money laundering investigation", "Following criminal proceeds to identify the people and accounts involved, combining bank records, blockchain tracing and intelligence."],
]);