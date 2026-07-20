-- Create FAQ table for accordion-style Q&A section (if not exists)
CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "faqs_public_read" ON faqs;
DROP POLICY IF EXISTS "faqs_admin_write" ON faqs;

-- Public read access (no auth required for viewing FAQs)
CREATE POLICY "faqs_public_read" ON faqs
  FOR SELECT USING (is_active = true);

-- Admin write access (authenticated users can manage)
CREATE POLICY "faqs_admin_write" ON faqs
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Create indexes for fast queries
DROP INDEX IF EXISTS idx_faqs_category;
DROP INDEX IF EXISTS idx_faqs_active;
CREATE INDEX idx_faqs_category ON faqs(category, display_order);
CREATE INDEX idx_faqs_active ON faqs(is_active, display_order);

-- Clear existing data
TRUNCATE TABLE faqs;

-- Insert comprehensive FAQ data using dollar-quoted strings (avoids apostrophe issues)
INSERT INTO faqs (question, answer, category, display_order) VALUES
-- Crypto Recovery FAQs
('Can stolen cryptocurrency be recovered?', 
$$<p>Yes, stolen cryptocurrency can often be recovered through blockchain forensics and investigation. Success depends on several factors:</p>
<ul>
<li><strong>Speed of Response:</strong> The faster you report the theft, the higher the recovery chances</li>
<li><strong>Type of Theft:</strong> Exchange hacks, wallet compromises, and scams each require different approaches</li>
<li><strong>Blockchain Trail:</strong> Most cryptocurrencies leave traceable digital footprints</li>
<li><strong>Exchange Cooperation:</strong> If funds reach a known exchange, freezing assets is possible</li>
</ul>
<p>Cipher Trace has successfully recovered over $400 million in stolen crypto using advanced blockchain intelligence and forensic tools. Our team traces transactions across multiple blockchains, identifies wallet owners, and works with law enforcement and exchanges to freeze and recover assets.</p>$$, 
'Recovery', 1),

('How long does crypto recovery take?', 
$$<p>Recovery timelines vary based on complexity:</p>
<ul>
<li><strong>Simple Cases:</strong> 2-6 weeks (single exchange, clear trail)</li>
<li><strong>Complex Cases:</strong> 2-6 months (multiple exchanges, mixing services, international jurisdictions)</li>
<li><strong>Legal Recovery:</strong> 6-18 months (court orders, frozen assets, legal proceedings)</li>
</ul>
<p>We prioritize speed while ensuring thorough investigation. Our blockchain forensics team begins tracing within 24 hours of engagement, and we provide weekly progress updates throughout the recovery process.</p>$$, 
'Recovery', 2),

('What information do I need to start recovery?', 
$$<p>To begin crypto recovery investigation, gather:</p>
<ul>
<li><strong>Transaction Details:</strong> Transaction IDs (TxHash), wallet addresses, amounts, dates</li>
<li><strong>Communication Records:</strong> Emails, messages, website URLs of scammers</li>
<li><strong>Account Information:</strong> Exchange accounts, wallet screenshots, login history</li>
<li><strong>Documentation:</strong> Contracts, investment agreements, payment receipts</li>
<li><strong>Timeline:</strong> Detailed chronology of events leading to the theft</li>
</ul>
<p>Don't worry if you're missing some information—our forensics team can reconstruct many details through blockchain analysis. The more information you provide, the faster we can begin recovery.</p>$$, 
'Recovery', 3),

-- Investigation Services FAQs
('What is blockchain forensics?', 
$$<p>Blockchain forensics is the science of tracing cryptocurrency transactions to identify the flow of funds and uncover the identities behind wallet addresses. Our process includes:</p>
<ul>
<li><strong>Transaction Tracing:</strong> Following crypto through multiple hops across blockchains</li>
<li><strong>Wallet Clustering:</strong> Identifying related addresses controlled by the same entity</li>
<li><strong>Exchange Attribution:</strong> Determining which exchanges hold traced funds</li>
<li><strong>Identity Resolution:</strong> Connecting wallet addresses to real-world identities</li>
<li><strong>Evidence Collection:</strong> Documenting findings for legal proceedings</li>
</ul>
<p>Cipher Trace uses proprietary tools that analyze over 900 cryptocurrencies across 50+ blockchains, providing the most comprehensive crypto intelligence available.</p>$$, 
'Investigation', 4),

