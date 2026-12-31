import Head from "next/head";
import Link from "next/link";
import type { GetStaticProps } from "next";
import { ArrowRight, ExternalLink } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HelpToolkit } from "@/components/scam-help/HelpToolkit";
import { checkSection, spotSection, type HelpSection } from "@/data/scamHelp";
import { afterSection, traceSection } from "@/data/scamHelpAfter";
import { SOURCES, type ScamSource } from "@/data/sources";
import { supabase } from "@/integrations/supabase/client";

const pageUrl = "https://cipherstracers.com/scam-help";
const pageTitle = "Scam Help: How to Check, Report and Respond to Online Scams | Cipher Trace";
const pageDescription =
  "Answers to 41 common scam questions: how to know if a website is a scam, check if a link is safe, report crypto fraud to the FBI, dispute a bank transaction, and whether stolen crypto can be traced.";

const sections: HelpSection[] = [checkSection, spotSection, afterSection, traceSection];

const fallbackNews: ScamSource[] = [SOURCES.propublica, SOURCES.cnn, SOURCES.npr];
const fallbackOfficial: ScamSource[] = [
  SOURCES.ic3Report2024,
  SOURCES.ftcData2024,
  SOURCES.ftcCrypto,
  SOURCES.ftcRomance,
  SOURCES.identityTheftGov,
  SOURCES.cfpb,
  SOURCES.cisa,
  SOURCES.ncsc,
  SOURCES.irs,
  SOURCES.ssa,
  SOURCES.interpol,
];

interface ScamHelpProps {
  newsSources: ScamSource[];
  officialSources: ScamSource[];
}

export const getStaticProps: GetStaticProps<ScamHelpProps> = async () => {
  const { data } = await supabase
    .from("news_sources")
    .select("outlet, title, url, kind")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  const rows = data ?? [];
  const toSource = (r: { outlet: string; title: string; url: string }): ScamSource => ({ outlet: r.outlet, title: r.title, url: r.url });
  const news = rows.filter((r) => r.kind === "news").map(toSource);
  const official = rows.filter((r) => r.kind === "official").map(toSource);

  return {
    props: {
      newsSources: news.length > 0 ? news : fallbackNews,
      officialSources: official.length > 0 ? official : fallbackOfficial,
    },
    revalidate: 300,
  };
};

export default function ScamHelpPage({ newsSources, officialSources }: ScamHelpProps) {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sections.flatMap((s) =>
      s.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      }))
    ),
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
        <meta property="og:image" content="https://cipherstracers.com/generated/report-crypto-fraud.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://cipherstracers.com/generated/report-crypto-fraud.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="scam-help-title">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
              <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
                <span className="h-px w-8 bg-primary" />
                Scam help
              </p>
              <h1 id="scam-help-title" className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
                Check it, report it, and know what happens next
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
                Learn how to check a suspicious website or message, protect affected accounts, preserve evidence and report fraud. Blockchain transactions can sometimes be traced, but tracing cannot reverse a transfer or guarantee recovery.
              </p>
              <nav aria-label="Sections" className="mt-10 flex flex-wrap gap-2">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-200 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </section>

          <HelpToolkit />

          <div className="mx-auto max-w-5xl px-4 py-14 md:px-6 md:py-20 lg:px-8">
            {sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24 border-b border-border py-12 first:pt-0 last:border-b-0">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{section.eyebrow}</p>
                <h2 id={`${section.id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{section.intro}</p>
                <div className="mt-10 divide-y divide-border border-y border-border">
                  {section.items.map((item, i) => (
                    <article key={item.id} id={item.id} className="grid scroll-mt-24 gap-3 py-7 md:grid-cols-[3rem_1fr]">
                      <span className="font-mono text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
                        <p className="mt-2 leading-relaxed text-foreground/85">{item.answer}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section aria-labelledby="sources-title" className="border-t border-border bg-card">
            <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">References</p>
              <h2 id="sources-title" className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Sources and news coverage</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                These answers draw on official fraud detection and fraud prevention guidance, and on independent news reporting. Victim protection resources and online consumer protection advice from these agencies are free to use. For social media safety, employment scam detection and recovery company warning signs, the FTC and national cyber agencies publish regularly updated advice.
              </p>
              <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_2fr]">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">News coverage</h3>
                  <ul className="mt-4 space-y-3">
                    {newsSources.map((s) => (
                      <li key={s.url}>
                        <SourceAnchor outlet={s.outlet} title={s.title} url={s.url} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Official guidance</h3>
                  <ul className="mt-4 grid gap-3 md:grid-cols-2">
                    {officialSources.map((s) => (
                      <li key={s.url}>
                        <SourceAnchor outlet={s.outlet} title={s.title} url={s.url} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="help-cta-title" className="bg-ink text-ink-foreground">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 md:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
              <div className="max-w-2xl">
                <h2 id="help-cta-title" className="text-3xl font-semibold tracking-tight">Lost money already?</h2>
                <p className="mt-3 leading-relaxed text-slate-300">
                  Cipher Trace can help organise evidence and map transactions for reports to exchanges and authorities. Tracing does not guarantee recovery, and private investigators cannot independently seize funds.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/report-scam"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Start a report
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/scam-types"
                  className="inline-flex items-center justify-center border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Browse scam types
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

function SourceAnchor({ outlet, title, url }: { outlet: string; title: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-start gap-1.5 text-sm text-foreground underline-offset-4 hover:text-primary hover:underline"
    >
      <span className="font-mono text-xs uppercase tracking-wider text-primary">{outlet}</span>
      <span>{title}</span>
      <ExternalLink aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground group-hover:text-primary" />
    </a>
  );
}