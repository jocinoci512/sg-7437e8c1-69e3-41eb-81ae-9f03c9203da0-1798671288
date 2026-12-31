import Head from "next/head";
import Link from "next/link";
import { ArrowRight, FileSearch, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const scenarios = [
  {
    title: "A fake investment platform",
    question: "What if deposits were sent to an address shown in an investment dashboard?",
    evidence: "Save the platform URL, deposit address, transaction hashes, screenshots, communications and dates.",
    limits: "A public-chain explorer may show subsequent transfers, but it cannot establish who controls every address or compel a platform to return funds.",
    action: "Contact the receiving exchange through its official support channel if identifiable, and file a report with the appropriate authorities.",
    href: "/scam-types/fake-investment-platforms",
    link: "Recognise fake investment platforms",
  },
  {
    title: "An impersonated support account",
    question: "What if a supposed support agent asks for your recovery phrase?",
    evidence: "Keep the account handle, messages, links and screenshots without sharing your recovery phrase with anyone.",
    limits: "A leaked seed phrase can allow an attacker to move assets. Tracing later transfers does not reverse them.",
    action: "Stop engaging, use the provider's official website to check its security guidance, and move remaining assets to a secure wallet if appropriate.",
    href: "/scam-types/tech-support-fake-customer-service",
    link: "Spot fake customer support",
  },
  {
    title: "A follow-up recovery offer",
    question: "What if someone claims to have located your funds and demands a release fee?",
    evidence: "Preserve the offer, wallet addresses, payment request and any claimed affiliation with an authority.",
    limits: "An address appearing in a trace is not proof that a private company can seize its funds. No private investigator can independently order an exchange to release assets.",
    action: "Do not pay or provide credentials. Verify any claimed agency or exchange through its independently located official contact details.",
    href: "/scam-types/recovery-scams-advance-fee",
    link: "Identify recovery scams",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Head>
        <title>Fraud Investigation Examples: Evidence and Limits | Cipher Trace</title>
        <meta name="description" content="Hypothetical fraud scenarios explaining what evidence to preserve, what blockchain tracing can and cannot show, and where to seek official help." />
        <link rel="canonical" href="https://cipherstracers.com/case-studies" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Fraud Investigation Examples: Evidence and Limits | Cipher Trace" />
        <meta property="og:description" content="Educational scenarios about preserving evidence, tracing limitations and reporting suspected fraud." />
        <meta property="og:url" content="https://cipherstracers.com/case-studies" />
        <meta property="og:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Fraud Investigation Examples: Evidence and Limits | Cipher Trace" />
        <meta name="twitter:description" content="Educational scenarios about preserving evidence, tracing limitations and reporting suspected fraud." />
        <meta name="twitter:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
      </Head>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="bg-ink px-4 py-16 text-ink-foreground md:py-24">
            <div className="mx-auto max-w-5xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-200">Educational scenarios / not client cases</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">What an investigation can—and cannot—show</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                These examples are hypothetical. They do not describe clients, investigations or recovered funds. Use them to understand what records matter and why a transaction trace is not a recovery guarantee.
              </p>
            </div>
          </section>
          <section className="mx-auto max-w-5xl px-4 py-14 md:py-20" aria-label="Hypothetical fraud scenarios">
            <div className="space-y-10">
              {scenarios.map((scenario, index) => (
                <article key={scenario.title} className="border-t border-border pt-8 md:grid md:grid-cols-[11rem_1fr] md:gap-8">
                  <div className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Scenario {String(index + 1).padStart(2, "0")} / hypothetical
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">{scenario.title}</h2>
                    <p className="mt-3 text-foreground">{scenario.question}</p>
                    <dl className="mt-7 grid gap-6 sm:grid-cols-3">
                      <div>
                        <dt className="flex items-center gap-2 font-semibold text-foreground"><FileSearch aria-hidden="true" className="h-4 w-4 text-primary" /> Preserve</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{scenario.evidence}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-2 font-semibold text-foreground"><ShieldAlert aria-hidden="true" className="h-4 w-4 text-signal" /> Know the limit</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{scenario.limits}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-foreground">Next step</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{scenario.action}</dd>
                      </div>
                    </dl>
                    <Link href={scenario.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                      {scenario.link} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="border-t border-border bg-muted px-4 py-12">
            <div className="mx-auto flex max-w-5xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-foreground">If you have lost funds, secure your accounts, preserve the records you have and report the incident to the relevant platform and authorities. Do not pay anyone who guarantees recovery.</p>
              <Link href="/scam-help" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary hover:underline">Read the scam help guide <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}