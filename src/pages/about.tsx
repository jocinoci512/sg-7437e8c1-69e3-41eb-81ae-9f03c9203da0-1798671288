import Head from "next/head";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Users, Briefcase, Award, Building } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Cipherstracers | Our Mission & History in Blockchain Security</title>
        <meta name="description" content="Learn about Cipherstracers's mission to protect the blockchain economy and our commitment to combating illicit finance while preserving privacy." />
        <meta name="keywords" content="Cipherstracers mission, blockchain security history, crypto compliance team" />
        <meta property="og:title" content="About Cipherstracers | Our Mission & History" />
        <meta property="og:description" content="Protecting the blockchain economy by combating illicit finance while preserving privacy." />
        <meta property="og:url" content="https://cipherstracers.com/about" />
        <meta property="og:site_name" content="Cipherstracers" />
        <link rel="canonical" href="https://cipherstracers.com/about" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">About Us</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Pioneering Trust in the Digital Asset Ecosystem
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Cipherstracers is dedicated to making the crypto economy safer and more secure for everyone.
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
                    Cipherstracers is independent and is not affiliated with Mastercard or its CipherTrace business. Our stated mission is to help people understand fraud risks and preserve evidence. Blockchain analysis cannot guarantee recovery or replace official fraud reporting.
                  </p>
                </div>
                <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
                  {/* You can ask the user to upload an image for this section */}
                  <Image src="https://images.unsplash.com/photo-1639754390422-a97d07219757?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Cipherstracers Mission Abstract" layout="fill" objectFit="cover" />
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
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Focus</h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  Practical steps for understanding and responding to suspected fraud.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Award className="h-6 w-6 text-blue-600 mr-2" />
                      Evidence preservation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">Keep transaction records, messages and screenshots for your financial institution and relevant authorities.</p>
                  </CardContent>
                </Card>
                <Card className="bg-blue-600 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="h-6 w-6 mr-2" />
                      Scam prevention
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Learn to identify impersonation, fake investment platforms and follow-up recovery scams.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="h-6 w-6 text-blue-600 mr-2" />
                      Official reporting
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">Contact your bank or exchange directly through its official website. Private investigators do not have law enforcement powers.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
          


        </main>

        <Footer />
      </div>
    </>
  );
}
