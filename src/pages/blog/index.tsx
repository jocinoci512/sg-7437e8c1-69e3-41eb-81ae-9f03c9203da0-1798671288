import { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Search, Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { ImageWithShimmer } from "@/components/ui/image-with-shimmer";
import { isEditorialHold } from "@/lib/editorialHolds";

type BlogPost = Tables<"blog_posts">;

interface BlogIndexProps {
  posts: Pick<BlogPost, "id" | "title" | "slug" | "excerpt" | "category" | "author_name" | "publish_date" | "created_at" | "read_time" | "featured_image" | "featured_image_alt">[];
  categories: string[];
}

export default function BlogIndexPage({ posts, categories }: BlogIndexProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    if (typeof router.query.q === "string") {
      setSearchQuery(router.query.q);
    }
    if (typeof router.query.category === "string") {
      setSelectedCategory(router.query.category);
    }
  }, [router.query.q, router.query.category]);

  // Filter posts based on search and category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Get featured posts (first 3)
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <Head>
        <title>Scam Prevention & Cryptocurrency Safety Guides | Cipher Trace</title>
        <meta name="description" content="Practical guides to spotting online fraud, protecting crypto wallets, preserving evidence and reporting scams to the appropriate authorities." />
        <meta property="og:title" content="Scam Prevention & Cryptocurrency Safety Guides | Cipher Trace" />
        <meta property="og:description" content="Learn to identify scams, safeguard accounts and preserve evidence with practical consumer-protection guides." />
        <meta property="og:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        <meta property="og:url" content="https://cipherstracers.com/blog" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Scam Prevention & Cryptocurrency Safety Guides | Cipher Trace" />
        <meta name="twitter:description" content="Learn to identify scams, safeguard accounts and preserve evidence with practical consumer-protection guides." />
        <meta name="twitter:image" content="https://cipherstracers.com/generated/blockchain-investigation.png" />
        <link rel="canonical" href="https://cipherstracers.com/blog" />
        
        {/* PERFORMANCE: Prefetch critical pages */}
        <link rel="prefetch" href="/contact" />
        <link rel="prefetch" href="/report-scam" />
        <link rel="prefetch" href="/how-we-help-individuals" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                <BookOpen className="h-3 w-3 mr-1" />
                Knowledge Center
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cryptocurrency Security Insights
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
                Practical guidance on protecting digital assets, recognizing scams, and reporting fraud
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    type="search"
                    placeholder="Search articles..."
                    className="pl-12 pr-4 py-6 text-lg bg-white text-slate-900"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="py-8 bg-white border-b border-slate-200">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                  className={selectedCategory === null ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  All Articles ({posts.length})
                </Button>
                {categories.map((category) => {
                  const count = posts.filter((p) => p.category === category).length;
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

          {/* Featured Articles */}
          {!searchQuery && !selectedCategory && (
            <section className="py-12 bg-gradient-to-br from-blue-50 to-slate-50">
              <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Featured Articles</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {featuredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-xl transition-shadow border-blue-100 overflow-hidden">
                      {post.featured_image && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <ImageWithShimmer
                            src={post.featured_image}
                            alt={post.featured_image_alt || post.title}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                          />
                        </div>
                      )}
                      <CardHeader>
                        {post.category && (
                          <Badge variant="secondary" className="mb-2 w-fit bg-blue-100 text-blue-700">
                            {post.category}
                          </Badge>
                        )}
                        <CardTitle className="text-xl hover:text-blue-600">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publish_date || post.created_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                          {post.read_time && (
                            <span>{post.read_time} min read</span>
                          )}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-700">
                          <Link href={`/blog/${post.slug}`}>
                            Read Article <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* All Articles Grid */}
          <section className="py-12 bg-white">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                  {searchQuery ? `Search Results (${filteredPosts.length})` : selectedCategory ? `${selectedCategory} Articles` : "Latest Articles"}
                </h2>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-lg text-slate-600">No articles found matching your criteria.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory(null);
                    }}
                    className="mt-4"
                  >
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                      {post.featured_image && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <ImageWithShimmer
                            src={post.featured_image}
                            alt={post.featured_image_alt || post.title}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                          />
                        </div>
                      )}
                      <CardHeader>
                        {post.category && (
                          <Badge variant="outline" className="mb-2 w-fit">
                            {post.category}
                          </Badge>
                        )}
                        <CardTitle className="text-lg hover:text-blue-600">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publish_date || post.created_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                          {post.author_name && (
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {post.author_name}
                            </span>
                          )}
                          {post.read_time && <span>{post.read_time} min</span>}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-700">
                          <Link href={`/blog/${post.slug}`}>
                            Read More <ArrowRight className="ml-1 h-3 w-3" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <div className="container mx-auto max-w-4xl px-4 md:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Need help after a scam?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Preserve transaction records and messages, secure affected accounts, and report the incident to the relevant authorities. Tracing transactions does not guarantee fund recovery.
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

// PERFORMANCE: Use ISR instead of SSR - 100x faster page loads
export const getStaticProps: GetStaticProps = async () => {
  // PERFORMANCE: Select only needed fields INCLUDING featured_image for image display
  const { data: posts, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, category, author_name, publish_date, created_at, read_time, featured_image, featured_image_alt")
    .eq("status", "published")
    .order("publish_date", { ascending: false });

  if (error) throw error;

  const eligiblePosts = (posts || []).filter((post) => !isEditorialHold(post.slug));
  const categories = [...new Set(eligiblePosts.map((p) => p.category).filter((c): c is string => c !== null))];

  return {
    props: {
      posts: eligiblePosts,
      categories,
    },
    revalidate: 3600, // Regenerate every hour (ISR)
  };
};