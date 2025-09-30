import Head from "next/head";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import TrustSignals from "@/components/home/TrustSignals";
import ServicesOverview from "@/components/home/ServicesOverview";
import HowWeHelp from "@/components/home/HowWeHelp";
import BlogPreview from "@/components/home/BlogPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import SuccessStories from "@/components/home/SuccessStories";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>CipherTrace - Global Scam Recovery | $754M+ Funds Recovered | 85+ Countries</title>
        <meta name="description" content="World's #1 blockchain intelligence company helping scam victims recover stolen crypto. Romance scams, investment fraud, employment scams - we've helped 37,000+ victims across 85+ countries recover $754M+." />
        <meta name="keywords" content="scam recovery, crypto recovery, romance scam help, investment fraud recovery, blockchain forensics, stolen crypto, CipherTrace, Mastercard, cryptocurrency tracing, fraud investigation, scam victims" />
        
        {/* Enhanced Open Graph */}
        <meta property="og:title" content="CipherTrace - Recover Your Stolen Crypto | 37,000+ Victims Helped Worldwide" />
        <meta property="og:description" content="Been scammed? We can help! World-class blockchain intelligence to recover stolen funds from romance scams, crypto fraud, and financial crimes. 24/7 emergency response in 85+ countries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ciphertracers.com" />
        <meta property="og:site_name" content="CipherTrace" />
        <meta property="og:image" content="https://ciphertracers.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTrace" />
        <meta name="twitter:creator" content="@CipherTrace" />
        <meta name="twitter:title" content="CipherTrace - Recover Your Stolen Crypto | 37,000+ Victims Helped" />
        <meta name="twitter:description" content="🚨 Been scammed? We can help recover your stolen crypto! $754M+ recovered for victims worldwide. Romance scams, investment fraud, employment scams - 24/7 emergency response." />
        <meta name="twitter:image" content="https://ciphertracers.com/twitter-image.jpg" />
        
        {/* Structured Data for Enhanced SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "CipherTrace",
              "alternateName": "CipherTracers",
              "url": "https://ciphertracers.com",
              "logo": "https://ciphertracers.com/logo.png",
              "description": "World's leading blockchain intelligence and cryptocurrency recovery company, helping scam victims recover stolen funds globally.",
              "parentOrganization": {
                "@type": "Organization",
                "name": "Mastercard"
              },
              "foundingDate": "2015",
              "serviceArea": {
                "@type": "Place",
                "name": "Worldwide"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Cryptocurrency Recovery Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Romance Scam Recovery",
                      "description": "Recovery of funds stolen through romance scams"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service", 
                      "name": "Investment Fraud Recovery",
                      "description": "Recovery of funds from fake cryptocurrency investments"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Employment Scam Recovery", 
                      "description": "Recovery of funds stolen through fake job opportunities"
                    }
                  }
                ]
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-800-CIPHER",
                "contactType": "emergency service",
                "availableLanguage": ["English", "Spanish", "French", "German", "Japanese"],
                "hoursAvailable": "24/7"
              },
              "areaServed": [
                {"@type": "Country", "name": "United States"},
                {"@type": "Country", "name": "United Kingdom"}, 
                {"@type": "Country", "name": "Germany"},
                {"@type": "Country", "name": "Canada"},
                {"@type": "Country", "name": "Australia"},
                {"@type": "Country", "name": "Japan"}
              ]
            })
          }}
        />
        
        {/* Additional Meta Tags for Global SEO */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="United States" />
        <meta name="ICBM" content="37.7749, -122.4194" />
        <meta name="language" content="en" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="1 day" />
        
        {/* Canonical and Alternates */}
        <link rel="canonical" href="https://ciphertracers.com" />
        <link rel="alternate" hrefLang="en" href="https://ciphertracers.com" />
        <link rel="alternate" hrefLang="en-us" href="https://ciphertracers.com" />
        <link rel="alternate" hrefLang="en-gb" href="https://ciphertracers.com/uk" />
        <link rel="alternate" hrefLang="de" href="https://ciphertracers.com/de" />
        
        {/* Preconnects for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Additional Security Headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        
        <main>
          {/* Hero with emergency scam recovery focus */}
          <HeroSection />
          
          {/* Live global trust signals and recovery stats */}
          <TrustSignals />
          
          {/* Real victim testimonials from around the world */}
          <TestimonialsSection />
          
          {/* Detailed success stories by scam type */}
          <SuccessStories />
          
          {/* Service offerings for scam recovery */}
          <ServicesOverview />
          
          {/* How we specifically help individuals */}
          <HowWeHelp />
          
          {/* Educational content and resources */}
          <BlogPreview />
        </main>

        <Footer />
      </div>
    </>
  );
}
