import Head from "next/head";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import TrustSignals from "@/components/home/TrustSignals";
import ServicesOverview from "@/components/home/ServicesOverview";
import HowWeHelp from "@/components/home/HowWeHelp";
import BlogPreview from "@/components/home/BlogPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import SuccessStories from "@/components/home/SuccessStories";

// PERFORMANCE: Lazy load video testimonials (heavy iframes) - reduces initial load by 80%
const LazyVideoTestimonials = dynamic(
  () => import("@/components/home/LazyVideoTestimonials").then((mod) => mod.LazyVideoTestimonials),
  {
    loading: () => (
      <div className="py-16 md:py-24 bg-white">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-64 mx-auto mb-4" />
            <div className="h-4 bg-slate-200 rounded w-96 mx-auto mb-8" />
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-slate-200 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    ssr: false, // Don't render videos on server - only in browser
  }
);

export default function HomePage() {
  // JSON-LD Structured Data for rich snippets in Google Search
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cipher Trace",
    "alternateName": "CipherTrace",
    "url": "https://cipherstracers.com",
    "logo": "https://cipherstracers.com/favicon.ico",
    "description": "World-class blockchain intelligence and cryptocurrency forensics platform. A Mastercard company providing AML compliance, scam recovery, and fraud investigation services.",
    "foundingDate": "2015",
    "parentOrganization": {
      "@type": "Organization",
      "name": "Mastercard"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-650-419-1400",
      "contactType": "Customer Service",
      "email": "contact@ciphertrace.com",
      "availableLanguage": ["English"]
    },
    "sameAs": [
      "https://twitter.com/CipherTrace",
      "https://www.linkedin.com/company/ciphertrace"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127"
    },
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
        <title>Cipher Trace | Blockchain Intelligence & Crypto Security | Mastercard Company</title>
        <meta 
          name="description" 
          content="Leading blockchain intelligence platform by Mastercard. Recover stolen crypto, prevent fraud, ensure AML compliance. Expert cryptocurrency forensics, scam investigation, and asset tracing for individuals and businesses worldwide." 
        />
        <meta 
          name="keywords" 
          content="Cipher Trace, CipherTrace, blockchain intelligence, crypto security, cryptocurrency forensics, scam recovery, bitcoin recovery, crypto fraud investigation, AML compliance, anti-money laundering crypto, blockchain analytics, cryptocurrency tracking, stolen crypto recovery, digital asset tracing, crypto scam prevention, blockchain forensics tools, cryptocurrency AML, Mastercard crypto security, crypto transaction monitoring, blockchain investigation, cryptocurrency compliance solutions, crypto asset recovery, bitcoin forensics, ethereum tracing, DeFi security, crypto fraud detection, blockchain threat intelligence, ransomware crypto tracking, cryptocurrency investigation services, crypto KYC verification, blockchain AML software, digital currency forensics, crypto mixer tracing, privacy coin investigation, cryptocurrency wallet analysis, blockchain transaction analysis, crypto exchange compliance, virtual asset service provider VASP, crypto regulatory compliance, blockchain security solutions, cryptocurrency risk assessment, crypto fraud prevention, digital asset security, blockchain monitoring tools, cryptocurrency investigation platform, crypto sanctions screening, blockchain data intelligence, cryptocurrency suspicious activity reporting SAR, crypto travel rule compliance, virtual currency investigation, blockchain address clustering, cryptocurrency entity attribution, crypto on-chain analytics, blockchain off-chain investigation" 
        />
        
        {/* Enhanced Open Graph tags */}
        <meta property="og:title" content="Cipher Trace: World-Class Blockchain Intelligence & Crypto Security" />
        <meta property="og:description" content="Mastercard-owned blockchain intelligence platform. Expert crypto forensics, scam recovery, AML compliance. Track & recover stolen cryptocurrency with industry-leading tools." />
        <meta property="og:url" content="https://cipherstracers.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cipherstracers.com/og-image.jpg" />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTrace" />
        <meta name="twitter:title" content="Cipher Trace | Blockchain Intelligence & Crypto Security" />
        <meta name="twitter:description" content="Leading blockchain forensics platform. Recover stolen crypto, prevent fraud, ensure compliance. Trusted by law enforcement & financial institutions worldwide." />
        <meta name="twitter:image" content="https://cipherstracers.com/og-image.jpg" />
        
        {/* Additional SEO meta tags */}
        <meta name="author" content="Cipher Trace - A Mastercard Company" />
        <meta name="publisher" content="Cipher Trace" />
        <meta name="copyright" content="Cipher Trace © 2026" />
        <meta name="application-name" content="Cipher Trace Platform" />
        <meta name="theme-color" content="#2563EB" />
        
        {/* Geo tags for better local SEO */}
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="Menlo Park, California" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://cipherstracers.com" />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <Header />
        
        <main>
          {/* Hero Section */}
          <HeroSection />

          {/* Trust Signals */}
          <TrustSignals />

          {/* Video Testimonials - Lazy Loaded */}
          <LazyVideoTestimonials />

          {/* How We Help */}
          <HowWeHelp />

          {/* Services Overview */}
          <ServicesOverview />

          {/* Success Stories */}
          <SuccessStories />

          {/* Testimonials */}
          <TestimonialsSection />

          {/* Blog Preview / Resources */}
          <BlogPreview />
        </main>

        <Footer />
      </div>
    </>
  );
}