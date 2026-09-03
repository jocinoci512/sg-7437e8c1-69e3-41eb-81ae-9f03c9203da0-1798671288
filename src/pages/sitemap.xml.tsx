import { GetStaticProps } from "next";
import { supabase } from "@/integrations/supabase/client";

const baseUrl = "https://cipherstracers.com";

interface SitemapPage {
  url: string;
  lastmod: string;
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
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`;
};

// PERFORMANCE: Changed from getServerSideProps to getStaticProps for better crawling
export const getStaticProps: GetStaticProps = async () => {
  const currentDate = new Date().toISOString();

  // Define static pages with their SEO metadata
  const staticPages: SitemapPage[] = [
    {
      url: `${baseUrl}/`,
      lastmod: currentDate,
      changefreq: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/how-we-help-individuals`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      lastmod: currentDate,
      changefreq: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastmod: currentDate,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastmod: currentDate,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/report-scam`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/track-case`,
      lastmod: currentDate,
      changefreq: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastmod: currentDate,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reviews`,
      lastmod: currentDate,
      changefreq: "weekly",
      priority: 0.8,
    },
  ];

  // Get dynamic blog posts from database
  const { data: blogPosts } = await supabase
    .from("blog_posts")
    .select("slug, updated_at, publish_date")
    .eq("status", "published")
    .order("publish_date", { ascending: false });

  const blogPages: SitemapPage[] = (blogPosts || []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastmod: post.updated_at || post.publish_date || currentDate,
    changefreq: "monthly" as const,
    priority: 0.7,
  }));

  // Combine static pages and blog posts
  const allPages = [...staticPages, ...blogPages];

  // Generate the XML sitemap
  const sitemap = generateSiteMap(allPages);

  return {
    props: {
      sitemap,
    },
    revalidate: 3600, // Regenerate sitemap every hour (ISR)
  };
};

interface SitemapProps {
  sitemap: string;
}

export default function SitemapXML({ sitemap }: SitemapProps) {
  return null;
}

// Custom getServerSideProps to serve the XML
export async function getServerSideProps(context: any) {
  const { props } = await getStaticProps({} as any);
  const { res } = context;

  // Set response headers
  res.setHeader("Content-Type", "text/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");

  // Send the XML to the browser
  res.write(props.sitemap);
  res.end();

  return {
    props: {},
  };
}