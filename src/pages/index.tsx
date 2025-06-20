import Head from "next/head";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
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
        <title>CipherTracers - Securing Your Crypto Future | Blockchain Intelligence & AML Compliance</title>
        <meta name="description" content="World-class blockchain intelligence to combat fraud and protect your crypto assets. CipherTracers provides AML compliance, blockchain forensics, and threat intelligence solutions." />
        <meta name="keywords" content="blockchain analytics, cryptocurrency intelligence, AML compliance, crypto forensics, blockchain security, Mastercard" />
        <meta property="og:title" content="CipherTracers - Securing Your Crypto Future" />
        <meta property="og:description" content="World-class blockchain intelligence to combat fraud and protect your crypto assets." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ciphertracers.com" />
        <meta property="og:site_name" content="CipherTracers" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTracers" />
        <link rel="canonical" href="https://ciphertracers.com" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        
        <main>
          <HeroSection />
          <TrustSignals />
          <TestimonialsSection />
          <SuccessStories />
          <ServicesOverview />
          <HowWeHelp />
          <BlogPreview />
        </main>

        <Footer />
      </div>
    </>
  );
}
