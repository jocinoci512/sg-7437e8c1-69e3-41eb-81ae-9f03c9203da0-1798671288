import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase = createClient(url, key);

async function main() {
  const result = await supabase.from("blog_posts").select("slug, seo_title, seo_description, featured_image, canonical_url, content").eq("status", "published");
  const posts = result.data || [];
  let issueCount = 0;
  const slugs = posts.map((p: any) => p.slug);
  for (const post of posts as any[]) {
    if (!post.seo_title) { console.log("[metadata] " + post.slug + ": missing seo_title"); issueCount++; }
    if (!post.seo_description) { console.log("[metadata] " + post.slug + ": missing seo_description"); issueCount++; }
    if (!post.featured_image) { console.log("[metadata] " + post.slug + ": missing featured_image"); issueCount++; }
    if (!post.canonical_url) { console.log("[metadata] " + post.slug + ": missing canonical_url"); issueCount++; }
    const matches = post.content.match(/href="\/blog\/([a-z0-9-]+)"/g) || [];
    for (const m of matches) {
      const target = m.replace('href="/blog/', "").replace('"', "");
      if (slugs.indexOf(target) === -1) {
        console.log("[broken-link] " + post.slug + ": links to missing post " + target);
        issueCount++;
      }
    }
  }
  console.log("Checked " + posts.length + " published articles. Issues found: " + issueCount);
}

main();
