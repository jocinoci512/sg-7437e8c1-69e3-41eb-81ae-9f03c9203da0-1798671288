import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GlossaryIndex } from "@/components/glossary/GlossaryIndex";
import { GLOSSARY_CATEGORIES, glossaryTerms } from "@/data/glossary";
import { supabase } from "@/integrations/supabase/client";

interface GlossaryPageProps {
  publishedGuides: string[];
}

const pageUrl = "https://cipherstracers.com/glossary";
const pageTitle = "Crypto Fraud & Blockchain Glossary | Cipher Trace";
const pageDescription =
  "Plain-English definitions of blockchain forensics, crypto security, AML compliance and scam terms, from address poisoning and wallet drainers to KYT and the Travel Rule.";

export default function GlossaryPage({ publishedGuides }: GlossaryPageProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": pageUrl,
    name: "Crypto Fraud & Blockchain Glossary",
    description: pageDescription,
    url: pageUrl,
    hasDefinedTerm: glossaryTerms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${pageUrl}#${t.slug}`,
      name: t.term,
      description: t.definition,
      termCode: t.code,
      inDefinedTermSet: pageUrl,
    })),
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <meta property="og:image" content="https://cipherstracers.com/safety-card.webp" />
        <meta property="og:image:alt" content="Pause payments, verify independently, save records and report fraud" />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="glossary-title">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
              <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
                <span className="h-px w-8 bg-primary" />
                Reference index
              </p>
              <h1 id="glossary-title" className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
                Crypto fraud &amp; blockchain glossary
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                The terms investigators, compliance teams and scam victims run into, explained in plain English. Use it to understand a report, a warning from your exchange, or what a scammer was really doing.
              </p>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10">
                <div className="bg-ink px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Entries</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums">{glossaryTerms.length}</dd>
                </div>
                <div className="bg-ink px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Categories</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums">{GLOSSARY_CATEGORIES.length}</dd>
                </div>
              </dl>
            </div>
          </section>

          <GlossaryIndex publishedGuides={publishedGuides} />

          <section className="border-t border-border bg-card" aria-labelledby="glossary-help">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 id="glossary-help" className="text-2xl font-semibold tracking-tight text-foreground">
                  Seeing these terms because something went wrong?
                </h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Start by saving your transaction hashes, wallet addresses and messages. Then report what happened.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/report-scam"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Start a report
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Read the guides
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

export const getStaticProps: GetStaticProps<GlossaryPageProps> = async () => {
  const { data } = await supabase.from("blog_posts").select("slug").eq("status", "published");
  return {
    props: { publishedGuides: (data ?? []).map((p) => p.slug) },
    revalidate: 3600,
  };
};