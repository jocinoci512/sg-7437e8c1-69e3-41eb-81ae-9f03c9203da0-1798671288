import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageWithShimmer } from "@/components/ui/image-with-shimmer";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export interface PreviewArticle {
  slug: string;
  title: string;
  category: string | null;
  excerpt: string | null;
  read_time: number | null;
  publish_date: string | null;
  featured_image: string | null;
}

interface BlogPreviewProps {
  articles: PreviewArticle[];
}

export default function BlogPreview({ articles }: BlogPreviewProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Latest Security Guides</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Learn How to Protect Your Crypto</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">Educational guides covering the latest scam tactics, security practices, and fraud prevention strategies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {articles.map((article) => (
            <Link key={article.slug} href={"/blog/" + article.slug}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
                {article.featured_image && (
                  <div className="relative h-44 w-full overflow-hidden">
                    <ImageWithShimmer
                      src={article.featured_image}
                      alt={article.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    />
                  </div>
                )}
                <CardHeader>
                  {article.category && <Badge variant="secondary" className="w-fit mb-2">{article.category}</Badge>}
                  <CardTitle className="text-lg leading-snug">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {article.excerpt && <p className="text-sm text-slate-600 mb-4 line-clamp-3">{article.excerpt}</p>}
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    {article.publish_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(article.publish_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    )}
                    {article.read_time && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.read_time} min read
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/blog">
              Read All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}