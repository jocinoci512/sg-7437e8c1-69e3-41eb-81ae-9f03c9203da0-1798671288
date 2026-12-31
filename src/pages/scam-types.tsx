import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScamDossierCard } from "@/components/scam-types/ScamDossierCard";
import { responseSteps, scamTypes } from "@/data/scamTypes";
import { supabase } from "@/integrations/supabase/client";

interface ScamTypesPageProps {
  publishedGuides: string[];
}

const pageUrl = "https://cipherstracers.com/scam-types";
const pageTitle = "Scam Types & Warning Signs: Crypto, Bank, Phishing & More | Cipher Trace";
const pageDescription =
  "How 22 common scams work and how to spot them: crypto and investment fraud, pig butchering, phishing, bank and payment fraud, job scams, identity theft, business email compromise, delivery scams and recovery scams.";

const quickChecks = [
  "Is someone promising returns that are guaranteed or unusually steady?",
  "Is there pressure to act now, or to keep it secret?",
  "Do you have to pay a fee to get your own money out?",
];

export default function ScamTypesPage({ publishedGuides }: ScamTypesPageProps) {
  const guideSet = new Set(publishedGuides);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Common scam types",
    description: pageDescription,
    url: pageUrl,
    numberOfItems: scamTypes.length,
    itemListElement: scamTypes.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      description: s.summary,
      url: `${pageUrl}#${s.slug}`,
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
          <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="scam-types-title">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-8">
              <div>
                <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
                  <span className="h-px w-8 bg-primary" />
                  Fraud awareness
                </p>
                <h1 id="scam-types-title" className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
                  {scamTypes.length} scam types, and how to spot each one
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                  Most online fraud follows a small number of scripts. Learn how each one works, and the moment it usually gives itself away.
                </p>
              </div>
              <div className="border border-white/10 bg-white/[0.04] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-red-300">Three questions that catch most scams</p>
                <ol className="mt-4 space-y-3">
                  {quickChecks.map((q, i) => (
                    <li key={q} className="flex gap-3 text-sm leading-relaxed text-slate-200">
                      <span className="font-mono text-slate-400 tabular-nums">0{i + 1}</span>
                      {q}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[15rem_1fr] lg:px-8">
            <nav aria-label="Scam types" className="lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Case index</p>
              <ol className="mt-4 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {scamTypes.map((s) => (
                  <li key={s.slug}>
                    <a
                      href={`#${s.slug}`}
                      className="flex gap-3 rounded-sm px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-accent hover:text-primary"
                    >
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">{s.code.replace("SC-", "")}</span>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-8">
              {scamTypes.map((s) => (
                <ScamDossierCard key={s.slug} scam={s} hasGuide={!!s.guide && guideSet.has(s.guide)} />
              ))}
            </div>
          </div>

          <section className="border-y border-border bg-card" aria-labelledby="response-title">
            <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">If it already happened</p>
              <h2 id="response-title" className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Five things to do in the first hours
              </h2>
              <ol className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-5">
                {responseSteps.map((step) => (
                  <li key={step.number} className="bg-card p-6">
                    <span className="font-mono text-sm text-muted-foreground tabular-nums">{step.number}</span>
                    <h3 className="mt-4 font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/report-scam"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Start a report
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/glossary"
                  className="inline-flex items-center justify-center border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Look up a term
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

export const getStaticProps: GetStaticProps<ScamTypesPageProps> = async () => {
  const { data } = await supabase.from("blog_posts").select("slug").eq("status", "published");
  return {
    props: { publishedGuides: (data ?? []).map((p) => p.slug) },
    revalidate: 3600,
  };
};