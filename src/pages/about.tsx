import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileSearch, ShieldCheck, Landmark } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";

const principles = [
  {
    icon: FileSearch,
    title: "Separate records from assumptions",
    description: "A public transaction record may show addresses, amounts and transfers. It does not establish who controls an address on its own.",
  },
  {
    icon: ShieldCheck,
    title: "Protect sensitive information",
    description: "Keep passwords, private keys, wallet recovery phrases and one-time codes out of messages and reports.",
  },
  {
    icon: Landmark,
    title: "Know who can act",
    description: "Payment providers and authorities have their own review processes. A transaction trace does not grant the power to freeze funds or guarantee a refund.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Cipher Trace | Transaction Records and Reporting"
        description="Learn what blockchain records can show, what remains uncertain and how to preserve evidence when reporting suspected fraud."
        url="https://cipherstracers.com/about"
      />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-50" />
            <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-200">About Cipher Trace</p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">Start with what the evidence shows.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                We help people organise transaction records and understand the limits of blockchain tracing when preparing a report about suspected fraud.
              </p>
            </div>
          </section>
          <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24 lg:px-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">What a record can show</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Follow the transaction, not an assumption.</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                A blockchain record can show transfers between addresses. It cannot establish identity by itself. Preserve the transaction hash, network, date and the original messages that explain why a payment was made.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Private investigators cannot issue seizure orders. Contact your payment provider through an independently verified channel and report suspected crime to the appropriate authority.
              </p>
              <Link href="/scam-help" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                Find reporting guidance <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative aspect-[8/5] overflow-hidden border border-border bg-muted">
              <Image src="/generated/blockchain-investigation.png" alt="Illustration of a blockchain transaction investigation" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </section>
          <section className="border-y border-border bg-muted py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Our approach</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Three principles for a useful report</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {principles.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="border border-border bg-card p-6">
                    <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
                    <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Mastercard Acquisition (2021)</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground">A Mastercard Company</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              Joining Mastercard marked a new era for Cipher Trace, combining our specialized crypto intelligence with Mastercard&apos;s global network to support fraud education, scam reporting and transaction analysis at scale.
            </p>
          </section>
          <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground">Need to take the next step?</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Start with account safety and official reporting channels. No transaction trace can guarantee recovery of funds.</p>
            <Link href="/resources" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Browse safety resources <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}