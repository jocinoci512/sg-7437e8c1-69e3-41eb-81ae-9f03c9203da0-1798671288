import type { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Library } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CommentSection } from "@/components/blog/CommentSection";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { StarRating } from "@/components/feedback/StarRating";
import { ImageWithShimmer } from "@/components/ui/image-with-shimmer";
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
  comments: Comment[];
  relatedPosts: RelatedPost[];
}

const siteUrl = "https://cipherstracers.com";
const fallbackImage = `${siteUrl}/generated/crypto-recovery-hero.png`;

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function BlogPostPage({ post, comments, relatedPosts }: BlogPostProps) {
  const router = useRouter();

  if (router.isFallback || !post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="font-mono text-sm text-muted-foreground">Loading article…</p>
        </div>
      </div>
    );
  }

  const url = `${siteUrl}/blog/${post.slug}`;
  const canonical = post.canonical_url?.startsWith(`${siteUrl}/`) ? post.canonical_url : url;
  const description = post.seo_description || post.excerpt || post.content.replace(/<[^>]+>/g, "").substring(0, 160);
  const imagePath = post.og_image || post.featured_image;
  const image = imagePath
    ? imagePath.startsWith("https://") ? imagePath : imagePath.startsWith("/") ? `${siteUrl}${imagePath}` : fallbackImage
    : fallbackImage;
  const twitterPath = post.twitter_image || imagePath;
  const twitterImage = twitterPath
    ? twitterPath.startsWith("https://") ? twitterPath : twitterPath.startsWith("/") ? `${siteUrl}${twitterPath}` : image
    : image;
  const published = post.publish_date || post.created_at;
  const modified = post.last_updated || post.updated_at || published;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    image,
    datePublished: published,
    dateModified: modified,
    author: { "@type": "Organization", name: post.author_name || "Cipher Trace" },
    publisher: { "@type": "Organization", name: "Cipher Trace", logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.ico` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <Head>
        <title>{post.seo_title || `${post.title} | Cipher Trace`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.og_title || post.seo_title || post.title} />
        <meta property="og:description" content={post.og_description || description} />
        <meta property="og:image" content={image} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="Cipher Trace" />
        <meta property="article:published_time" content={published} />
        <meta property="article:modified_time" content={modified} />
        <meta name="twitter:card" content={post.twitter_card || "summary_large_image"} />
        <meta name="twitter:title" content={post.twitter_title || post.og_title || post.seo_title || post.title} />
        <meta name="twitter:description" content={post.twitter_description || post.og_description || description} />
        <meta name="twitter:image" content={twitterImage} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          <section className="relative overflow-hidden bg-ink text-ink-foreground">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-50" />
            <div className="relative mx-auto max-w-4xl px-4 pb-14 pt-10 md:px-6 md:pb-20 md:pt-14">
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-400">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/blog" className="hover:text-white">Guides</Link></li>
                  {post.category && (
                    <>
                      <li aria-hidden="true">/</li>
                      <li className="text-slate-300">{post.category}</li>
                    </>
                  )}
                </ol>
              </nav>

              <h1 className="mt-8 text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">{post.title}</h1>

              {post.excerpt && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{post.excerpt}</p>}

              <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-wider">
                <div>
                  <dt className="text-slate-500">Published</dt>
                  <dd className="mt-1 text-slate-200"><time dateTime={published}>{formatDate(published)}</time></dd>
                </div>
                {post.read_time ? (
                  <div>
                    <dt className="text-slate-500">Reading time</dt>
                    <dd className="mt-1 text-slate-200">{post.read_time} min</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-slate-500">Author</dt>
                  <dd className="mt-1 text-slate-200">{post.author_name || "Cipher Trace"}</dd>
                </div>
              </dl>
            </div>
          </section>

          <article className="mx-auto max-w-4xl px-4 md:px-6">
            {post.featured_image && (
              <div className="relative -mt-0 aspect-[16/8] w-full overflow-hidden border-x border-b border-border bg-muted md:mt-10 md:border">
                <ImageWithShimmer
                  src={post.featured_image}
                  alt={post.featured_image_alt || post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              </div>
            )}

            <div className="mx-auto max-w-3xl py-12 md:py-16">
              <div
                className="blog-content prose prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground prose-h2:mt-12 prose-h2:text-2xl md:prose-h2:text-3xl prose-h3:text-xl prose-p:leading-relaxed prose-p:text-foreground/90 prose-a:font-medium prose-a:text-primary prose-a:underline-offset-4 hover:prose-a:underline prose-strong:text-foreground prose-li:text-foreground/90"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <aside className="mt-12 flex gap-3 border-l-2 border-signal bg-muted px-5 py-4 text-sm leading-relaxed text-foreground">
                <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                <p>
                  Blockchain tracing can show where funds went, but no one can guarantee their return. Be cautious of anyone who promises recovery or asks for an upfront fee.
                </p>
              </aside>

              <section className="mt-12 bg-ink p-8 text-ink-foreground md:p-10" aria-labelledby="article-cta">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-200">Need help with a case?</p>
                <h2 id="article-cta" className="mt-3 text-2xl font-semibold tracking-tight">Start with the transaction records you have.</h2>
                <p className="mt-3 text-slate-300">Share wallet addresses, transaction hashes and dates. Never include a seed phrase or private key.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href="/report-scam" className="group inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                    Start a report
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                    Contact us
                  </Link>
                </div>
              </section>

              <StarRating contentType="blog" slug={post.slug} prompt="Was this guide useful?" className="mt-12" />

              <CommentSection blogPostId={post.id} initialComments={comments} />

              {relatedPosts.length > 0 && <RelatedPosts posts={relatedPosts} />}

              <nav aria-label="Keep learning" className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
                {[
                  { href: "/blog", label: "All guides", icon: ArrowLeft },
                  { href: "/scam-types", label: "Scam types", icon: BookOpen },
                  { href: "/glossary", label: "Glossary", icon: Library },
                ].map((item) => (
                  <Link key={item.href} href={item.href} className="flex items-center gap-3 bg-card px-5 py-4 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary">
                    <item.icon aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const { data: posts, error } = await supabase.from("blog_posts").select("slug").eq("status", "published");
  if (error) throw error;

  return {
    paths: (posts || []).map((post) => ({ params: { slug: post.slug } })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<BlogPostProps> = async ({ params }) => {
  const slug = params?.slug as string;
  if (!slug) return { notFound: true, revalidate: 60 };

  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  const { data: comments } = await supabase
    .from("blog_comments")
    .select("id, author_name, comment_text, created_at")
    .eq("blog_post_id", post.id)
    .eq("is_approved", true)
    .eq("is_spam", false)
    .order("created_at", { ascending: false });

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
    .map(({ _score, tags, publish_date, ...rest }) => ({
      ...rest,
      published_at: publish_date,
    })) as unknown as RelatedPost[];

  return {
    props: {
      post,
      comments: comments || [],
      relatedPosts,
    },
    revalidate: 3600,
  };
};

export const getServerSideProps: GetServerSideProps<BlogPostProps> = async ({ params, res }) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const slug = params?.slug as string;
  if (!slug) return { notFound: true };

  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  if (!post) return { notFound: true };

  const { data: comments } = await supabase
    .from("blog_comments")
    .select("id, author_name, comment_text, created_at")
    .eq("blog_post_id", post.id)
    .eq("is_approved", true)
    .eq("is_spam", false)
    .order("created_at", { ascending: false });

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
    .map(({ _score, tags, publish_date, ...rest }) => ({
      ...rest,
      published_at: publish_date,
    })) as unknown as RelatedPost[];

  return {
    props: {
      post,
      comments: comments || [],
      relatedPosts,
    },
  };
};