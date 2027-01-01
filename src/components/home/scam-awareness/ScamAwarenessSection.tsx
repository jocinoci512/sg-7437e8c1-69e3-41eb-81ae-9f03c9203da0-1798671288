import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { scamAwarenessCategories, exploreAllHref } from "@/data/scamAwarenessCategories";
import { ScamCategoryCard } from "@/components/home/scam-awareness/ScamCategoryCard";

export function ScamAwarenessSection() {
  return (
    <section id="scam-awareness-categories" className="border-t border-border bg-background" aria-labelledby="scam-awareness-title">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">Scam awareness</p>
          <h2 id="scam-awareness-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl">
            Recognize the Scam. Protect Yourself.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Scams come in many forms. Learn how to recognize common warning signs, protect your personal information and make safer
            financial decisions.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scamAwarenessCategories.map((category, index) => (
            <ScamCategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href={exploreAllHref}
            className="group inline-flex items-center justify-center gap-2 border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Explore all scam types
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}