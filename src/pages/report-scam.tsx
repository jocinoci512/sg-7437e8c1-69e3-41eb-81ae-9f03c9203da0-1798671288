
    import Head from "next/head";
    import Link from "next/link";
    import Header from "@/components/layout/Header";
    import Footer from "@/components/layout/Footer";
    import { Card, CardContent } from "@/components/ui/card";
    import { Badge } from "@/components/ui/badge";
    import { Button } from "@/components/ui/button";
    import { AlertTriangle, FileText, Shield, Phone, Mail } from "lucide-react";
    import { useState } from "react";

    export default function ReportScamPage() {
      const [submitting, setSubmitting] = useState(false);

      const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const payload = {
          id: crypto.randomUUID(),
          name: String(formData.get("name") || ""),
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          subject: "Scam Report",
          message: String(formData.get("details") || ""),
          createdAt: new Date().toISOString(),
          source: "report-scam" as const
        };
        try {
          const raw = window.localStorage.getItem("site_messages");
          const list = raw ? JSON.parse(raw) : [];
          list.push(payload);
          window.localStorage.setItem("site_messages", JSON.stringify(list));
          setSubmitting(false);
          alert("Your scam report has been submitted. We will contact you shortly.");
          (e.currentTarget as HTMLFormElement).reset();
        } catch {
          setSubmitting(false);
          alert("Could not save your report locally. Please try again.");
        }
      };

      return (
        <>
          <Head>
            <title>Report a Crypto Scam | CipherTrace</title>
            <meta name="description" content="Report a scam and start the recovery process. Follow critical first steps and get help from CipherTrace investigators." />
            <link rel="canonical" href="https://ciphertracers.com/report-scam" />
          </Head>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <Header />
            <main>
              <section className="py-16 bg-white">
                <div className="container mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
                  <div className="text-center mb-10">
                    <Badge variant="secondary" className="mb-4 bg-red-100 text-red-700">Immediate Action</Badge>
                    <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Report a Scam</h1>
                    <p className="text-slate-600 text-lg">If you were recently scammed, act within hours—speed greatly improves recovery chances.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-10">
                    <Card>
                      <CardContent className="p-6">
                        <AlertTriangle className="h-8 w-8 text-red-600 mb-3" />
                        <h3 className="font-semibold text-slate-900 mb-2">Freeze Funds</h3>
                        <p className="text-slate-600 text-sm mb-4">Contact any exchanges involved and request immediate account review/freeze.</p>
                        <Button asChild variant="outline">
                          <Link href="/contact">Contact Us</Link>
                        </Button>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <FileText className="h-8 w-8 text-blue-600 mb-3" />
                        <h3 className="font-semibold text-slate-900 mb-2">File a Report</h3>
                        <p className="text-slate-600 text-sm mb-4">Report to IC3 (US) or ActionFraud (UK) to generate an official case number.</p>
                        <div className="flex gap-2">
                          <Button asChild className="bg-blue-600 hover:bg-blue-700">
                            <Link href="https://www.ic3.gov" target="_blank">IC3.gov</Link>
                          </Button>
                          <Button asChild variant="outline">
                            <Link href="https://www.actionfraud.police.uk" target="_blank">ActionFraud</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <Shield className="h-8 w-8 text-emerald-600 mb-3" />
                        <h3 className="font-semibold text-slate-900 mb-2">Start Forensics</h3>
                        <p className="text-slate-600 text-sm mb-4">We trace funds, prepare evidence, and coordinate with law enforcement.</p>
                        <Button asChild>
                          <Link href="/how-we-help-individuals">See How We Help</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6">
                        <Phone className="h-6 w-6 text-slate-700 mb-2" />
                        <h3 className="font-semibold text-slate-900 mb-2">Hotline</h3>
                        <p className="text-slate-600 text-sm mb-4">For recent scams, call immediately.</p>
                        <Button className="w-full bg-red-600 hover:bg-red-700">Call: 1-800-RECOVER</Button>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <Mail className="h-6 w-6 text-slate-700 mb-2" />
                        <h3 className="font-semibold text-slate-900 mb-2">Priority Email</h3>
                        <p className="text-slate-600 text-sm mb-4">Send your transaction IDs, exchange names, and amounts.</p>
                        <Button asChild variant="outline" className="w-full">
                          <Link href="mailto:emergency@ciphertracers.com">emergency@ciphertracers.com</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Report Form */}
                  <div className="mt-12">
                    <div className="text-center mb-6">
                      <Badge variant="secondary" className="mb-2 bg-blue-100 text-blue-700">Secure Report Form</Badge>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Submit Your Scam Details</h2>
                      <p className="text-slate-600">Provide as much detail as possible. This will help our team begin tracing immediately.</p>
                    </div>
                    <Card>
                      <CardContent className="p-6">
                        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6" aria-label="Scam report form">
                          <div className="space-y-4">
                            <div>
                              <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                              <input id="name" name="name" type="text" className="mt-1 w-full border rounded-md px-3 py-2" placeholder="Jane Doe" required />
                            </div>
                            <div>
                              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                              <input id="email" name="email" type="email" className="mt-1 w-full border rounded-md px-3 py-2" placeholder="jane@example.com" required />
                            </div>
                            <div>
                              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Phone (optional)</label>
                              <input id="phone" name="phone" type="tel" className="mt-1 w-full border rounded-md px-3 py-2" placeholder="+1 555 123 4567" />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label htmlFor="details" className="block text-sm font-medium text-slate-700">Details</label>
                              <textarea id="details" name="details" rows={8} className="mt-1 w-full border rounded-md px-3 py-2" placeholder="Describe what happened. Include transaction IDs, exchange names, amounts, dates, usernames, website URLs, etc." required />
                            </div>
                            <div className="flex gap-3">
                              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={submitting}>
                                {submitting ? "Submitting..." : "Submit Report"}
                              </Button>
                              <Button asChild variant="outline">
                                <Link href="/how-we-help-individuals">Learn About Recovery</Link>
                              </Button>
                            </div>
                          </div>
                        </form>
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
  
