import Head from "next/head";
import Link from "next/link";
import { ArrowRight, FileText, LockKeyhole, Search, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const steps = [
  {
    title: "Secure your accounts",
    description: "Stop sending payments. Change affected passwords, enable multi-factor authentication and contact your bank, wallet provider or exchange through its official support channel.",
    icon: LockKeyhole,
  },
  {
    title: "Preserve your evidence",
    description: "Keep transaction hashes, wallet addresses, dates, receipts, messages and screenshots. Do not share your seed phrase, private key or one-time codes.",
    icon: FileText,
  },
  {
    title: "Report the incident",
    description: "File a report with the appropriate law-enforcement or consumer-protection authority in your country. Contact the receiving platform promptly if you can identify it.",
    icon: ShieldAlert,
  },
  {
    title: "Understand the transaction trail",
    description: "On-chain analysis may document transfers between addresses and help prepare an evidence package. It cannot reverse a transaction or compel an exchange to freeze funds.",
    icon: Search,
  },
];

export default function HowWeHelpIndividualsPage() {
  return (
    <>
      <Head>
        <title>What to Do After a Crypto Scam | Cipher Trace</title>
        <meta name="description" content="Practical steps after a crypto scam: secure accounts, preserve transaction evidence, contact platforms and report to authorities. Learn what blockchain tracing can and cannot do." />
        <link rel="canonical" href="https://cipherstracers.com/how-we-help-individuals" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="What to Do After a Crypto Scam | Cipher Trace" />
        <meta property="og:description" content="Secure accounts, preserve evidence and report fraud. Blockchain tracing does not guarantee recovery." />
        <meta property="og:url" content="https://cipherstracers.com/how-we-help-individuals" />
        <meta property="og:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
      </Head>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <section className="bg-ink text-ink-foreground">
            <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-200">For individuals / immediate guidance</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">What to do after a crypto scam</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Act quickly to protect your accounts, keep a reliable record of what happened and report the incident. No private investigator can independently seize funds or guarantee their return.
              </p>
              <Link href="/report-scam" className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Organise a case report <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20" aria-labelledby="next-steps">
            <h2 id="next-steps" className="text-3xl font-semibold">Four practical next steps</h2>
            <div className="mt-9 grid gap-px border border-border bg-border md:grid-cols-2">
              {steps.map((step, index) => (
                <div key={step.title} className="bg-card p-6 md:p-8">
                  <div className="flex items-center gap-3 text-primary">
                    <span className="font-mono text-sm">0{index + 1}</span>
                    <step.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="border-y border-border bg-muted">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
              <div>
                <h2 className="text-2xl font-semibold">What tracing can tell you</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">Public blockchain records may show transfers between addresses. An evidence package can support a report to an exchange or authorities, but identifying a wallet does not identify its owner, and tracing cannot undo a transaction.</p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold">Watch for follow-up scams</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">People claiming they can recover funds for a guaranteed result, an upfront payment or access to your wallet may be attempting another scam. Verify any contact through official channels.</p>
                <Link href="/scam-help" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">Read the scam help guide <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              </div>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <h2 className="text-2xl font-semibold">Where to report</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Reporting options depend on your location. For US incidents, use the <a className="font-medium text-primary underline" href="https://www.ic3.gov/" target="_blank" rel="noopener noreferrer">FBI Internet Crime Complaint Center</a> and <a className="font-medium text-primary underline" href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener noreferrer">FTC ReportFraud</a>. Elsewhere, contact your local police or national cybercrime reporting service.</p>
            <Link href="/scam-types" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">Explore scam warning signs <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}