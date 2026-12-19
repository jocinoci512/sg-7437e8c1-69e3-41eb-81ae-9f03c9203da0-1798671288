import { defineTerms } from "./types";

export const forensicsTerms = defineTerms("Forensics", [
  ["blockchain-forensics", "Blockchain forensics", "Analysing blockchain records to reconstruct how funds moved, which services the addresses belong to and where the money ended up.", "blockchain-forensics-explained"],
  ["blockchain-intelligence", "Blockchain intelligence", "Combining on-chain data with off-chain information, such as known scam addresses, exchange records and sanctions lists, to identify the people and services behind transactions."],
  ["blockchain-analytics", "Blockchain analytics", "Software-assisted analysis of large volumes of blockchain data to find patterns such as money laundering, mixer use or links to known criminal wallets."],
  ["on-chain-analysis", "On-chain analysis", "Studying the data recorded directly on a blockchain: addresses, amounts, timing and smart contract interactions."],
  ["crypto-asset-tracing", "Crypto asset tracing", "Following specific funds hop by hop from the victim's wallet to their current location, which often ends at an exchange deposit address.", "can-cryptocurrency-be-traced-blockchain-forensics"],
  ["fund-flow-analysis", "Fund flow analysis", "Mapping how money splits, merges and moves across addresses over time. Also called transaction flow analysis."],
  ["address-clustering", "Address clustering", "Grouping addresses likely controlled by the same person or service, using patterns such as several addresses being spent together in one transaction."],
  ["address-attribution", "Address attribution", "Linking an address or cluster to a real-world entity, such as an exchange, a scam operation or a sanctioned group."],
  ["entity-identification", "Entity identification", "Determining which organisation operates a group of addresses, for example recognising that traced funds reached a specific exchange."],
  ["de-anonymization", "De-anonymization", "Connecting a pseudonymous address to a real identity. This usually depends on exchange records obtained by law enforcement, not on blockchain data alone."],
  ["cross-chain-analytics", "Cross-chain analytics", "Tracing funds as they move between blockchains through bridges and swaps, which requires matching transactions on both sides."],
  ["chain-of-custody", "Chain of custody", "A documented record of how evidence was collected, stored and handled, so investigators or a court can rely on it."],
  ["digital-evidence-preservation", "Digital evidence preservation", "Saving evidence such as transaction hashes, screenshots, messages and website addresses before it is deleted or changed.", "where-to-report-crypto-fraud-complete-guide"],
  ["forensic-reporting", "Forensic reporting", "A written summary of findings, methods and supporting data, prepared so exchanges, police or lawyers can act on it."],
  ["digital-forensics", "Digital forensics", "Recovering and examining data from devices and online accounts to establish what happened during an incident.", "digital-forensics-services-complete-guide"],
  ["threat-intelligence", "Threat intelligence", "Information about current attackers, scam infrastructure and tactics, used to detect and prevent attacks."],
  ["dark-web-intelligence", "Dark web intelligence", "Monitoring hidden marketplaces and forums for stolen data, malware sales and criminal activity linked to an organisation."],
]);