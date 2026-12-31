import { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { BookOpen, ArrowRight, Calendar, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type BlogPost = Pick<Tables<"blog_posts">, "id" | "title" | "slug" | "excerpt" | "category" | "author_name" | "publish_date" | "created_at" | "read_time">;

interface ResourcesPageProps {
  latestPosts: BlogPost[];
  topics: { name: string; count: number }[];
}

export default function ResourcesPage({ latestPosts, topics }: ResourcesPageProps) {
  return (
    <>
      <Head>
        <title>Fraud Prevention & Crypto Safety Resources | Cipher Trace</title>
        <meta name="description" content="Browse practical guides about online scam warning signs, cryptocurrency wallet safety, evidence preservation and official fraud reporting." />
        <meta property="og:title" content="Fraud Prevention & Crypto Safety Resources | Cipher Trace" />
        <meta property="og:description" content="Explore practical guidance on spotting scams, securing accounts and reporting suspected fraud." />
        <link rel="canonical" href="https://cipherstracers.com/resources" />
        
        {/* PERFORMANCE: Prefetch critical pages */}
        <link rel="prefetch" href="/blog" />
        <link rel="prefetch" href="/contact" />
        <meta property="og:image" content="https://cipherstracers.com/safety-card.webp" />
        <meta property="og:image:alt" content="Pause payments, verify independently, save records and report fraud" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                <BookOpen className="h-3 w-3 mr-1" />
                Resources
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Knowledge is Power in Crypto Security
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Practical guides on cryptocurrency safety, fraud prevention and reporting suspected scams
              </p>
            </div>
          </section>
          <section id="official-reporting" aria-labelledby="reporting-title" className="mx-auto max-w-5xl px-6 py-12 scroll-mt-24">
            <h2 id="reporting-title" className="text-3xl font-bold">Report fraud directly</h2>
            <p className="my-4">If money moved, contact your provider through its official app or the number on your card now. Ask whether the payment can be stopped. You do not need to hire a private service to file a report.</p>
            <ul className="space-y-3 list-disc pl-5">
              <li>United States — <a className="underline" href="https://complaint.ic3.gov/">FBI Internet Crime Complaint Center</a> and <a className="underline" href="https://consumer.ftc.gov/articles/what-do-if-you-were-scammed">FTC steps by payment type</a></li>
              <li>England, Wales and Northern Ireland — <a className="underline" href="https://www.reportfraud.police.uk/reporting-a-fraud/">Report Fraud</a></li>
              <li>Australia — <a className="underline" href="https://www.cyber.gov.au/submit-a-report">Australian Cyber Security Centre reporting options</a></li>
            </ul>
            <p className="mt-4">Elsewhere, use your local police or national cybercrime reporting service. Keep original messages, timestamps, receipts and transaction IDs. Never provide a recovery phrase or one-time sign-in code.</p>
          </section>

          {/* Latest Articles */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Latest Articles & Insights</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Read practical guides to spotting scams, protecting accounts and finding official reporting channels.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map((post) => (
                  <Card key={post.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      {post.category && (
                        <Badge variant="outline" className="mb-2 w-fit">
                          {post.category}
                        </Badge>
                      )}
                      <CardTitle className="text-xl hover:text-blue-600">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.publish_date || post.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        {post.author_name && (
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {post.author_name}
                          </span>
                        )}
                        {post.read_time && <span>{post.read_time} min read</span>}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt || "Read this guide for practical safety information."}
                      </p>
                      <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-700">
                        <Link href={`/blog/${post.slug}`}>
                          Read More <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/blog">View All Articles</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Topics Section */}
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="mb-8 border-l-2 border-primary pl-5">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">New safety guide</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">
                  <Link href="/guides/qr-code-scams" className="hover:underline">How to spot QR code scams</Link>
                </h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">Learn how malicious QR codes redirect payments or lead to phishing sites, and what to do if you scanned one.</p>
              </div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Topics</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Browse practical consumer-safety guides about cryptocurrency security, online fraud and reporting.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topics.map((topic) => (
                  <Link
                    key={topic.name}
                    href={`/blog?category=${encodeURIComponent(topic.name)}`}
                    className="p-6 bg-white border border-slate-200 rounded-lg hover:border-blue-600 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                      {topic.name}
                    </h3>
                    <p className="text-sm text-slate-600">{topic.count} {topic.count === 1 ? "article" : "articles"}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <div className="container mx-auto max-w-4xl px-4 md:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Need Professional Assistance?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Find out what evidence to preserve, how to secure affected accounts and where to report suspected fraud. Tracing cannot guarantee recovery.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-slate-100">
                  <Link href="/contact">Contact Us</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link href="/report-scam">Report a Scam</Link>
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

// PERFORMANCE: Use ISR instead of SSR - 100x faster
export const getStaticProps: GetStaticProps<ResourcesPageProps> = async () => {
  const { data: posts, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, category, author_name, publish_date, created_at, read_time")
    .eq("status", "published")
    .order("publish_date", { ascending: false });

  if (error) throw error;

  const published = posts || [];
  const counts = published.reduce<Record<string, number>>((acc, post) => {
    if (post.category) acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});
  return {
    props: {
      latestPosts: published.slice(0, 9),
      topics: Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    },
    revalidate: 3600,
  };
};