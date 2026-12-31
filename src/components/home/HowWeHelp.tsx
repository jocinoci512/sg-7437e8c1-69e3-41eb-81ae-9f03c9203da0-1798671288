import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Share the details",
    description: "Send the wallet addresses, transaction hashes, dates, and messages connected to the incident."
  },
  {
    number: "02",
    title: "Review the records",
    description: "The transactions are checked against the public ledger to confirm what moved, when, and from where."
  },
  {
    number: "03",
    title: "Map the fund path",
    description: "Funds are followed hop by hop to identify consolidation wallets and exchange deposit addresses."
  },
  {
    number: "04",
    title: "Prepare a report",
    description: "Findings are organised into a written summary you can share with exchanges and authorities such as IC3 (US) or Report Fraud (England, Wales and Northern Ireland)."
  }
];

export default function HowWeHelp() {
  return (
    <section className="border-y border-border bg-card py-20 md:py-24" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 id="process-title" className="mt-4 text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
              How a case is reviewed
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Public blockchains record every transfer. The work is reading those records carefully and turning them into evidence that exchanges and investigators can act on.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="group relative bg-card p-6 transition-colors hover:bg-muted md:p-8">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="font-mono text-sm tabular-nums text-muted-foreground">{step.number}</span>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 border-l-2 border-signal bg-muted px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
            <span>
              No one can guarantee the return of stolen crypto. Be cautious of anyone who promises full recovery or asks for an upfront fee to release funds.
            </span>
          </p>
          <Link
            href="/how-we-help-individuals"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            How we help individuals
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}