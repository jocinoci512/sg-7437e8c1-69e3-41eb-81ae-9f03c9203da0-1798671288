import { defineTerms } from "./types";

export const financialCrimeTerms = defineTerms("Financial crime", [
  ["money-laundering", "Money laundering", "Moving criminal proceeds through a series of transactions to hide where they came from. In crypto this can involve chain-hopping, mixers and cashing out through exchanges or brokers."],
  ["money-mule", "Money mule", "A person who moves money on behalf of criminals, sometimes knowingly and sometimes after being recruited through a fake job offer."],
  ["mixer", "Mixer", "A service that pools and redistributes coins to break the link between sender and receiver. Several mixers have been sanctioned or shut down by authorities."],
  ["illicit-transactions", "Illicit transactions", "Transfers linked to crime, such as scam proceeds, ransomware payments or payments to sanctioned entities."],
  ["ransomware", "Ransomware", "Malware that encrypts a victim's files and demands payment, usually in cryptocurrency, to unlock them.", "incident-response-services-emergency-guide"],
  ["ponzi-scheme", "Ponzi scheme", "A fraud that pays earlier investors with money from newer ones, while claiming the returns come from trading or mining."],
  ["account-takeover", "Account takeover", "When a criminal gains control of an exchange, email or wallet account, often through phishing or a SIM swap."],
  ["identity-theft", "Identity theft", "Using someone's personal details to open accounts, pass identity checks or take over existing accounts."],
]);

export const fraudTerms = defineTerms("Fraud", [
  ["pig-butchering", "Pig butchering", "A long-con scam where a contact builds trust over weeks, then guides the victim onto a fake investment platform and keeps asking for more deposits.", "pig-butchering-scams-complete-guide"],
  ["romance-baiting", "Romance baiting", "A term Interpol has encouraged in place of pig butchering: a fake relationship used to steer the victim into fraudulent crypto investments.", "pig-butchering-scams-complete-guide"],
  ["task-scam", "Task scam", "A fake job that pays for simple online tasks, such as rating products, and later requires the worker to deposit crypto to unlock their earnings."],
  ["address-poisoning", "Address poisoning", "An attacker sends tiny transactions from an address that looks almost identical to one you use, hoping you copy the wrong address from your history next time."],
  ["wallet-drainer", "Wallet drainer", "Malicious code on a phishing site that tricks you into signing approvals, then empties your wallet.", "crypto-wallet-draining-prevention-recovery-guide"],
  ["phishing", "Phishing", "Fake emails, websites or messages that imitate a trusted brand to steal logins, seed phrases or wallet approvals.", "how-to-spot-crypto-scams"],
  ["sim-swap", "SIM swap", "Persuading a mobile carrier to move your number to the attacker's SIM card, letting them intercept SMS codes and reset your accounts."],
  ["rug-pull", "Rug pull", "When a project's developers abandon it and take investors' funds, often by draining the liquidity behind a token."],
  ["deepfake-fraud", "Deepfake fraud", "Using AI-generated video or images of real people, such as celebrities or company executives, to promote fake investments or approve payments.", "how-to-identify-ai-deepfake-financial-fraud"],
  ["ai-voice-cloning", "AI voice cloning", "Copying someone's voice from short audio clips to impersonate them on a call, for example a relative asking for urgent money.", "how-ai-voice-cloning-is-used-in-financial-fraud"],
  ["recovery-scam", "Recovery scam", "A second scam aimed at fraud victims, where fake recovery agents charge upfront fees to return lost funds that never come back.", "how-to-recognize-cryptocurrency-recovery-scams"],
  ["advance-fee-fraud", "Advance-fee fraud", "Any scheme that demands a payment before releasing money you are supposedly owed, such as a tax or unlock fee on a fake platform."],
  ["social-engineering", "Social engineering", "Manipulating people rather than hacking systems: creating urgency, trust or fear so the victim acts against their own interest."],
  ["fake-trading-platform", "Fake trading platform", "A website or app that shows invented profits while deposits go straight to the scammers. Withdrawals are blocked or require extra fees."],
  ["impersonation-scam", "Impersonation scam", "Pretending to be a trusted organisation, such as an exchange's support team or a government agency, to obtain money or credentials.", "telegram-whatsapp-crypto-scam-awareness"],
]);