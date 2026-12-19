import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Link2, Search, X } from "lucide-react";
import { GLOSSARY_CATEGORIES, glossaryTerms, type GlossaryCategory, type IndexedGlossaryTerm } from "@/data/glossary";
import { cn } from "@/lib/utils";

interface GlossaryIndexProps {
  publishedGuides: string[];
}

type CategoryFilter = GlossaryCategory | "All";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const FILTERS: CategoryFilter[] = ["All", ...GLOSSARY_CATEGORIES];

export function GlossaryIndex({ publishedGuides }: GlossaryIndexProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const guideSet = useMemo(() => new Set(publishedGuides), [publishedGuides]);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, IndexedGlossaryTerm[]>();
    glossaryTerms
      .filter((t) => category === "All" || t.category === category)
      .filter((t) => !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q))
      .forEach((t) => {
        const list = map.get(t.letter) ?? [];
        list.push(t);
        map.set(t.letter, list);
      });
    return Array.from(map.entries());
  }, [query, category]);

  const activeLetters = new Set(grouped.map(([letter]) => letter));
  const resultCount = grouped.reduce((sum, [, terms]) => sum + terms.length, 0);

  const reset = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Search the index</span>
          <Search aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. seed phrase, KYT, rug pull"
            className="h-11 w-full rounded-sm border border-input bg-card pl-10 pr-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute bottom-2.5 right-2 p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                category === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[3rem_1fr]">
        <nav aria-label="Jump to letter" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-1 lg:flex-col lg:gap-0.5">
            {ALPHABET.map((letter) => (
              <li key={letter}>
                {activeLetters.has(letter) ? (
                  <a
                    href={`#letter-${letter}`}
                    className="flex h-8 w-8 items-center justify-center rounded-sm font-mono text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {letter}
                  </a>
                ) : (
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center font-mono text-sm text-muted-foreground/40">
                    {letter}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground" aria-live="polite">
            {resultCount} {resultCount === 1 ? "entry" : "entries"}
          </p>

          {grouped.length === 0 && (
            <div className="mt-8 border border-dashed border-border bg-card p-10 text-center">
              <p className="text-foreground">No terms match your search.</p>
              <button type="button" onClick={reset} className="mt-4 font-semibold text-primary underline-offset-4 hover:underline">
                Clear filters
              </button>
            </div>
          )}

          {grouped.map(([letter, terms]) => (
            <section key={letter} id={`letter-${letter}`} aria-labelledby={`heading-${letter}`} className="mt-10 scroll-mt-24 first-of-type:mt-6">
              <h2 id={`heading-${letter}`} className="border-b-2 border-foreground pb-2 font-mono text-2xl font-semibold text-foreground">
                {letter}
              </h2>
              <div className="divide-y divide-border">
                {terms.map((t) => (
                  <article key={t.slug} id={t.slug} className="group grid scroll-mt-24 gap-3 py-6 transition-colors target:bg-accent md:grid-cols-[9rem_1fr] md:gap-8">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      <span className="tabular-nums">{t.code}</span>
                      <span className="mt-1 block text-primary">{t.category}</span>
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                        {t.term}
                        <a
                          href={`#${t.slug}`}
                          aria-label={`Link to ${t.term}`}
                          className="text-muted-foreground opacity-0 transition-opacity hover:text-primary focus:opacity-100 group-hover:opacity-100"
                        >
                          <Link2 className="h-4 w-4" />
                        </a>
                      </h3>
                      <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{t.definition}</p>
                      {t.guide && guideSet.has(t.guide) && (
                        <Link
                          href={`/blog/${t.guide}`}
                          className="group/link mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                        >
                          Read the guide
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}