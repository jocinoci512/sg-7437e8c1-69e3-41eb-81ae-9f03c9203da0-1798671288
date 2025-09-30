import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Mail, MessageSquare, Send, Twitter, ExternalLink, AlertOctagon } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      id: crypto.randomUUID(),
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      subject: String(formData.get("subject") || "Contact form"),
      message: String(formData.get("message") || ""),
      createdAt: new Date().toISOString(),
      source: "contact" as const
    };
    try {
      const raw = window.localStorage.getItem("site_messages");
      const list = raw ? JSON.parse(raw) : [];
      list.push(payload);
      window.localStorage.setItem("site_messages", JSON.stringify(list));
      setSubmitting(false);
      alert("Thanks! Your message has been submitted.");
      (e.currentTarget as HTMLFormElement).reset();
    } catch {
      setSubmitting(false);
      alert("Could not save your message locally. Please try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Contact CipherTracers | Get in Touch for Crypto Security Solutions</title>
        <meta name="description" content="Contact CipherTracers for inquiries about our blockchain analytics, AML compliance, and crypto security services. Report scams and connect with our team." />
        <meta name="keywords" content="contact CipherTracers, crypto security support, blockchain analytics inquiry, report crypto scam, CipherTracers email" />
        <meta property="og:title" content="Contact CipherTracers | Secure Your Crypto Future" />
        <meta property="og:description" content="Reach out to our team for expert solutions in cryptocurrency intelligence and security." />
        <meta property="og:url" content="https://ciphertracers.com/contact" />
        <meta property="og:site_name" content="CipherTracers" />
        <link rel="canonical" href="https://ciphertracers.com/contact" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">Contact Us</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Get in Touch
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                We&apos;re here to help with your cryptocurrency intelligence and security needs. Reach out to our team for support or inquiries.
              </p>
            </div>
          </section>

          {/* Contact Form and Information Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Contact Form */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center">
                      <MessageSquare className="h-7 w-7 mr-2 text-blue-600" />
                      Send Us a Message
                    </CardTitle>
                    <CardDescription>
                      Fill out the form below, and we&apos;ll get back to you as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} aria-label="Contact form" className="space-y-6">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" name="name" type="text" placeholder="John Doe" className="mt-1" required />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" type="email" placeholder="john.doe@example.com" className="mt-1" required />
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" type="text" placeholder="Inquiry about AML solutions" className="mt-1" required />
                      </div>
                      <div>
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" name="message" placeholder="Your message..." rows={5} className="mt-1" required />
                      </div>
                      <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700" disabled={submitting}>
                        Submit Inquiry <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <div className="space-y-8">
                  <Card className="shadow-md">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center">
                        <Mail className="h-6 w-6 mr-2 text-blue-600" />
                        Email Us
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-700">For general inquiries, support, or partnership opportunities:</p>
                      <a href="mailto:contact@ciphertracers.com" className="text-blue-600 hover:text-blue-700 font-medium text-lg break-all">
                        contact@ciphertracers.com
                      </a>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center">
                        <Twitter className="h-6 w-6 mr-2 text-blue-600" />
                        Connect on Social Media
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-700 mb-2">Follow us for the latest updates and insights:</p>
                      <Button variant="outline" asChild>
                        <Link href="https://twitter.com/CipherTracers" target="_blank" rel="noopener noreferrer">
                          @CipherTracers on Twitter <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md border-red-500">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center text-red-600">
                        <AlertOctagon className="h-6 w-6 mr-2" />
                        Report a Scam
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-700 mb-3">
                        If you believe you are a victim of a cryptocurrency scam, please report it to the relevant authorities:
                      </p>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-50" asChild>
                          <Link href="https://www.ic3.gov" target="_blank" rel="noopener noreferrer">
                            Report to IC3.gov (USA) <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-50" asChild>
                          <Link href="https://www.actionfraud.police.uk" target="_blank" rel="noopener noreferrer">
                            Report to ActionFraud (UK) <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                       <p className="text-xs text-slate-500 mt-3">
                        Note: CipherTracers provides intelligence tools but does not directly handle individual scam recovery cases. Reporting to authorities is a crucial first step.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
