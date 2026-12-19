import Head from "next/head";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import TrustSignals from "@/components/home/TrustSignals";
import ServicesOverview from "@/components/home/ServicesOverview";
import HowWeHelp from "@/components/home/HowWeHelp";
import BlogPreview, { type PreviewArticle } from "@/components/home/BlogPreview";
import { CONTACT_INFO } from "@/lib/contactConfig";
import { supabase } from "@/integrations/supabase/client";

interface HomePageProps {
  latestArticles: PreviewArticle[];
}

export async function getStaticProps() {
  const { data } = await supabase
    .from("blog_posts")
    .select("slug, title, category, excerpt, read_time, publish_date, featured_image")
    .eq("status", "published")
    .order("publish_date", { ascending: false })
    .limit(3);

  return {
    props: { latestArticles: data || [] },
    revalidate: 3600,
  };
}

export default function HomePage({ latestArticles }: HomePageProps) {
  // JSON-LD Structured Data for rich snippets in Google Search
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cipher Trace",
    "url": "https://cipherstracers.com",
    "logo": "https://cipherstracers.com/favicon.ico",
    "description": "World-class blockchain intelligence and cryptocurrency forensics platform providing AML compliance, scam recovery, and fraud investigation services.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": CONTACT_INFO.phoneE164,
      "contactType": "Customer Service",
      "email": "support@cipherstracers.com",
      "availableLanguage": ["English"]
    },
    "sameAs": [
      "https://twitter.com/CipherTrace",
      "https://www.linkedin.com/company/ciphertrace"
    ],
    "areaServed": "Worldwide",
    "serviceType": [
      "Blockchain Intelligence",
      "Cryptocurrency Forensics",
      "AML Compliance",
      "Fraud Investigation",
      "Scam Recovery",
      "Crypto Asset Tracing"
    ]
  };

  return (
    <>
      <Head>
        <title>Cipher Trace | Blockchain Intelligence & Crypto Security</title>
        <meta 
          name="description" 
          content="Leading blockchain intelligence platform. Recover stolen crypto, prevent fraud, ensure AML compliance. Expert cryptocurrency forensics, scam investigation, and asset tracing for individuals and businesses worldwide." 
        />
        <meta 
          name="keywords" 
          content="Cipher Trace, CipherTrace, blockchain intelligence, crypto security, cryptocurrency forensics, scam recovery, bitcoin recovery, crypto fraud investigation, AML compliance, anti-money laundering crypto, blockchain analytics, cryptocurrency tracking, stolen crypto recovery, digital asset tracing, crypto scam prevention, blockchain forensics tools, cryptocurrency AML, crypto transaction monitoring, blockchain investigation, cryptocurrency compliance solutions, crypto asset recovery, bitcoin forensics, ethereum tracing, DeFi security, crypto fraud detection, blockchain threat intelligence, ransomware crypto tracking, cryptocurrency investigation services, crypto KYC verification, blockchain AML software, digital currency forensics, crypto mixer tracing, privacy coin investigation, cryptocurrency wallet analysis, blockchain transaction analysis, crypto exchange compliance, virtual asset service provider VASP, crypto regulatory compliance, blockchain security solutions, cryptocurrency risk assessment, crypto fraud prevention, digital asset security, blockchain monitoring tools, cryptocurrency investigation platform, crypto sanctions screening, blockchain data intelligence, cryptocurrency suspicious activity reporting SAR, crypto travel rule compliance, virtual currency investigation, blockchain address clustering, cryptocurrency entity attribution, crypto on-chain analytics, blockchain off-chain investigation" 
        />
        
        {/* Enhanced Open Graph tags */}
        <meta property="og:title" content="Cipher Trace: World-Class Blockchain Intelligence & Crypto Security" />
        <meta property="og:description" content="Industry-leading blockchain intelligence platform. Expert crypto forensics, scam recovery, AML compliance. Track & recover stolen cryptocurrency with industry-leading tools." />
        <meta property="og:url" content="https://cipherstracers.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cipherstracers.com/og-image.jpg" />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTrace" />
        <meta name="twitter:title" content="Cipher Trace | Blockchain Intelligence & Crypto Security" />
        <meta name="twitter:description" content="Leading blockchain forensics platform. Recover stolen crypto, prevent fraud, ensure compliance. Trusted by businesses worldwide." />
        <meta name="twitter:image" content="https://cipherstracers.com/og-image.jpg" />
        
        {/* Additional SEO meta tags */}
        <meta name="author" content="Cipher Trace" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://cipherstracers.com" />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Section */}
          <HeroSection />

          {/* Trust Signals */}
          <TrustSignals />

          {/* How We Help */}
          <HowWeHelp />

          {/* Services Overview */}
          <ServicesOverview />

          {/* Blog Preview / Resources */}
          <BlogPreview articles={latestArticles} />

          <section className="bg-ink text-ink-foreground" aria-labelledby="closing-title">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-20 lg:px-8">
              <div className="max-w-2xl">
                <h2 id="closing-title" className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                  The sooner the records are reviewed, the clearer the trail.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">
                  Start a report with the transaction details you have. Never include a seed phrase or private key.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/report-scam"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Start a report
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}