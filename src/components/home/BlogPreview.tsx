import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageWithShimmer } from "@/components/ui/image-with-shimmer";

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

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}

export default function BlogPreview({ articles }: BlogPreviewProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border bg-card py-20 md:py-24" aria-labelledby="guides-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">Security guides</p>
            <h2 id="guides-title" className="mt-4 text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
              Learn the patterns before they reach you
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            All guides
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={"/blog/" + article.slug}
              className="group flex flex-col border border-border bg-background transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {article.featured_image && (
                  <ImageWithShimmer
                    src={article.featured_image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                {article.category && (
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">{article.category}</p>
                )}
                <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                )}
                <p className="mt-6 flex items-center gap-3 border-t border-border pt-4 font-mono text-xs tabular-nums text-muted-foreground">
                  {article.publish_date && <span>{formatDate(article.publish_date)}</span>}
                  {article.publish_date && article.read_time && <span aria-hidden="true">/</span>}
                  {article.read_time && <span>{article.read_time} min read</span>}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}