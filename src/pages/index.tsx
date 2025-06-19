
import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Search, AlertTriangle, Users, TrendingUp, CheckCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustSignals from "@/components/home/TrustSignals";
import ServicesOverview from "@/components/home/ServicesOverview";
import HowWeHelp from "@/components/home/HowWeHelp";
import BlogPreview from "@/components/home/BlogPreview";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>CipherTrace - Securing Your Crypto Future | Blockchain Intelligence & AML Compliance</title>
        <meta name="description" content="World-class blockchain intelligence to combat fraud and protect your crypto assets. CipherTrace provides AML compliance, blockchain forensics, and threat intelligence solutions." />
        <meta name="keywords" content="blockchain analytics, cryptocurrency intelligence, AML compliance, crypto forensics, blockchain security, Mastercard" />
        <meta property="og:title" content="CipherTrace - Securing Your Crypto Future" />
        <meta property="og:description" content="World-class blockchain intelligence to combat fraud and protect your crypto assets." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CipherTrace" />
        <link rel="canonical" href="https://ciphertrace.com" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        
        <main>
          <HeroSection />
          <TrustSignals />
          <ServicesOverview />
          <HowWeHelp />
          <BlogPreview />
        </main>

        <Footer />
      </div>
    </>
  );
}
