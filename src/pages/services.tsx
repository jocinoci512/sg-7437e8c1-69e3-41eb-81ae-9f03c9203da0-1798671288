import Link from "next/link";
import { ArrowRight, FileSearch, ShieldCheck, Scale, AlertTriangle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";

const services = [
  {
    icon: FileSearch,
    title: "Transaction record review",
    description: "Organise network, transaction hash, dates and addresses into a clear timeline. A transfer between addresses does not, by itself, identify who controls them.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence organisation",
    description: "Preserve original messages, payment records and account notices alongside transaction details so a report distinguishes observations from assumptions.",
  },
  {
    icon: Scale,
    title: "Business and compliance research",
    description: "Review relevant transaction information and document questions for your own compliance and legal teams. An alert alone does not prove wrongdoing.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Blockchain Tracing Limitations & Evidence Support | Cipher Trace"
        description="Learn what blockchain transactions can show, how to organise evidence and why tracing cannot compel a freeze, seizure or refund."
        url="https://cipherstracers.com/services"
      />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-50" />
            <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-200">Our services</p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">Start with the evidence. Understand its limits.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                We help individuals and businesses organise transaction information and prepare clearer questions for payment providers, compliance teams and authorities.
              </p>
            </div>
          </section>
          <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">What we can help with</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-foreground">A careful review, not a recovery promise</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {services.map(({ icon: Icon, title, description }) => (
                <article key={title} className="border border-border bg-card p-6">
                  <Icon aria-hidden="true" className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="border-y border-border bg-muted py-14">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:px-6 lg:px-8">
              <AlertTriangle aria-hidden="true" className="h-8 w-8 shrink-0 text-signal" />
              <div>
                <h2 className="text-2xl font-semibold text-foreground">Tracing does not confer legal authority.</h2>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">A transaction record cannot compel an exchange to freeze funds, issue a seizure order or guarantee a refund. Contact your payment provider through an independently verified channel and use official reporting routes.</p>
              </div>
            </div>
          </section>
          <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
            <h2 className="text-2xl font-semibold text-foreground">Need to document a suspected scam?</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Keep your original records. Never send passwords, wallet recovery phrases, private keys or one-time codes.</p>
            <Link href="/scam-help" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Find reporting guidance <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}