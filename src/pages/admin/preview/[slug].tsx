import Head from "next/head";
import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authService } from "@/services/authService";
import type { AdminRole } from "@/services/authService";
import { supabase } from "@/integrations/supabase/client";
import { PreviewArticleBody } from "@/components/admin/PreviewArticleBody";
import type { RelatedPost } from "@/components/admin/PreviewArticleBody";
import type { Tables } from "@/integrations/supabase/types";

type BlogPost = Tables<"blog_posts">;
type BlogAuthor = Tables<"blog_authors">;
type FaqItem = Tables<"faq_items">;

export default function AdminPreviewPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : "";

  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [post, setPost] = useState<BlogPost | null>(null);
  const [author, setAuthor] = useState<BlogAuthor | null>(null);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [relatedPosts, setRelatedPosts] = useState<RelatedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    let request = 0;
    const verify = async (session: Awaited<ReturnType<typeof authService.getCurrentSession>>) => {
      const current = ++request;
      setAuthChecked(false);
      setPost(null);
      setAdminRole(null);
      setIsAuthenticated(!!session);
      const role = session ? await authService.getAdminRole() : null;
      if (!active || current !== request) return;
      setAdminRole(role);
      setAuthChecked(true);
    };
    authService.getCurrentSession().then(verify).catch(() => {
      if (active) setAuthChecked(true);
    });
    const { data: listener } = authService.onAuthStateChange((_e, session) => {
      void verify(session);
    });
    return () => {
      active = false;
      listener?.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setPost(null);
    setAuthor(null);
    setFaqs([]);
    setRelatedPosts([]);
    setNotFound(false);
    if (!adminRole || !slug) return;
    let active = true;
    setLoading(true);
    supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        setPost(data);
        if (data.author_id) {
          supabase.from("blog_authors").select("*").eq("id", data.author_id).maybeSingle().then(({ data: a }) => {
            if (active) setAuthor(a || null);
          });
        }
        supabase.from("faq_items").select("*").eq("article_id", data.id).order("display_order").then(({ data: f }) => {
          if (active) setFaqs(f || []);
        });
        if (data.category) {
          supabase
            .from("blog_posts")
            .select("id, title, slug, excerpt, category, featured_image, read_time, publish_date, created_at")
            .eq("category", data.category)
            .eq("status", "published")
            .neq("id", data.id)
            .order("created_at", { ascending: false })
            .limit(3)
            .then(({ data: rp }) => {
              if (active) setRelatedPosts((rp || []).map((p) => ({ ...p, published_at: p.publish_date || p.created_at, read_time: p.read_time || 5 })));
            });
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, [adminRole, slug]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    const { error } = await authService.signIn(authForm.email, authForm.password);
    if (error) setAuthError(error.message);
    setAuthLoading(false);
  };

  if (!authChecked) {
    return (
      <>
        <Head>
          <title>Admin Preview - Cipher Trace</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-slate-900">
          <Loader2 className="h-8 w-8 text-white animate-spin" />
        </div>
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Head>
          <title>Admin Preview Sign In</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
          <form onSubmit={handleSignIn} className="bg-white rounded-lg p-6 w-full max-w-sm space-y-4">
            <p className="font-semibold text-slate-900">Admin Sign In Required</p>
            <div>
              <Label htmlFor="pe">Email</Label>
              <Input id="pe" type="email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="pp">Password</Label>
              <Input id="pp" type="password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} required />
            </div>
            {authError && <p className="text-sm text-red-600">{authError}</p>}
            <Button type="submit" className="w-full" disabled={authLoading}>
              {authLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
            </Button>
          </form>
        </div>
      </>
    );
  }

  if (!adminRole) {
    return (
      <>
        <Head>
          <title>Access denied - Cipher Trace</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 text-white">
          <p>This account does not have admin access. Return to <Link href="/admin" className="underline">Admin</Link>.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Preview Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="sticky top-0 z-10 bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2 text-sm hover:text-blue-300">
          <ArrowLeft className="h-4 w-4" />
          Back to Admin
        </Link>
        {post && (
          <div className="text-sm text-slate-300">
            Status: <span className="font-semibold uppercase">{post.status}</span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-slate-400 animate-spin" />
        </div>
      ) : notFound || !post ? (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-500">Article not found</p>
        </div>
      ) : (
        <>
          <div className="bg-slate-100 border-b px-4 py-4">
            <div className="max-w-3xl mx-auto text-sm space-y-1">
              <p>SEO Title: {post.seo_title || "Not set"}</p>
              <p>Meta Description: {post.seo_description || "Not set"}</p>
              <p>Canonical URL: {post.canonical_url || "Not set"}</p>
              <p>Primary Keyword: {post.primary_keyword || "Not set"}</p>
            </div>
          </div>
          <PreviewArticleBody post={post} author={author} faqs={faqs} relatedPosts={relatedPosts} />
        </>
      )}
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  return { props: {} };
};