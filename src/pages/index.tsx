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
import { ScamAlertFeed, type ScamAlert } from "@/components/home/ScamAlertFeed";
import { ClientStories, type ClientVideo, type CountryHelped } from "@/components/home/ClientStories";
import { CONTACT_INFO } from "@/lib/contactConfig";
import { supabase } from "@/integrations/supabase/client";

interface HomePageProps {
  latestArticles: PreviewArticle[];
  latestAlerts: ScamAlert[];
  videos: ClientVideo[];
  countries: CountryHelped[];
}

export async function getStaticProps() {
  const { data } = await supabase
    .from("blog_posts")
    .select("slug, title, category, excerpt, read_time, publish_date, featured_image")
    .eq("status", "published")
    .order("publish_date", { ascending: false })
    .limit(3);

  const { data: alerts } = await supabase
    .from("scam_alerts")
    .select("id, title, summary, severity, category, source_name, source_url, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(6);

  const { data: videos } = await supabase
    .from("client_videos")
    .select("id, vimeo_id, title, scam_type, country, country_code, description")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  const { data: countries } = await supabase
    .from("countries_helped")
    .select("id, country, country_code, focus")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  return {
    props: {
      latestArticles: data || [],
      latestAlerts: (alerts || []) as ScamAlert[],
      videos: (videos || []) as ClientVideo[],
      countries: (countries || []) as CountryHelped[],
    },
    revalidate: 300,
  };
}

export default function HomePage({ latestArticles, latestAlerts, videos, countries }: HomePageProps) {
  // JSON-LD Structured Data for rich snippets in Google Search
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cipher Trace",
    "url": "https://cipherstracers.com",
    "logo": "https://cipherstracers.com/favicon.ico",
    "description": "Blockchain tracing and crypto scam reporting support. Cipher Trace helps people and businesses organise evidence, map where funds moved, and prepare reports for exchanges and authorities.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": CONTACT_INFO.phoneE164,
      "contactType": "Customer Service",
      "email": "support@cipherstracers.com",
      "availableLanguage": ["English"]
    },
    "areaServed": "Worldwide",
    "serviceType": [
      "Blockchain Transaction Tracing",
      "Crypto Scam Reporting Support",
      "Fraud Investigation",
      "Compliance Research"
    ]
  };

  return (
    <>
      <Head>
        <title>Cipher Trace | Crypto Scam Reporting & Blockchain Tracing</title>
        <meta 
          name="description" 
          content="Lost crypto to a scam? Cipher Trace helps you organise evidence, trace where funds moved on the blockchain, and prepare a clear report for exchanges and law enforcement." 
        />
        <meta 
          name="keywords" 
          content="crypto scam reporting, blockchain tracing, cryptocurrency fraud investigation, report crypto fraud, crypto scam help, bitcoin transaction tracing, blockchain forensics, crypto scam evidence, pig butchering scam help, crypto compliance research" 
        />
        
        {/* Enhanced Open Graph tags */}
        <meta property="og:title" content="Cipher Trace | Crypto Scam Reporting & Blockchain Tracing" />
        <meta property="og:description" content="Organise your evidence, trace where funds moved, and prepare a clear report for exchanges and authorities." />
        <meta property="og:url" content="https://cipherstracers.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cipherstracers.com/og-image.jpg" />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cipher Trace | Crypto Scam Reporting & Blockchain Tracing" />
        <meta name="twitter:description" content="Organise your evidence, trace where funds moved, and prepare a clear report for exchanges and authorities." />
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

          <ScamAlertFeed initialAlerts={latestAlerts} />

          {/* Trust Signals */}
          <TrustSignals />

          {/* How We Help */}
          <HowWeHelp />

          <ClientStories videos={videos} countries={countries} />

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