import Head from "next/head";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function CaseStudiesPage() {
  return (
    <>
      <Head>
        <title>Understanding Fraud Investigation Limits</title>
        <meta name="description" content="Educational information about fraud evidence and the limitations of blockchain tracing." />
        <meta name="robots" content="noindex,follow" />
      </Head>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-16">
          <h1 className="text-4xl font-bold mb-6">Understanding fraud investigation limits</h1>
          <p className="mb-6">Previously displayed scenarios were fictional and did not represent actual client recoveries. They have been withdrawn to avoid creating unrealistic expectations.</p>
          <h2 className="text-2xl font-semibold mb-4">Tracing is not recovery</h2>
          <p className="mb-6">A public blockchain may show transactions, but it does not necessarily identify the person controlling a wallet. Recovery depends on the circumstances, applicable law and decisions by authorized institutions. No recovery percentage or timeline can be guaranteed.</p>
          <h2 className="text-2xl font-semibold mb-4">Protect yourself after fraud</h2>
          <p className="mb-6">Contact your bank or exchange through official channels, preserve evidence and report suspected fraud. Never disclose a seed phrase or private key, or pay a fee to unlock purported recovered funds.</p>
          <p><a className="underline" href="https://www.ic3.gov/">FBI Internet Crime Complaint Center</a> · <a className="underline" href="https://reportfraud.ftc.gov/">FTC fraud reporting</a></p>
        </main>
        <Footer />
      </div>
    </>
  );
}
