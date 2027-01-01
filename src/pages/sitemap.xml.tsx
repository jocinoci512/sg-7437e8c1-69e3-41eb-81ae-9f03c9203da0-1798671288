import { restoreArticle } from "@/lib/articleRepairs";
import { checksBySlug } from "@/data/consumerChecks";
import { GetServerSideProps } from "next";
import { supabase } from "@/integrations/supabase/client";
import { scamTypes } from "@/data/scamTypes";
import { isEditorialHold } from "@/lib/editorialHolds";

const baseUrl = "https://cipherstracers.com";
const POST_PAGE_SIZE = 500;

interface PublishedPost {
  title: string;
  seo_description: string | null;
  slug: string;
  updated_at: string | null;
  publish_date: string | null;
}

const escapeXml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character] || character);

interface SitemapPage {
  url: string;
  lastmod?: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
}

const generateSiteMap = (pages: SitemapPage[]): string => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${pages
  .map((page) => {
    return `  <url>
    <loc>${escapeXml(page.url)}</loc>
    ${page.lastmod ? `<lastmod>${escapeXml(page.lastmod)}</lastmod>` : ""}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`;
};

export default function SitemapXML() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const staticRoutes: Array<[string, SitemapPage["changefreq"], number]> = [
    ["/", "weekly", 1.0],
    ["/report-scam", "monthly", 0.9],
    ["/how-we-help-individuals", "monthly", 0.9],
    ["/services", "monthly", 0.9],
    ["/blog", "daily", 0.8],
    ["/scam-help", "monthly", 0.9],
    ["/glossary", "monthly", 0.8],
    ["/scam-types", "monthly", 0.8],
    ["/resources", "monthly", 0.7],
    ["/guides/qr-code-scams", "monthly", 0.7],
    ["/faq", "monthly", 0.7],
    ["/about", "monthly", 0.7],
    ["/contact", "monthly", 0.7],
    ["/case-studies", "monthly", 0.6],
  ];

  const staticPages: SitemapPage[] = staticRoutes.map(([path, changefreq, priority]) => ({
    url: `${baseUrl}${path}`,
    ...(path === "/guides/qr-code-scams" ? { lastmod: "2026-12-31" } : {}),
    changefreq,
    priority,
  }));

  // Get dynamic blog posts from database
  const blogPosts: PublishedPost[] = [];
  for (let offset = 0; ; offset += POST_PAGE_SIZE) {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug, title, seo_description, updated_at, publish_date")
      .eq("status", "published")
      .order("slug", { ascending: true })
      .range(offset, offset + POST_PAGE_SIZE - 1);

    if (error) throw error;
    blogPosts.push(...(data || []));
    if (!data || data.length < POST_PAGE_SIZE) break;
  }

  const blogPages: SitemapPage[] = blogPosts.map(post => restoreArticle(post)).filter((post) => !isEditorialHold(post.slug, post.title, post.seo_description)).map((post) => ({
    url: `${baseUrl}/blog/${encodeURIComponent(post.slug)}`,
    lastmod: post.updated_at || post.publish_date || undefined,
    changefreq: "monthly" as const,
    priority: 0.7,
  }));

  const scamTypePages: SitemapPage[] = scamTypes.map((scam) => ({
    url: `${baseUrl}/scam-types/${scam.slug}`,
    ...(checksBySlug[scam.slug] ? { lastmod: "2027-01-01" } : {}),
    changefreq: "monthly" as const,
    priority: 0.8,
  }));

  // Combine static pages and blog posts
  const allPages = [...staticPages, ...scamTypePages, ...blogPages];

  // Generate the XML sitemap
  const sitemap = generateSiteMap(allPages);

  // Set response headers for caching and content type
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");

  // Send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};