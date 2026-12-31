import { GetServerSideProps } from "next";
import { supabase } from "@/integrations/supabase/client";
import { scamTypes } from "@/data/scamTypes";

const baseUrl = "https://cipherstracers.com";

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
    <loc>${page.url}</loc>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}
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

// PERFORMANCE: Use getServerSideProps with caching headers for sitemap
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
    ["/reviews", "monthly", 0.5],
  ];

  const staticPages: SitemapPage[] = staticRoutes.map(([path, changefreq, priority]) => ({
    url: `${baseUrl}${path}`,
    ...(path === "/guides/qr-code-scams" ? { lastmod: "2026-12-31" } : {}),
    changefreq,
    priority,
  }));

  // Get dynamic blog posts from database
  const { data: blogPosts, error } = await supabase
    .from("blog_posts")
    .select("slug, updated_at, publish_date")
    .eq("status", "published")
    .order("publish_date", { ascending: false });

  if (error) throw error;

  const blogPages: SitemapPage[] = (blogPosts || []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastmod: post.updated_at || post.publish_date || undefined,
    changefreq: "monthly" as const,
    priority: 0.7,
  }));

  const scamTypePages: SitemapPage[] = scamTypes.map((scam) => ({
    url: `${baseUrl}/scam-types/${scam.slug}`,
    changefreq: "monthly" as const,
    priority: 0.8,
  }));

  // Combine static pages and blog posts
  const allPages = [...staticPages, ...scamTypePages, ...blogPages];

  // Generate the XML sitemap
  const sitemap = generateSiteMap(allPages);

  // Set response headers for caching and content type
  res.setHeader("Content-Type", "text/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");

  // Send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};