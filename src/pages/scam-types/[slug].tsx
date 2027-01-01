import Image from "next/image";
import { checksBySlug, type SafetyChecks } from "@/data/consumerChecks";
import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { AlertTriangle, ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { StarRating } from "@/components/feedback/StarRating";
import { scamTypes, type ScamType } from "@/data/scamTypes";

interface ScamTypePageProps {
  scam: ScamType;
  checks: SafetyChecks | null;
  related: Pick<ScamType, "code" | "slug" | "name" | "summary">[];
}

const SITE = "https://cipherstracers.com";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: scamTypes.map((s) => ({ params: { slug: s.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ScamTypePageProps> = async ({ params }) => {
  const index = scamTypes.findIndex((s) => s.slug === params?.slug);
  if (index === -1) return { notFound: true };
  const related = [1, 2, 3].map((offset) => scamTypes[(index + offset) % scamTypes.length]).map((s) => ({
    code: s.code,
    slug: s.slug,
    name: s.name,
    summary: s.summary,
  }));
  return { props: { checks: checksBySlug[scamTypes[index].slug] ?? null, scam: JSON.parse(JSON.stringify(scamTypes[index])) as ScamType, related } };
};

const guideHref = (guide: string) => (guide.startsWith("/") ? guide : "/blog/" + guide);

export default function ScamTypePage({ scam, related, checks }: ScamTypePageProps) {
  const url = SITE + "/scam-types/" + scam.slug;
  const title = checks ? `${checks.title} | Cipher Trace` : scam.name + ": How It Works & Warning Signs | Cipher Trace";
  const description = checks?.description ?? scam.summary;
  const shareImage = SITE + (checks?.blocks[0]?.image ?? "/generated/report-crypto-fraud.png");

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Scam types", item: SITE + "/scam-types" },
        { "@type": "ListItem", position: 3, name: scam.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: scam.name,
      image: shareImage,
      ...(checks ? { dateModified: "2027-01-01", articleSection: checks.blocks.map((block) => block.heading) } : {}),
      description,
      url,
      about: scam.aliases.slice(0, 10),
      publisher: { "@type": "Organization", name: "Cipher Trace", url: SITE },
      mainEntityOfPage: url,
    },
  ];

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="og:image" content={shareImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={shareImage} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="relative overflow-hidden bg-ink text-ink-foreground">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-40" />
            <div className="relative mx-auto max-w-5xl px-4 py-14 md:px-6 md:py-20">
              <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                  <li><Link href="/scam-types" className="hover:text-white">Scam types</Link></li>
                  <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                  <li className="text-blue-200" aria-current="page">{scam.code}</li>
                </ol>
              </nav>
              <p className="mt-8 font-mono text-sm tracking-[0.3em] text-signal">{scam.code}</p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">{scam.name}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{scam.summary}</p>
              {scam.aliases.length > 0 && (
                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400">Also known as</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {scam.aliases.map((alias) => (
                      <li key={alias} className="border border-white/15 px-2.5 py-1 text-xs text-slate-200">{alias}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          <div className="mx-auto grid max-w-5xl gap-12 px-4 py-14 md:px-6 md:py-20">
            <section aria-labelledby="how-title" className="grid gap-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
              <h2 id="how-title" className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:pt-1">How it works</h2>
              <p className="text-lg leading-relaxed text-foreground">{scam.howItWorks}</p>
            </section>

            <section aria-labelledby="signs-title" className="grid gap-4 border-t border-border pt-12 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
              <h2 id="signs-title" className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:pt-1">Warning signs</h2>
              <ul className="grid gap-3">
                {scam.warningSigns.map((sign) => (
                  <li key={sign} className="flex gap-3 border-l-2 border-signal bg-card px-4 py-3">
                    <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                    <span className="leading-relaxed">{sign}</span>
                  </li>
                ))}
              </ul>
            </section>

            {checks?.blocks.map((block) => (
              <section key={block.image} className="grid gap-4 border-t border-border pt-12 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
                <div>
                  <h2 className="text-xl font-semibold leading-snug text-foreground">{block.heading}</h2>
                </div>
                <div className="min-w-0 space-y-5">
                  <Image src={block.image} alt={block.alt} width={1080} height={550} unoptimized loading="lazy" className="h-auto w-full max-w-2xl" />
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-relaxed text-foreground">{paragraph}</p>
                  ))}
                  <h3 className="font-semibold">Sources and related reading</h3>
                  <ul className="space-y-2">
                    {block.links.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} className="font-medium text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}

            <section aria-labelledby="next-title" className="grid gap-4 border-t border-border pt-12 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
              <h2 id="next-title" className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:pt-1">If it happened to you</h2>
              <div>
                <p className="leading-relaxed text-muted-foreground">
                  Stop further payments, keep every message and transaction record, and report it to your bank or exchange and the police. Be wary of anyone who contacts you offering to recover the money for a fee.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/report-scam" className="group inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                    Start a report
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {scam.guide && (
                    <Link href={guideHref(scam.guide)} className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
                      Read the full guide
                    </Link>
                  )}
                  <Link href="/scam-help" className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
                    Scam help & checks
                  </Link>
                </div>
              </div>
            </section>

            {scam.sources && scam.sources.length > 0 && (
              <section aria-labelledby="sources-title" className="grid gap-4 border-t border-border pt-12 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
                <h2 id="sources-title" className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:pt-1">Sources & coverage</h2>
                <ul className="grid gap-2">
                  {scam.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2 hover:text-primary">
                        <span className="font-mono text-xs uppercase tracking-wider text-primary">{source.outlet}</span>
                        <span className="underline-offset-4 group-hover:underline">{source.title}</span>
                        <ExternalLink aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 text-muted-foreground" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <StarRating contentType="scam_type" slug={scam.slug} prompt={"Did this help you understand " + scam.name.toLowerCase() + "?"} />

            <section aria-labelledby="related-title" className="border-t border-border pt-12">
              <h2 id="related-title" className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Related scam types</h2>
              <ul className="mt-6 grid gap-px border border-border bg-border md:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug} className="bg-card">
                    <Link href={"/scam-types/" + item.slug} className="group flex h-full flex-col p-5 transition-colors hover:bg-accent">
                      <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">{item.code}</span>
                      <span className="mt-2 font-semibold group-hover:text-primary">{item.name}</span>
                      <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}