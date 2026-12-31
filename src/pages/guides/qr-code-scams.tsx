import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const url = "https://cipherstracers.com/guides/qr-code-scams";
const title = "QR Code Scams: How to Check a Code Before You Scan | Cipher Trace";
const description = "Learn how QR code scams lead to phishing pages and redirected payments, what to check before opening a link, and what to do if you already scanned one.";
const image = "https://cipherstracers.com/generated/qr-code-scam-guide.png";

const sources = [
  { label: "FTC: Scammers hide harmful links in QR codes", href: "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information" },
  { label: "FTC: How to recognize and avoid phishing scams", href: "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams" },
  { label: "CISA: Recognize and report phishing", href: "https://www.cisa.gov/audiences/individuals-and-families/recognize-and-report-phishing" },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://cipherstracers.com" },
    { "@type": "ListItem", position: 2, name: "Resources", item: "https://cipherstracers.com/resources" },
    { "@type": "ListItem", position: 3, name: "QR code scams", item: url },
  ],
};

export default function QrCodeScamsGuide() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <header className="bg-ink text-white">
            <div className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-20">
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-300">
                <Link href="/" className="hover:text-white hover:underline">Home</Link> / <Link href="/resources" className="hover:text-white hover:underline">Resources</Link> / QR code scams
              </nav>
              <p className="mt-10 font-mono text-xs uppercase tracking-widest text-blue-200">Fraud prevention guide</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">QR code scams: check the destination, not just the code</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">A QR code can open a website, start a payment, or prompt a download. The printed square alone does not tell you whether its destination is safe.</p>
            </div>
          </header>
          <article className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
            <div className="relative aspect-[16/9] overflow-hidden border border-border bg-muted">
              <Image src="/generated/qr-code-scam-guide.png" alt="Illustration of a phone previewing a QR code destination before opening it" fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover" priority />
            </div>
            <div className="prose prose-slate mt-12 max-w-3xl prose-headings:text-foreground prose-a:text-primary">
              <h2>How the trick works</h2>
              <p>Someone may cover a legitimate code on a parking meter or public notice with a sticker, send a code in a message pretending to be a delivery company, or put one in an email claiming urgent account action. Scanning can lead to a lookalike login page or a payment destination chosen by the scammer. A QR code is simply a way of delivering a link; it does not verify who owns that link.</p>
              <h2>Before you scan or open a link</h2>
              <ol>
                <li>Check the context. A sticker placed over a printed code, an unexpected message, or pressure to pay quickly is a reason to stop.</li>
                <li>Preview the destination URL with your phone camera. Do not open it if the domain is misspelled, unfamiliar, or unrelated to the organisation you intended to reach.</li>
                <li>Instead, open the organisation&apos;s official app or type its known website address yourself. For a bill or parking payment, verify the recipient and amount before approving it.</li>
                <li>Do not install an app, enter a password, or connect a crypto wallet solely because a scanned code asks you to. A legitimate-looking page can still be a phishing page.</li>
              </ol>
              <h2>If you already scanned it</h2>
              <p>If you only viewed a page and did not enter information, close it. If you entered a password, change it through the official app or website, enable multi-factor authentication, and review recent sessions. If you entered card or bank details or sent money, contact your bank or payment provider promptly through an official channel. Preserve the code or message, the destination URL, receipts, and transaction details; report the incident to the relevant authorities. If you connected a crypto wallet, review permissions through the wallet&apos;s official tools; never share a seed phrase or private key.</p>
              <div className="not-prose mt-10 border-l-2 border-signal bg-muted p-5">
                <ShieldAlert aria-hidden="true" className="mb-2 h-5 w-5 text-signal" />
                <p className="text-sm leading-relaxed">A blockchain transaction may be traceable, but tracing does not reverse a transfer or guarantee recovery. Private investigators cannot independently seize funds.</p>
              </div>
              <h2>Official guidance</h2>
              <ul>
                {sources.map((source) => (
                  <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label} <ExternalLink aria-hidden="true" className="inline h-3 w-3" /></a></li>
                ))}
              </ul>
              <p>For additional next steps, see our <Link href="/scam-help">scam help and reporting resources</Link> and <Link href="/blog">fraud prevention guides</Link>.</p>
            </div>
            <Link href="/resources" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Explore resources <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}