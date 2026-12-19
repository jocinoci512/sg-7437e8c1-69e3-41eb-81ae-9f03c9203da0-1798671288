import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export interface ScamAlert {
  id: string;
  title: string;
  summary: string;
  severity: string;
  category: string | null;
  source_name: string | null;
  source_url: string | null;
  published_at: string;
}

interface ScamAlertFeedProps {
  initialAlerts?: ScamAlert[];
}

const FEED_LIMIT = 6;

const severityStyles: Record<string, string> = {
  critical: "border-signal/70 bg-signal/15 text-red-200",
  high: "border-amber-400/60 bg-amber-400/10 text-amber-200",
  advisory: "border-blue-300/50 bg-blue-300/10 text-blue-100",
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

const sortAlerts = (list: ScamAlert[]) =>
  [...list].sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()).slice(0, FEED_LIMIT);

export function ScamAlertFeed({ initialAlerts = [] }: ScamAlertFeedProps) {
  const [alerts, setAlerts] = useState<ScamAlert[]>(initialAlerts);
  const [freshIds, setFreshIds] = useState<string[]>([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let active = true;

    supabase
      .from("scam_alerts")
      .select("id, title, summary, severity, category, source_name, source_url, published_at")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .limit(FEED_LIMIT)
      .then(({ data }) => {
        if (active && data) setAlerts(data as ScamAlert[]);
      });

    const channel = supabase
      .channel("scam-alerts-feed")
      .on("postgres_changes", { event: "*", schema: "public", table: "scam_alerts" }, (payload) => {
        if (payload.eventType === "DELETE") {
          const removedId = (payload.old as { id?: string }).id;
          setAlerts((prev) => prev.filter((a) => a.id !== removedId));
          return;
        }
        const row = payload.new as ScamAlert & { is_published: boolean };
        setAlerts((prev) => {
          const rest = prev.filter((a) => a.id !== row.id);
          return row.is_published ? sortAlerts([row, ...rest]) : rest;
        });
        if (payload.eventType === "INSERT") setFreshIds((ids) => [...ids, row.id]);
      })
      .subscribe((status) => {
        if (active) setLive(status === "SUBSCRIBED");
      });

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  if (alerts.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="threat-wire-title">
      <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-8">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-blue-200">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />}
              <span className={cn("relative inline-flex h-2 w-2 rounded-full", live ? "bg-signal" : "bg-slate-500")} />
            </span>
            Threat wire {live ? "· live" : ""}
          </p>
          <h2 id="threat-wire-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Latest scam alerts
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">
            Warnings our team publishes as new scam patterns appear, each linked to the official or news source behind it. New alerts appear here without refreshing.
          </p>
          <Link
            href="/scam-help"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            Check a website or link
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ol className="divide-y divide-white/10 border-y border-white/10" aria-live="polite">
          {alerts.map((alert) => (
            <li
              key={alert.id}
              className={cn(
                "grid gap-3 py-6 md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-6",
                freshIds.includes(alert.id) && "animate-in fade-in slide-in-from-top-2 duration-500"
              )}
            >
              <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start">
                <time dateTime={alert.published_at} className="font-mono text-xs text-slate-400">
                  {formatDate(alert.published_at)}
                </time>
                <span
                  className={cn(
                    "border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest",
                    severityStyles[alert.severity] || severityStyles.advisory
                  )}
                >
                  {alert.severity}
                </span>
              </div>
              <div>
                {alert.category && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">{alert.category}</p>
                )}
                <h3 className="mt-1 text-lg font-semibold leading-snug text-white">{alert.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{alert.summary}</p>
                {alert.source_url && (
                  <a
                    href={alert.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-blue-200 underline-offset-4 hover:text-white hover:underline"
                  >
                    Source: {alert.source_name || "View source"}
                    <ExternalLink aria-hidden="true" className="h-3 w-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}