('Do you work with law enforcement?', 
$$<p>Yes, Cipher Trace maintains strong partnerships with law enforcement agencies worldwide, including:</p>
<ul>
<li><strong>Federal Agencies:</strong> FBI, Secret Service, IRS Criminal Investigation, Homeland Security</li>
<li><strong>International Police:</strong> Interpol, Europol, national police forces in 78 countries</li>
<li><strong>Regulatory Bodies:</strong> FinCEN, SEC, CFTC, and international financial regulators</li>
<li><strong>Prosecutors:</strong> District attorneys and prosecutors handling crypto crime cases</li>
</ul>
<p>We provide forensic evidence packages that meet legal standards for court proceedings, and our investigators are available to testify as expert witnesses. Our reports have been used in successful prosecutions worldwide.</p>$$, 
'Investigation', 5),

-- Scams & Fraud FAQs
('What are the most common crypto scams?', 
$$<p>Be aware of these prevalent cryptocurrency scams:</p>
<ul>
<li><strong>Romance Scams:</strong> Fraudsters build relationships to convince victims to "invest" in fake crypto platforms</li>
<li><strong>Investment Scams:</strong> Fake trading platforms, Ponzi schemes, and guaranteed-return promises</li>
<li><strong>Phishing Attacks:</strong> Fake websites and emails stealing wallet credentials</li>
<li><strong>Rug Pulls:</strong> New tokens where developers abandon the project and steal funds</li>
<li><strong>Fake Exchanges:</strong> Websites mimicking legitimate exchanges to steal deposits</li>
<li><strong>Impersonation:</strong> Scammers pretending to be Elon Musk, exchanges, or support staff</li>
<li><strong>Pump and Dump:</strong> Coordinated schemes to inflate token prices artificially</li>
</ul>
<p>Learn more in our comprehensive <a href="/blog/how-to-spot-crypto-scams" class="text-blue-600 hover:underline">Crypto Scam Prevention Guide</a>.</p>$$, 
'Fraud Prevention', 6),

('How do I report a crypto scam?', 
$$<p>Take these immediate steps after discovering a crypto scam:</p>
<ol>
<li><strong>Stop All Contact:</strong> Cease communication with the scammer immediately</li>
<li><strong>Document Everything:</strong> Save all messages, transaction IDs, wallet addresses, and screenshots</li>
<li><strong>Report to Authorities:</strong>
   <ul>
   <li>USA: <a href="https://www.ic3.gov" target="_blank" class="text-blue-600 hover:underline">IC3.gov</a> (FBI Internet Crime Complaint Center)</li>
   <li>UK: <a href="https://www.actionfraud.police.uk" target="_blank" class="text-blue-600 hover:underline">Action Fraud</a></li>
   <li>Canada: Canadian Anti-Fraud Centre</li>
   <li>Australia: ACORN (Australian Cybercrime Online Reporting Network)</li>
   </ul>
</li>
<li><strong>Contact Your Exchange:</strong> If funds passed through known exchanges, request immediate account freezing</li>
<li><strong>Engage Forensics Team:</strong> <a href="/report-scam" class="text-blue-600 hover:underline">Contact Cipher Trace</a> for professional investigation and recovery</li>
</ol>$$, 
'Fraud Prevention', 7),

-- Pricing & Services FAQs
('How much does crypto recovery cost?', 
$$<p>Cipher Trace offers transparent pricing based on case complexity:</p>
<ul>
<li><strong>Initial Consultation:</strong> Free 30-minute assessment to evaluate your case</li>
<li><strong>Investigation Fee:</strong> $3,000-$15,000 depending on scope (one-time fee)</li>
<li><strong>Success Fee:</strong> 15-25% of recovered funds (only if recovery is successful)</li>
<li><strong>No Recovery, Reduced Fee:</strong> If we cannot recover funds, you pay only the investigation fee</li>
</ul>
<p>We provide a detailed quote after reviewing your case details. Complex cases involving multiple jurisdictions or sophisticated laundering may require higher fees. Payment plans are available for qualifying cases over $50,000.</p>$$, 
'Pricing', 8),

