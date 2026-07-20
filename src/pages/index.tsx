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
  return (
    <>
      <Head>
        <title>Cipher Trace | Secure Your Crypto Future with Blockchain Intelligence</title>
        <meta name="description" content="World-class blockchain intelligence to combat fraud and protect your crypto assets. Recover from scams with Cipher Trace forensic tools and AML compliance solutions." />
        <meta name="keywords" content="Cipher Trace, blockchain intelligence, crypto security, AML compliance, cryptocurrency forensics, scam recovery, Mastercard crypto, blockchain analytics" />
        <meta property="og:title" content="Cipher Trace: Securing Your Crypto Future" />
        <meta property="og:description" content="Leading blockchain intelligence platform for crypto security, scam recovery, and AML compliance. A Mastercard Company." />
        <meta property="og:url" content="https://cipherstracers.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cipherstracers.com/og-image.jpg" />
        <link rel="canonical" href="https://cipherstracers.com" />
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