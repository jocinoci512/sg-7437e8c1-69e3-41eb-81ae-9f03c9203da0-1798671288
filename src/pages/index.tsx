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
import { CaseMetrics } from "@/components/home/CaseMetrics";
import { TrustBadges } from "@/components/home/TrustBadges";
import { ClientStories, type ClientVideo, type CountryHelped } from "@/components/home/ClientStories";
import TestimonialsSection, { type ClientTestimonial } from "@/components/home/TestimonialsSection";
import { ScamAwarenessSection } from "@/components/home/scam-awareness/ScamAwarenessSection";
import { ScamAwarenessToolsSection } from "@/components/home/scam-awareness/ScamAwarenessToolsSection";
import { FloatingSectionNav } from "@/components/home/scam-awareness/FloatingSectionNav";
import { supabase } from "@/integrations/supabase/client";
import { isEditorialHold } from "@/lib/editorialHolds";

interface HomePageProps {
  latestArticles: PreviewArticle[];
  latestAlerts: ScamAlert[];
  clientVideos: ClientVideo[];
  countriesHelped: CountryHelped[];
  testimonials: ClientTestimonial[];
}

export async function getStaticProps() {
  const { data } = await supabase
    .from("blog_posts")
    .select("slug, title, category, excerpt, read_time, publish_date, featured_image")
    .eq("status", "published")
    .order("publish_date", { ascending: false })
    .limit(30);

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

  const { data: testimonialRows } = await supabase
    .from("client_testimonials")
    .select("id, client_label, quote, country, scam_type")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  const clientVideos = (videos || []) as ClientVideo[];
  const countriesHelped: CountryHelped[] = Array.from(
    new Map(
      clientVideos
        .filter((v) => v.country && v.country_code)
        .map((v) => [
          v.country_code as string,
          {
            id: v.country_code as string,
            country: v.country as string,
            country_code: v.country_code as string,
            focus: v.scam_type,
          },
        ])
    ).values()
  );

  return {
    props: {
      latestArticles: (data || []).filter((post) => !isEditorialHold(post.slug)).slice(0, 3),
      latestAlerts: (alerts || []) as ScamAlert[],
      clientVideos,
      countriesHelped,
      testimonials: (testimonialRows || []) as ClientTestimonial[],
    },
    revalidate: 300,
  };
}

export default function HomePage({ latestArticles, latestAlerts, clientVideos, countriesHelped, testimonials }: HomePageProps) {
  // JSON-LD Structured Data for rich snippets in Google Search
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cipher Trace",
    "url": "https://cipherstracers.com",
    "logo": "https://cipherstracers.com/favicon.ico",
    "description": "Educational guidance on scam warning signs, blockchain transaction records and preserving evidence for reports.",
    "areaServed": "Worldwide",
    "parentOrganization": {
      "@type": "Organization",
      "name": "Mastercard"
    }
  };

  return (
    <>
      <Head>
        <title>Cipher Trace, a Mastercard Company | Crypto Scam Reporting & Blockchain Tracing</title>
        <meta 
          name="description" 
          content="Cipher Trace, a Mastercard Company, helps you organise evidence, trace where funds moved on the blockchain, and prepare a clear report for exchanges and law enforcement." 
        />
        
        {/* Enhanced Open Graph tags */}
        <meta property="og:title" content="Cipher Trace, a Mastercard Company | Crypto Scam Reporting & Blockchain Tracing" />
        <meta property="og:description" content="A Mastercard Company. Organise your evidence, trace where funds moved, and prepare a clear report for exchanges and authorities." />
        <meta property="og:url" content="https://cipherstracers.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cipher Trace, a Mastercard Company | Crypto Scam Reporting & Blockchain Tracing" />
        <meta name="twitter:description" content="A Mastercard Company. Organise your evidence, trace where funds moved, and prepare a clear report for exchanges and authorities." />
        <meta name="twitter:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        
        {/* Additional SEO meta tags */}
        <meta name="author" content="Cipher Trace, a Mastercard Company" />
        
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

          <CaseMetrics />

          <ClientStories videos={clientVideos} countries={countriesHelped} />

          <TestimonialsSection testimonials={testimonials} />

          {/* How We Help */}
          <HowWeHelp />

          {/* Services Overview */}
          <ServicesOverview />

          {/* Blog Preview / Resources */}
          <BlogPreview articles={latestArticles} />

          <ScamAwarenessSection />

          <ScamAwarenessToolsSection />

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

          <TrustBadges />
        </main>

        <FloatingSectionNav />

        <Footer />
      </div>
    </>
  );
}