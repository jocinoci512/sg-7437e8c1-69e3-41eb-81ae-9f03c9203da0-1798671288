import Link from "next/link";
import { ArrowRight, BookOpen, FileText, ShieldCheck } from "lucide-react";

const nextSteps = [
  {
    icon: FileText,
    number: "01",
    title: "Record what happened",
    description: "Keep transaction hashes, wallet addresses, messages, and screenshots together before deleting anything.",
    label: "Report a scam",
    href: "/report-scam"
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Understand the warning signs",
    description: "Read practical guides on common crypto fraud patterns and ways to protect your accounts.",
    label: "Explore security guides",
    href: "/blog"
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Ask about your options",
    description: "Share the details of your situation through our contact page to discuss a sensible next step.",
    label: "Contact us",
    href: "/contact"
  }
];

export default function TrustSignals() {
  return (
    <section className="bg-background py-20" aria-labelledby="trust-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex items-start gap-3 text-sm font-semibold uppercase tracking-widest text-primary">
            <span className="mt-1.5 h-2 w-2 rounded-full bg-signal" />
            A Mastercard Company
          </div>
          <div>
            <h2 id="trust-title" className="max-w-2xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              If you suspect a crypto scam, start with the facts.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Acting quickly matters, but so does avoiding a second scam. Preserve your evidence, learn what to watch for, and use a clear reporting path.
            </p>
          </div>
        </div>

        <div className="grid gap-6 pt-10 md:grid-cols-3">
          {nextSteps.map((step) => (
            <div key={step.number} className="group flex flex-col border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md md:p-8">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-sm tabular-nums text-muted-foreground">{step.number} / 03</span>
                <step.icon aria-hidden="true" className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">{step.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              <Link href={step.href} className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                {step.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 border border-border bg-muted/60 p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Mastercard family</p>
          <h3 className="mt-3 text-xl font-semibold text-foreground">Mastercard Acquired, 2021</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Cipher Trace joined the Mastercard family in 2021, combining specialized blockchain intelligence with Mastercard&apos;s global payments network to support crypto scam reporting and fraud education.
          </p>
        </div>
      </div>
    </section>
  );
}