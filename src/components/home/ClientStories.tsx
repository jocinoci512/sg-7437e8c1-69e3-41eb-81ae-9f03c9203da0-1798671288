import { useState } from "react";
import { MapPin, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ClientVideo {
  id: string;
  vimeo_id: string;
  title: string;
  scam_type: string | null;
  country: string | null;
  country_code: string | null;
  description: string | null;
}

export interface CountryHelped {
  id: string;
  country: string;
  country_code: string;
  focus: string | null;
}

interface ClientStoriesProps {
  videos?: ClientVideo[];
  countries?: CountryHelped[];
}

const flagFor = (code: string | null) =>
  code && /^[A-Z]{2}$/.test(code)
    ? String.fromCodePoint(...code.split("").map((c) => 127397 + c.charCodeAt(0)))
    : "";

export function ClientStories({ videos = [], countries = [] }: ClientStoriesProps) {
  const [activeId, setActiveId] = useState<string | null>(videos[0]?.id ?? null);
  const [playing, setPlaying] = useState(false);

  if (videos.length === 0 && countries.length === 0) return null;

  const active = videos.find((v) => v.id === activeId) ?? videos[0];

  const selectVideo = (id: string) => {
    setActiveId(id);
    setPlaying(true);
  };

  return (
    <section className="border-y border-border bg-background" aria-labelledby="client-stories-title">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Client stories</p>
          <h2 id="client-stories-title" className="mt-4 text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            In their own words
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Clients describing what happened to them, how the scam unfolded, and what working through their case was like.
          </p>
        </div>

        {active && (
          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-[1.6fr_1fr]">
            <div className="bg-ink">
              <div className="relative aspect-video w-full">
                {playing ? (
                  <iframe
                    key={active.vimeo_id}
                    src={`https://player.vimeo.com/video/${active.vimeo_id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`}
                    title={active.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-5 text-ink-foreground focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
                    aria-label={`Play video: ${active.title}`}
                  >
                    <span aria-hidden="true" className="ledger-grid absolute inset-0 opacity-60" />
                    <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-110">
                      <Play aria-hidden="true" className="ml-1 h-8 w-8 fill-current" />
                    </span>
                    <span className="relative px-6 text-center">
                      <span className="block font-mono text-xs uppercase tracking-[0.25em] text-blue-200">
                        {[active.scam_type, active.country].filter(Boolean).join(" · ")}
                      </span>
                      <span className="mt-2 block text-xl font-semibold md:text-2xl">{active.title}</span>
                    </span>
                  </button>
                )}
              </div>
            </div>

            <ol className="flex flex-col bg-card" aria-label="Client videos">
              {videos.map((video, index) => {
                const isActive = video.id === active.id;
                return (
                  <li key={video.id} className="border-b border-border last:border-b-0">
                    <button
                      type="button"
                      onClick={() => selectVideo(video.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
                        isActive && "bg-accent"
                      )}
                    >
                      <span className={cn("mt-0.5 font-mono text-xs tabular-nums", isActive ? "text-primary" : "text-muted-foreground")}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug text-foreground">{video.title}</span>
                        <span className="mt-1 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                          {flagFor(video.country_code)} {[video.country, video.scam_type].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                      {isActive && playing && (
                        <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                          Playing
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {countries.length > 0 && (
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-foreground pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Case origins</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Countries we have helped</h3>
              </div>
              <p className="font-mono text-sm tabular-nums text-muted-foreground">
                <span className="text-2xl font-semibold text-foreground">{countries.length}</span> {countries.length === 1 ? "country" : "countries"}
              </p>
            </div>
            <ul className="grid gap-px border-x border-b border-border bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {countries.map((country, index) => (
                <li
                  key={country.id}
                  className="group flex items-start gap-4 bg-card px-5 py-5 transition-colors hover:bg-accent animate-in fade-in slide-in-from-bottom-2 fill-mode-both"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span aria-hidden="true" className="text-3xl leading-none">{flagFor(country.country_code)}</span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                      <MapPin aria-hidden="true" className="h-3 w-3" />
                      {country.country_code}
                    </span>
                    <span className="mt-1 block font-semibold text-foreground">{country.country}</span>
                    {country.focus && <span className="mt-0.5 block text-sm text-muted-foreground">{country.focus}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}