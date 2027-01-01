import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { metricsAsOf, publishedMetrics } from "@/lib/caseMetrics";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        setDisplay(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value.toLocaleString("en-US")}</span>
      <span ref={ref} aria-hidden="true">
        {display.toLocaleString("en-US")}
      </span>
    </>
  );
}

const columnClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
};

export function CaseMetrics() {
  if (publishedMetrics.length === 0) return null;

  const columns = columnClasses[publishedMetrics.length] ?? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="bg-background py-16 md:py-20" aria-labelledby="metrics-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-t-2 border-ink pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Case ledger</p>
            <h2 id="metrics-title" className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our work, counted from our own case records.
            </h2>
          </div>
          {metricsAsOf && (
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Figures as of {metricsAsOf}
            </p>
          )}
        </div>

        <dl className={cn("mt-10 grid divide-y divide-border border border-border bg-card md:divide-x md:divide-y-0", columns)}>
          {publishedMetrics.map((metric, index) => (
            <div key={metric.id} className="flex flex-col p-6 md:p-8">
              <dt className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>{metric.label}</span>
                <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              </dt>
              <dd className="mt-6 text-5xl font-semibold tracking-tight text-foreground tabular-nums md:text-6xl">
                {metric.prefix}
                <CountUp value={metric.value as number} />
                {metric.suffix}
              </dd>
              <dd className="mt-3 text-sm text-muted-foreground">{metric.period}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground">How we count</p>
          <ul className="mt-2 space-y-1">
            {publishedMetrics.map((metric) => (
              <li key={metric.id}>
                <span className="font-medium text-foreground">{metric.label}:</span> {metric.source}
              </li>
            ))}
          </ul>
          <p className="mt-2">
            Past outcomes do not predict future results. Blockchain tracing documents where funds moved; it does not guarantee recovery.
          </p>
        </div>
      </div>
    </section>
  );
}