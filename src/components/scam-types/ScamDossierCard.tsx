import Link from "next/link";
import { AlertTriangle, ArrowRight, ExternalLink } from "lucide-react";
import type { ScamType } from "@/data/scamTypes";

interface ScamDossierCardProps {
  scam: ScamType;
  hasGuide: boolean;
}

export function ScamDossierCard({ scam, hasGuide }: ScamDossierCardProps) {
  return (
    <article id={scam.slug} aria-labelledby={`${scam.slug}-title`} className="scroll-mt-24 border border-border bg-card shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-3 md:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Case type <span className="text-foreground tabular-nums">{scam.code}</span>
        </span>
        <a href={`#${scam.slug}`} className="font-mono text-xs text-muted-foreground transition-colors hover:text-primary">
          #{scam.slug}
        </a>
      </header>

      <div className="px-6 py-8 md:px-8">
        <h2 id={`${scam.slug}-title`} className="text-2xl font-semibold tracking-tight text-card-foreground md:text-3xl">
          {scam.name}
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">{scam.summary}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">How it works</h3>
            <p className="mt-3 leading-relaxed text-foreground">{scam.howItWorks}</p>
          </div>
          <div className="border-l-2 border-signal bg-signal/5 p-5">
            <h3 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-signal">
              <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
              Warning signs
            </h3>
            <ul className="mt-3 space-y-2.5">
              {scam.warningSigns.map((sign) => (
                <li key={sign} className="flex gap-3 text-sm leading-relaxed text-foreground">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {scam.sources && scam.sources.length > 0 && (
          <div className="mt-8 border-t border-dashed border-border pt-5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Sources & coverage</h3>
            <ul className="mt-3 flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-6">
              {scam.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-sm text-foreground underline-offset-4 hover:text-primary hover:underline"
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">{source.outlet}</span>
                    <span>{source.title}</span>
                    <ExternalLink aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <footer className="flex flex-col gap-4 border-t border-border bg-muted/50 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-sm text-muted-foreground">
          <span className="font-mono text-xs uppercase tracking-wider">Also searched as: </span>
          {scam.aliases.join(", ")}
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href={`/scam-types/${scam.slug}`}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Full profile & rating
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {hasGuide && scam.guide && (
            <Link
              href={`/blog/${scam.guide}`}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              Full guide
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}