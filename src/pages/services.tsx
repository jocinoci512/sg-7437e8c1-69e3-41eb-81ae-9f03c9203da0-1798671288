import { readSafetyMeta, type SafetyMeta } from "@/lib/safetyMetadata";
import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ShieldCheck, SearchCode, AlertTriangle, Briefcase, CheckSquare } from "lucide-react";

export async function getStaticProps() {
  return { props: { safetyMeta: await readSafetyMeta("services") }, revalidate: 300 };
}

export default function ServicesPage({ safetyMeta }: { safetyMeta: SafetyMeta }) {
  const services = [
    {
      icon: ShieldCheck, title: "Protect your accounts",
      shortDescription: "Use a separate trusted device if someone has remote access.",
      details: [
        { name: "Payment provider", description: "Use the number on your card or the official app to ask whether a transfer can be stopped." },
        { name: "Access codes", description: "Never give a caller a one-time code, private key or recovery phrase." }
      ], ctaText: "Check support impersonation risks", ctaLink: "/scam-types/tech-support-fake-customer-service"
    },
    {
      icon: SearchCode, title: "Understand a transaction",
      shortDescription: "A public transfer is evidence of movement, not proof of identity.",
      details: [
        { name: "What to keep", description: "Save the original receipt, network name, transaction ID and the messages requesting payment." },
        { name: "What stays uncertain", description: "Several customers may use a pooled exchange address. A label alone does not identify a suspect." }
      ], ctaText: "Read about tracing limits", ctaLink: "/blog/why-blockchain-tracing-does-not-guarantee-fund-recovery"
    },
    {
      icon: AlertTriangle, title: "Recognise repeat targeting",
      shortDescription: "Someone who knows your loss amount may still be impersonating an investigator.",
      details: [
        { name: "Release fees", description: "Stop if someone demands another transfer to unlock a refund." },
        { name: "Authority", description: "Private investigators cannot issue seizure orders. Report suspected fraud directly to the relevant authority." }
      ], ctaText: "Identify refund scams", ctaLink: "/scam-types/recovery-scams-advance-fee"
    }
  ];

  return (
    <>
      <Head>
        <title>{safetyMeta.title}</title>
        <meta name="description" content={safetyMeta.description} />
        
        <meta property="og:title" content={safetyMeta.title} />
        <meta property="og:description" content={safetyMeta.description} />
        <meta property="og:url" content="https://cipherstracers.com/services" />
        <meta property="og:site_name" content="Cipher Trace" />
        <link rel="canonical" href="https://cipherstracers.com/services" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">Our Services</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                What tracing can and cannot do
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Tracing cannot freeze a payment or guarantee a refund. Contact your payment provider promptly.
              </p>
            </div>
          </section>

          {/* Services Grid/Accordion Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <Briefcase className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Steps you can take</h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  Choose the step that matches your situation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {services.map((service, index) => (
                  <Card key={index} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="items-center text-center">
                      <service.icon className="h-12 w-12 text-blue-600 mb-3" />
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-sm">{service.shortDescription}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <Accordion type="single" collapsible className="w-full">
                        {service.details.map((detail, idx) => (
                          <AccordionItem value={`item-${idx}`} key={idx}>
                            <AccordionTrigger className="text-base font-semibold hover:text-blue-600">
                              <div className="flex items-center">
                                <CheckSquare aria-hidden="true" className="h-5 w-5 mr-2 text-blue-500" />
                                {detail.name}
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-slate-600 pl-2 border-l-2 border-blue-100">
                              {detail.description}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                    <div className="p-6 pt-0 mt-auto">
                       <Button size="lg" className="w-full mt-4" asChild>
                         <Link href={service.ctaLink}>{service.ctaText}</Link>
                       </Button>
                    </div>
                  </Card>
                ))}
              </div>
              
              <div className="text-center mt-16">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Where can I report fraud?</h3>
                <p className="text-lg text-slate-600 max-w-xl mx-auto mb-8">
                  You can contact the authorities directly without paying a private intermediary.
                </p>
                <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Link href="/resources#official-reporting">Official reporting channels</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
