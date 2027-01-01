import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, ShieldAlert } from "lucide-react";
import type { ScamAwarenessCategory } from "@/data/scamAwarenessCategories";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ScamCategoryCardProps {
  category: ScamAwarenessCategory;
  index: number;
}

export function ScamCategoryCard({ category, index }: ScamCategoryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `scam-awareness-panel-${category.id}`;
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <article className="flex flex-col border border-border bg-card">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">{category.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.summary}</p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={panelId}
            className="mt-4 inline-flex items-center gap-2 self-start font-mono text-xs font-medium uppercase tracking-[0.15em] text-primary transition-colors hover:text-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {expanded ? "Hide details" : "Warning signs"}
            <ChevronDown aria-hidden="true" className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-180")} />
          </button>

          <div
            id={panelId}
            role="region"
            aria-label={`${category.title} details`}
            className={cn("grid overflow-hidden transition-all duration-300", expanded ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
          >
            <div className="min-h-0 space-y-4">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-muted-foreground">Common examples</p>
                <ul className="mt-2 space-y-1.5">
                  {category.examples.map((example) => (
                    <li key={example} className="text-sm leading-relaxed text-foreground">
                      {example}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-signal">
                  <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5" />
                  Warning signs
                </p>
                <ul className="mt-2 space-y-1.5">
                  {category.warningSigns.map((sign) => (
                    <li key={sign} className="border-l-2 border-signal/40 pl-3 text-sm leading-relaxed text-foreground">
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border bg-muted p-3">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-muted-foreground">Prevention</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">{category.prevention}</p>
              </div>
            </div>
          </div>

          <Link
            href={category.href}
            className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Learn more
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </div>
  );
}