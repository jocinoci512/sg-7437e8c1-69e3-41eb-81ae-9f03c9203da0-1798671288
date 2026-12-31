import { readSafetyMeta, type SafetyMeta } from "@/lib/safetyMetadata";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Users, Briefcase, Award, Building } from "lucide-react";

export async function getStaticProps() {
  return { props: { safetyMeta: await readSafetyMeta("about") }, revalidate: 300 };
}

export default function AboutPage({ safetyMeta }: { safetyMeta: SafetyMeta }) {
  return (
    <>
      <Head>
        <title>{safetyMeta.title}</title>
        <meta name="description" content={safetyMeta.description} />
        <meta property="og:title" content={safetyMeta.title} />
        <meta property="og:description" content={safetyMeta.description} />
        <meta property="og:url" content="https://cipherstracers.com/about" />
        <meta property="og:site_name" content="Cipher Trace" />
        <link rel="canonical" href="https://cipherstracers.com/about" />
        <meta property="og:image" content="https://cipherstracers.com/safety-card.webp" />
        <meta property="og:image:alt" content="Pause payments, verify independently, save records and report fraud" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">About Us</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                What a transaction record can show
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Cipher Trace is dedicated to making the crypto economy safer and more secure for everyone.
              </p>
            </div>
          </section>

          {/* Mission Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <Users className="h-12 w-12 text-blue-600 mb-4" />
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
                  <p className="text-xl text-slate-700 mb-6">
                    Protecting the blockchain economy by combating illicit finance while preserving privacy.
                  </p>
                  <p className="text-slate-600">
                    A public ledger can show transfers between addresses. It cannot, by itself, prove who controlled a wallet or why a payment was made. Private investigators cannot issue seizure orders or guarantee the return of money.
                  </p>
                </div>
                <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
                  {/* You can ask the user to upload an image for this section */}
                  <Image src="/safety-path.svg" alt="Pause payment, verify independently, preserve the original records and report." fill className="object-contain" />
                   <div className="absolute inset-0 bg-blue-600 opacity-30"></div>
                </div>
              </div>
            </div>
          </section>

          {/* History Section */}
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <Briefcase className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">After a suspicious payment</h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  Act promptly, even if you only have part of the evidence.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Award className="h-6 w-6 text-blue-600 mr-2" />
                      Contact the provider
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">Use the number on your card or the official app. Ask whether a transfer can be stopped or disputed.</p>
                  </CardContent>
                </Card>
                <Card className="bg-blue-600 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="h-6 w-6 mr-2" />
                      Keep the originals
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Save messages, receipts, addresses and transaction IDs. Keep unedited copies and redact sensitive details before sharing.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="h-6 w-6 text-blue-600 mr-2" />
                      Check the recipient
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">Find official reporting channels independently. Do not send a recovery phrase, password or sign-in code.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
          
          <section className="py-16 bg-white text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Where to get help</h2>
            <Button size="lg" asChild><Link href="/resources#official-reporting">Find official reporting channels</Link></Button>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
