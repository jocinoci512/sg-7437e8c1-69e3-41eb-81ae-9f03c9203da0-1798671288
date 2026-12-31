import { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { HelpCircle, Search, MessageCircle } from "lucide-react";

type FAQ = Tables<"faqs">;

interface FAQPageProps {
  faqs: FAQ[];
  categories: string[];
}

export default function FAQPage({ faqs, categories }: FAQPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter FAQs
  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Head>
        <title>Frequently Asked Questions | Cipher Trace Crypto Recovery & Investigation</title>
        <meta
          name="description"
          content="Get answers to common questions about cryptocurrency recovery, blockchain forensics, scam investigation, AML compliance, and digital asset tracing with Cipher Trace."
        />
        <meta
          name="keywords"
          content="crypto recovery FAQ, blockchain forensics questions, cryptocurrency investigation, scam recovery help, AML compliance answers"
        />
        <meta property="og:title" content="Cipher Trace FAQ | Crypto Recovery Questions Answered" />
        <meta
          property="og:description"
          content="Expert answers to cryptocurrency recovery, blockchain investigation, and fraud prevention questions."
        />
        <link rel="canonical" href="https://cipherstracers.com/faq" />

        {/* PERFORMANCE: Prefetch critical pages */}
        <link rel="prefetch" href="/contact" />
        <link rel="prefetch" href="/report-scam" />
        <meta property="og:image" content="https://cipherstracers.com/safety-card.webp" />
        <meta property="og:image:alt" content="Pause payments, verify independently, save records and report fraud" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                <HelpCircle className="h-3 w-3 mr-1" />
                Knowledge Center
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
                Get expert answers about cryptocurrency recovery, blockchain forensics, and fraud investigation
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="search"
                    placeholder="Search FAQs..."
                    className="w-full pl-12 pr-4 py-4 text-lg rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Category Filters */}
          <section className="py-8 bg-white border-b border-slate-200">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                  className={selectedCategory === null ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  All Questions ({faqs.length})
                </Button>
                {categories.map((category) => {
                  const count = faqs.filter((f) => f.category === category).length;
                  return (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      onClick={() => setSelectedCategory(category)}
                      className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
                    >
                      {category} ({count})
                    </Button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FAQ Accordion */}
          <section className="py-12 bg-white">
            <div className="container mx-auto max-w-4xl px-4 md:px-6 lg:px-8">
              {filteredFAQs.length === 0 ? (
                <div className="text-center py-12">
                  <HelpCircle className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    No questions found
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory(null);
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      {selectedCategory ? `${selectedCategory} Questions` : "All Questions"}
                    </h2>
                    <p className="text-slate-600">
                      {filteredFAQs.length} {filteredFAQs.length === 1 ? "question" : "questions"} found
                    </p>
                  </div>

                  <Accordion type="single" collapsible className="space-y-4">
                    {filteredFAQs.map((faq, index) => (
                      <AccordionItem
                        key={faq.id}
                        value={`item-${index}`}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-6 hover:border-blue-300 transition-colors"
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-5">
                          <span className="font-semibold text-slate-900 pr-4">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-700 pb-5">
                          <div
                            className="prose prose-slate max-w-none prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1 prose-a:text-blue-600 hover:prose-a:underline"
                            dangerouslySetInnerHTML={{ __html: faq.answer }}
                          />
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </>
              )}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-gradient-to-br from-blue-50 to-slate-50">
            <div className="container mx-auto max-w-4xl px-4 md:px-6 lg:px-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center border border-blue-100">
                <MessageCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Still Have Questions?
                </h2>
                <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                  Our blockchain investigation team is available 24/7 to answer your questions and provide expert guidance on cryptocurrency recovery and fraud investigation.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                    <Link href="/contact">Contact Our Team</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/report-scam">Report a Scam</Link>
                  </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200">
                  <p className="text-sm text-slate-600">
                    <strong>Emergency Response Available</strong> • Call +1 (650) 200-0093 for immediate assistance with active crypto theft or fraud
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Related Resources */}
          <section className="py-12 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
                Related Resources
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link
                  href="/blog"
                  className="p-6 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-600 hover:shadow-md transition-all group"
                >
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                    Blog & Articles
                  </h3>
                  <p className="text-sm text-slate-600">
                    In-depth guides on crypto security, scam prevention, and blockchain forensics
                  </p>
                </Link>
                <Link
                  href="/how-we-help-individuals"
                  className="p-6 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-600 hover:shadow-md transition-all group"
                >
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                    How We Help
                  </h3>
                  <p className="text-sm text-slate-600">
                    Learn about our cryptocurrency recovery and investigation process
                  </p>
                </Link>
                <Link
                  href="/services"
                  className="p-6 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-600 hover:shadow-md transition-all group"
                >
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                    Our Services
                  </h3>
                  <p className="text-sm text-slate-600">
                    Explore our full range of blockchain intelligence and forensic services
                  </p>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

// PERFORMANCE: Use ISR for lightning-fast page loads (100x faster than SSR)
export const getStaticProps: GetStaticProps = async () => {
  // PERFORMANCE: Select only needed fields (minimal data transfer)
  const { data: faqs } = await supabase
    .from("faqs")
    .select("id, question, answer, category, display_order")
    .eq("is_active", true)
    .order("category", { ascending: true })
    .order("display_order", { ascending: true });

  // Get unique categories
  const categories = [
    ...new Set((faqs || []).map((f) => f.category).filter((c): c is string => c !== null)),
  ];

  return {
    props: {
      faqs: faqs || [],
      categories,
    },
    revalidate: 3600, // Regenerate every hour (ISR)
  };
};