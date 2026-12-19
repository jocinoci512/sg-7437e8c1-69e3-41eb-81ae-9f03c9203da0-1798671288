import { defineTerms } from "./types";

export const blockchainTerms = defineTerms("Blockchain", [
  ["blockchain", "Blockchain", "A shared database that records transactions in linked blocks. Each block references the one before it, so altering past records would mean rewriting every later block, which the network rejects."],
  ["distributed-ledger", "Distributed ledger", "A record of transactions copied across many independent computers instead of being held by one company. Bitcoin and Ethereum are public distributed ledgers."],
  ["public-ledger", "Public ledger", "A blockchain anyone can read. Every transaction, amount and wallet address is visible, which is what makes cryptocurrency tracing possible."],
  ["blockchain-network", "Blockchain network", "The computers, called nodes, that store the ledger, relay transactions and agree on which new blocks are valid."],
  ["smart-contract", "Smart contract", "Code deployed on a blockchain that runs automatically when its conditions are met. Tokens, exchanges and lending apps are built from smart contracts, and flaws in that code can be exploited."],
  ["blockchain-explorer", "Blockchain explorer", "A website that lets you search a blockchain by transaction hash, wallet address or block number. Examples include mempool.space for Bitcoin and Etherscan for Ethereum."],
  ["stablecoin", "Stablecoin", "A cryptocurrency designed to hold a steady value, usually pegged to the US dollar. Its predictable value makes it popular for payments, and also with scammers.", "usdt-stablecoin-scams-security"],
  ["bitcoin", "Bitcoin", "The first cryptocurrency, launched in 2009. Bitcoin transactions are public and pseudonymous: addresses are visible, but the people behind them are not named on-chain.", "can-cryptocurrency-be-traced-blockchain-forensics"],
  ["ethereum", "Ethereum", "A blockchain that runs smart contracts. Its native currency is ether (ETH), and many tokens, including large amounts of USDT and USDC, are issued on it."],
  ["usdt-usdc", "USDT and USDC", "Dollar-pegged stablecoins issued by Tether and Circle. Both issuers can freeze tokens held at specific addresses, which can matter when stolen funds are reported quickly.", "usdt-stablecoin-scams-security"],
  ["cross-chain-bridge", "Cross-chain bridge", "A service that moves value from one blockchain to another. Criminals use bridges to complicate tracing, and bridges themselves have been frequent hacking targets."],
  ["defi", "DeFi (decentralised finance)", "Lending, trading and earning services run by smart contracts instead of a company. DeFi removes intermediaries, but it also removes anyone who could reverse a mistake."],
]);

export const transactionTerms = defineTerms("Transactions", [
  ["transaction-hash", "Transaction hash (TXID)", "A unique ID for a single transaction. Pasting it into a blockchain explorer shows the sender, receiver, amount and time, and it is the most useful detail to include in a fraud report.", "where-to-report-crypto-fraud-complete-guide"],
  ["wallet-address", "Wallet address", "A public identifier that funds are sent to, such as an address starting with bc1 on Bitcoin or 0x on Ethereum. Sharing an address is safe; sharing a private key is not."],
  ["transaction-history", "Transaction history", "The full record of transfers in and out of an address. It is the starting point for any trace and for documenting what happened."],
  ["confirmations", "Confirmations", "The number of blocks added after the block containing a transaction. The more confirmations, the more settled the transaction."],
  ["transaction-finality", "Transaction finality", "The point at which a transaction cannot be changed or undone. Unlike a card payment, there is no chargeback on a blockchain, which is why cryptocurrency transactions are so difficult to reverse."],
  ["token-approval", "Token approval", "Permission you grant a smart contract to spend tokens from your wallet. Malicious approvals are how many wallet drainers empty accounts, so unused approvals should be revoked.", "crypto-wallet-draining-prevention-recovery-guide"],
]);