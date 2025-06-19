import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { LifeBuoy, ShieldAlert, UserCheck, BookOpen, FileText, ExternalLink } from "lucide-react";

export default function HowWeHelpIndividualsPage() {
  const benefits = [
    {
      icon: LifeBuoy,
      title: "Assisting Scam Recovery",
      description: "Our advanced blockchain forensics can help trace stolen crypto assets, providing crucial information for law enforcement and potential recovery efforts.",
      details: "We work with individuals and legal professionals to analyze transaction trails and identify illicit actors."
    },
    {
      icon: ShieldAlert,
      title: "Ensuring Transaction Safety",
      description: "By promoting compliance on exchanges and financial platforms, we help create a safer environment for your crypto transactions, reducing the risk of interacting with illicit funds.",
      details: "Our tools help exchanges identify and flag high-risk addresses, protecting users from unknowingly participating in illicit activities."
    },
    {
      icon: UserCheck,
      title: "Protecting Your Privacy",
      description: "While combating illicit finance, we advocate for and build tools that respect user privacy within the bounds of regulatory compliance.",
      details: "Our solutions are designed to balance transparency for security with the privacy rights of legitimate crypto users."
    },
    {
      icon: BookOpen,
      title: "Educating Users",
      description: "We provide resources and insights to help you understand the crypto landscape, recognize potential scams, and protect your digital assets effectively.",
      details: "Stay informed through our blog, guides, and reports on the latest trends in crypto security and fraud prevention."
    }
  ];

  const scamSteps = [
    { id: 1, text: "Secure your accounts: Change passwords for exchanges, wallets, and email.", icon: ShieldAlert },
    { id: 2, text: "Document everything: Gather transaction IDs, wallet addresses, and communications.", icon: FileText },
    { id: 3, text: "Report to authorities: File a report with IC3.gov (US) or ActionFraud.police.uk (UK).", icon: ExternalLink },
    { id: 4, text: "Contact exchanges/wallets: Inform relevant platforms about the scam.", icon: LifeBuoy },
    { id: 5, text: "Seek professional help: Consider consulting with crypto recovery specialists or legal counsel.", icon: UserCheck }
  ];

  return (
    <>
      <Head>
        <title>How CipherTrace Helps Individuals | Crypto Scam Recovery & Safety</title>
        <meta name="description" content="Learn how CipherTrace assists individuals with crypto scam recovery, ensures transaction safety, protects privacy, and educates users on blockchain security." />
        <meta name="keywords" content="crypto scam help, recover stolen crypto, blockchain safety, individual crypto protection, CipherTrace for individuals" />
        <meta property="og:title" content="CipherTrace | Empowering Individuals in the Crypto World" />
        <meta property="og:description" content="Assisting with scam recovery, ensuring transaction safety, protecting privacy, and educating users." />
        <link rel="canonical" href="https://ciphertrace.com/how-we-help-individuals" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">For Individuals</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Navigating the Crypto World, Safely
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                CipherTrace is committed to empowering individuals with the tools and knowledge to protect their digital assets and navigate the complexities of cryptocurrency.
              </p>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <UserCheck className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Support You</h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  Our expertise in blockchain analytics extends to helping individuals safeguard their crypto journey.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="flex flex-row items-start gap-4">
                      <benefit.icon className="h-10 w-10 text-blue-600 mt-1" />
                      <div>
                        <CardTitle className="text-2xl mb-1">{benefit.title}</CardTitle>
                        <p className="text-slate-600">{benefit.description}</p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-500">{benefit.details}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Infographic: Steps After a Crypto Scam */}
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <ShieldAlert className="h-12 w-12 text-red-600 mb-4 mx-auto" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Steps After a Crypto Scam</h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  If you believe you&apos;ve been a victim of a cryptocurrency scam, taking swift and appropriate action is crucial. Here’s a general guide:
                </p>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="space-y-6">
                  {scamSteps.map((step) => (
                    <Card key={step.id} className="bg-white shadow-md">
                      <CardContent className="p-6 flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <step.icon className={`h-8 w-8 ${step.id === 3 ? "text-red-500" : "text-blue-500"}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-800 mb-1">Step {step.id}: {step.text.split(":")[0]}</h3>
                          <p className="text-slate-600">{step.text.includes(":") ? step.text.split(":")[1].trim() : ""}</p>
                          {step.id === 3 && (
                            <div className="mt-2 space-x-2">
                              <Button variant="outline" size="sm" asChild>
                                <Link href="https://www.ic3.gov" target="_blank" rel="noopener noreferrer">
                                  Report to IC3.gov <ExternalLink className="ml-1 h-3 w-3" />
                                </Link>
                              </Button>
                              <Button variant="outline" size="sm" asChild>
                                <Link href="https://www.actionfraud.police.uk" target="_blank" rel="noopener noreferrer">
                                  ActionFraud (UK) <ExternalLink className="ml-1 h-3 w-3" />
                                </Link>
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <p className="text-center text-sm text-slate-500 mt-8">
                  Disclaimer: This information is for guidance only and not legal advice. Consult with legal professionals for specific situations.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-blue-600 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-6">Suspect a Scam or Need Assistance?</h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
                If you&apos;ve been affected by a crypto scam, reporting it is a critical step. While CipherTrace does not directly recover funds for individuals, our tools support investigations.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-slate-100" asChild>
                <Link href="/contact?subject=ScamReportInquiry">Report a Scam Now</Link>
              </Button>
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
