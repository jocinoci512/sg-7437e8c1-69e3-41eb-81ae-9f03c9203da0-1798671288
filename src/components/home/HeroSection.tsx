import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { TraceVisual } from "@/components/home/TraceVisual";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="hero-title">
      <div aria-hidden="true" className="ledger-grid absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
        <div>
          <p className="trace-reveal flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            Blockchain Intelligence &bull; A Mastercard Company
          </p>

          <h1
            id="hero-title"
            className="trace-reveal mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Lost crypto to a scam? Start with the trail it left.
          </h1>

          <p
            className="trace-reveal mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            style={{ animationDelay: "160ms" }}
          >
            Every blockchain transaction is permanently recorded. Cipher Trace helps you organise your evidence, map where funds moved, and prepare a clear report for exchanges and law enforcement.
          </p>

          <div className="trace-reveal mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <Link
              href="/report-scam"
              className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Start a report
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Read security guides
            </Link>
          </div>

          <p
            className="trace-reveal mt-8 flex items-start gap-2 text-sm text-slate-400"
            style={{ animationDelay: "320ms" }}
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
            We will never ask for your seed phrase or private keys.
          </p>
        </div>

        <TraceVisual />
      </div>
    </section>
  );
}