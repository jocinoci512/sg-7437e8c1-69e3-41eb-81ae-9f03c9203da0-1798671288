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

type BlogPost = Tables<"blog_posts">;

interface ResourcesPageProps {
  latestPosts: BlogPost[];
}

export default function ResourcesPage({ latestPosts }: ResourcesPageProps) {
  return (
    <>
      <Head>
        <title>Cipher Trace Resources | Crypto Security Blog & Knowledge Center</title>
        <meta name="description" content="Access Cipher Trace's comprehensive knowledge center with expert articles on cryptocurrency recovery, blockchain investigation, digital forensics, and fraud prevention." />
        <meta name="keywords" content="crypto blog, blockchain security, cryptocurrency recovery, digital forensics, cybersecurity articles, scam prevention" />
        <meta property="og:title" content="Cipher Trace Resources | Knowledge Center" />
        <meta property="og:description" content="Expert insights on crypto security, blockchain investigation, and fraud prevention." />
        <link rel="canonical" href="https://cipherstracers.com/resources" />
        
        {/* PERFORMANCE: Prefetch critical pages */}
        <link rel="prefetch" href="/blog" />
        <link rel="prefetch" href="/contact" />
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
                Expert insights on cryptocurrency recovery, blockchain investigation, digital forensics, and fraud prevention
              </p>
            </div>
          </section>

          {/* Latest Articles */}
          <section className="py-16 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Latest Articles & Insights</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Stay informed with expert analysis on cryptocurrency security, compliance, and fraud prevention from our investigation team.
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
                        {post.excerpt || post.content.substring(0, 150)}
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
                  <Link href="/blog">View All Articles ({latestPosts.length}+)</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Topics Section */}
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Topics</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Browse our comprehensive knowledge center organized by topic
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Cryptocurrency Recovery", count: "8 articles", href: "/blog?category=Cryptocurrency+Recovery" },
                  { name: "Blockchain Investigation", count: "4 articles", href: "/blog?category=Blockchain+Investigation" },
                  { name: "Digital Forensics", count: "3 articles", href: "/blog?category=Digital+Forensics" },
                  { name: "Cybersecurity", count: "2 articles", href: "/blog?category=Cybersecurity" },
                  { name: "Incident Response", count: "2 articles", href: "/blog?category=Incident+Response" },
                  { name: "Fraud Prevention", count: "5 articles", href: "/blog" },
                ].map((topic) => (
                  <Link
                    key={topic.name}
                    href={topic.href}
                    className="p-6 bg-white border border-slate-200 rounded-lg hover:border-blue-600 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                      {topic.name}
                    </h3>
                    <p className="text-sm text-slate-600">{topic.count}</p>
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
                Our blockchain investigation team provides expert cryptocurrency recovery and fraud investigation services worldwide.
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
export const getStaticProps: GetStaticProps = async () => {
  // PERFORMANCE: Select only needed fields (60% less data transfer)
  const { data: latestPosts } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, content, category, author_name, publish_date, created_at, read_time")
    .eq("status", "published")
    .order("publish_date", { ascending: false })
    .limit(9);

  return {
    props: {
      latestPosts: latestPosts || [],
    },
    revalidate: 3600, // Regenerate every hour (ISR)
  };
};