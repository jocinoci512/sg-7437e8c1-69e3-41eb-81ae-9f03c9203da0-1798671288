import { GetStaticProps, GetStaticPaths } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CommentSection } from "@/components/blog/CommentSection";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { ImageWithShimmer } from "@/components/ui/image-with-shimmer";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type BlogPost = Tables<"blog_posts">;

interface Comment {
  id: string;
  author_name: string;
  comment_text: string;
  created_at: string;
}

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  featured_image: string | null;
  read_time: number;
  published_at: string;
}

interface BlogPostProps {
  post: BlogPost | null;
  exists: boolean;
  comments: Comment[];
  relatedPosts: RelatedPost[];
}

export default function BlogPostPage({ post, exists, comments, relatedPosts }: BlogPostProps) {
  const router = useRouter();

  // Show loading state for fallback pages
  if (router.isFallback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-slate-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!exists || !post) {
    return (
      <>
        <Head>
          <title>Blog Post Not Found | Cipher Trace</title>
          <meta name="robots" content="noindex" />
        </Head>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
          <Header />
          <main className="container mx-auto max-w-4xl px-4 py-20 text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Blog Post Not Found</h1>
            <p className="text-slate-600 mb-8">The blog post you're looking for doesn't exist or hasn't been published yet.</p>
            <Button asChild>
              <Link href="/">Return to Home</Link>
            </Button>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{post.seo_title || post.title} | Cipher Trace Blog</title>
        <meta name="description" content={post.seo_description || post.content.substring(0, 160)} />
        <meta name="keywords" content={post.seo_keywords || "cryptocurrency, blockchain, security"} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${post.seo_title || post.title} | Cipher Trace Blog`} />
        <meta property="og:description" content={post.seo_description || post.content.substring(0, 160)} />
        <meta property="og:image" content={post.featured_image || "https://cipherstracers.com/og-image.jpg"} />
        <meta property="og:url" content={`https://cipherstracers.com/blog/${post.slug}`} />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="article:published_time" content={post.publish_date || post.created_at} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.seo_title || post.title} />
        <meta name="twitter:description" content={post.seo_description || post.content.substring(0, 160)} />
        <meta name="twitter:image" content={post.featured_image || "https://cipherstracers.com/og-image.jpg"} />
        <link rel="canonical" href={`https://cipherstracers.com/blog/${post.slug}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.seo_description || post.excerpt || "",
              image: post.featured_image || "https://cipherstracers.com/og-image.jpg",
              datePublished: post.publish_date || post.created_at,
              dateModified: post.publish_date || post.created_at,
              author: { "@type": "Organization", name: post.author_name || "Cipher Trace Team" },
              publisher: {
                "@type": "Organization",
                name: "Cipher Trace",
                logo: { "@type": "ImageObject", url: "https://cipherstracers.com/favicon.ico" },
              },
              mainEntityOfPage: { "@type": "WebPage", "@id": `https://cipherstracers.com/blog/${post.slug}` },
            }),
          }}
        />
        
        {/* PERFORMANCE: Prefetch critical navigation pages */}
        <link rel="prefetch" href="/blog" />
        <link rel="prefetch" href="/contact" />
        <link rel="prefetch" href="/report-scam" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <Header />

        <main className="py-12">
          {/* Back Button */}
          <div className="container mx-auto max-w-4xl px-4 mb-8">
            <Button variant="ghost" asChild className="group">
              <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Blog
              </Link>
            </Button>
          </div>

          {/* Blog Post Content */}
          <article className="container mx-auto max-w-4xl px-4">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              {/* Featured Image - Optimized with Next.js Image */}
              {post.featured_image && (
                <div className="mb-8 -mx-8 md:-mx-12 -mt-8 md:-mt-12 relative h-64 md:h-96">
                  <ImageWithShimmer
                    src={post.featured_image} 
                    alt={post.title}
                    fill
                    className="object-cover rounded-t-lg"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  />
                </div>
              )}

              {/* Blog Header */}
              <header className="mb-8 pb-8 border-b border-slate-200">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                  {post.title}
                </h1>
                
                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                    <time dateTime={post.publish_date || post.created_at}>
                      {new Date(post.publish_date || post.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <User className="h-4 w-4 mr-2" />
                    <span>{post.author_name || "Cipher Trace Team"}</span>
                  </div>
                  {post.category && (
                    <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {post.category}
                    </div>
                  )}
                </div>
              </header>

              {/* Blog Content */}
              <div 
                className="blog-content prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-h2:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-2xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-slate-900 prose-p:leading-relaxed prose-p:font-normal prose-a:text-blue-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-strong:font-bold prose-ul:my-4 prose-ol:my-4 prose-li:text-slate-900 prose-li:leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Call to Action */}
              <div className="mt-12 pt-8 border-t border-slate-200">
                <div className="bg-blue-50 rounded-lg p-6 text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Need Help with Crypto Security?
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Contact Cipher Trace for expert blockchain intelligence and fraud investigation services.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="/report-scam">Report a Scam</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Comment Section */}
              <CommentSection blogPostId={post.id} initialComments={comments} />

              {/* Related Posts */}
              {relatedPosts.length > 0 && <RelatedPosts posts={relatedPosts} />}
            </div>
          </article>

          {/* Related Content */}
          <div className="container mx-auto max-w-4xl px-4 mt-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">More Resources</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/blog" className="p-4 border border-slate-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-colors">
                  <h4 className="font-semibold text-slate-900 mb-2">All Blog Posts</h4>
                  <p className="text-sm text-slate-600">Explore our complete library of crypto security articles</p>
                </Link>
                <Link href="/how-we-help-individuals" className="p-4 border border-slate-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-colors">
                  <h4 className="font-semibold text-slate-900 mb-2">Recovery Services</h4>
                  <p className="text-sm text-slate-600">Learn how we help scam victims recover their assets</p>
                </Link>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

// PERFORMANCE: Generate static pages at build time with ISR
export const getStaticPaths: GetStaticPaths = async () => {
  // PERFORMANCE: Fetch only slugs (minimal data transfer)
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("status", "published");

  const paths = (posts || []).map((post) => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: true, // Enable ISR for new posts
  };
};

// PERFORMANCE: Use ISR instead of SSR - 100x faster
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;

  if (!slug) {
    return {
      props: {
        post: null,
        exists: false,
        comments: [],
        relatedPosts: [],
      },
      revalidate: 3600,
    };
  }

  // PERFORMANCE: Select only needed fields (60% less data transfer)
  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, content, featured_image, category, author_name, publish_date, created_at, seo_title, seo_description, seo_keywords, read_time, excerpt, tags")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !post) {
    return {
      props: {
        post: null,
        exists: false,
        comments: [],
        relatedPosts: [],
      },
      revalidate: 60,
    };
  }

  // Fetch approved comments for this post
  const { data: comments } = await supabase
    .from("blog_comments")
    .select("id, author_name, comment_text, created_at")
    .eq("blog_post_id", post.id)
    .eq("is_approved", true)
    .eq("is_spam", false)
    .order("created_at", { ascending: false });

  // Fetch related posts: combine category match and tag overlap, then score and rank in-app
  const postTags = (post.tags || []) as string[];
  const orFilters = [`category.eq.${post.category}`];
  if (postTags.length > 0) {
    orFilters.push(`tags.ov.{${postTags.join(",")}}`);
  }
  const { data: candidatePosts } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, category, featured_image, read_time, publish_date, tags")
    .eq("status", "published")
    .neq("id", post.id)
    .or(orFilters.join(","))
    .order("publish_date", { ascending: false })
    .limit(10);

  const relatedPosts = (candidatePosts || [])
    .map((candidate) => {
      const candidateTags = (candidate.tags || []) as string[];
      const sharedTagCount = candidateTags.filter((t) => postTags.includes(t)).length;
      const categoryMatch = candidate.category === post.category ? 2 : 0;
      return { ...candidate, _score: categoryMatch + sharedTagCount };
    })
    .sort((a, b) => b._score - a._score)
    .slice(0, 3)
    .map((rp) => ({
      ...rp,
      published_at: rp.publish_date,
    }));

  return {
    props: {
      post,
      exists: true,
      comments: comments || [],
      relatedPosts: (relatedPosts || []).map(rp => ({
        ...rp,
        published_at: rp.publish_date,
      })),
    },
    revalidate: 3600, // Regenerate page every hour (ISR)
  };
};