('What cryptocurrencies can you trace?', 
$$<p>Cipher Trace supports comprehensive tracing across 900+ cryptocurrencies, including:</p>
<ul>
<li><strong>Major Coins:</strong> Bitcoin (BTC), Ethereum (ETH), Litecoin (LTC), Bitcoin Cash (BCH)</li>
<li><strong>Privacy Coins:</strong> Monero (XMR), Zcash (ZEC), Dash (DASH) — advanced de-anonymization techniques</li>
<li><strong>Stablecoins:</strong> USDT (Tether), USDC, DAI, BUSD</li>
<li><strong>DeFi Tokens:</strong> All ERC-20 and BEP-20 tokens</li>
<li><strong>Altcoins:</strong> Ripple (XRP), Cardano (ADA), Polkadot (DOT), Solana (SOL), and hundreds more</li>
<li><strong>NFTs:</strong> Non-fungible tokens on Ethereum, Solana, and other chains</li>
</ul>
<p>Our proprietary tools trace across multiple blockchains, even when scammers attempt to obfuscate trails through cross-chain swaps and mixing services.</p>$$, 
'Pricing', 9),

-- Technical FAQs
('What is AML compliance for cryptocurrency?', 
$$<p>Anti-Money Laundering (AML) compliance ensures cryptocurrency businesses prevent illicit financial activity. Key components include:</p>
<ul>
<li><strong>Know Your Customer (KYC):</strong> Identity verification for all users</li>
<li><strong>Transaction Monitoring:</strong> Real-time screening for suspicious activity</li>
<li><strong>Sanctions Screening:</strong> Blocking transactions with sanctioned entities</li>
<li><strong>Suspicious Activity Reports (SARs):</strong> Filing reports with FinCEN for unusual transactions</li>
<li><strong>Risk Assessment:</strong> Evaluating customer and transaction risk levels</li>
</ul>
<p>Cipher Trace provides AML compliance solutions (Sentry, Traveler) used by major exchanges and financial institutions to meet regulatory requirements globally.</p>$$, 
'Technical', 10),

('Can you trace privacy coins like Monero?', 
$$<p>Yes, while privacy coins use advanced cryptographic techniques to obscure transaction details, Cipher Trace employs sophisticated forensic methods to trace them:</p>
<ul>
<li><strong>Network Analysis:</strong> Monitoring blockchain network patterns and timing</li>
<li><strong>Statistical Correlation:</strong> Analyzing transaction amounts and patterns</li>
<li><strong>Exchange Integration Points:</strong> Tracking where privacy coins convert to traceable assets</li>
<li><strong>IP Address Correlation:</strong> Network-level monitoring (when possible)</li>
<li><strong>Probabilistic Tracing:</strong> Statistical models to identify likely transaction paths</li>
</ul>
<p>While privacy coin tracing is more complex and results may be probabilistic rather than deterministic, we have successfully traced Monero, Zcash, and Dash in numerous investigations, particularly when funds eventually move to exchanges or convert to non-private cryptocurrencies.</p>$$, 
'Technical', 11),

-- Business Services FAQs
('Do you offer services for businesses?', 
$$<p>Yes, Cipher Trace provides enterprise-grade solutions for cryptocurrency businesses, financial institutions, and corporations:</p>
<ul>
<li><strong>AML/CFT Compliance:</strong> Transaction monitoring and regulatory reporting tools</li>
<li><strong>Exchange Security:</strong> Real-time threat detection and wallet monitoring</li>
<li><strong>Investigation Services:</strong> Internal fraud investigations and incident response</li>
<li><strong>Training Programs:</strong> Blockchain forensics training for compliance teams</li>
<li><strong>Expert Testimony:</strong> Court-qualified witnesses for legal proceedings</li>
<li><strong>Due Diligence:</strong> Wallet and counterparty risk assessment</li>
</ul>
<p>Our business clients include major cryptocurrency exchanges, banks, hedge funds, law firms, and government agencies. <a href="/contact" class="text-blue-600 hover:underline">Contact us</a> for enterprise pricing and custom solutions.</p>$$, 
'Business', 12);