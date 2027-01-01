import { useMemo, useState } from "react";
import { Globe2, ExternalLink, Search } from "lucide-react";
import { globalReportingDirectory } from "@/data/globalReportingDirectory";

export function GlobalReportingDirectory() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return globalReportingDirectory;
    return globalReportingDirectory.filter((c) => c.country.toLowerCase().includes(q));
  }, [query]);

  return (
    <section id="global-reporting-directory" aria-labelledby="global-directory-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <Globe2 aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Report officially</p>
          <h3 id="global-directory-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            Global Fraud Reporting Directory
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Official government and regulator reporting resources by country. These organizations are
            independent public bodies, not Cipher Trace partners, and no information is sent to us when you
            use these links.
          </p>
        </div>
      </div>

      <div className="relative mt-6 max-w-sm">
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for your country"
          aria-label="Search for your country"
          className="w-full border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((resource) => (
          <li key={resource.code} className="border border-border bg-background p-3">
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex items-start justify-between gap-2 text-sm"
            >
              <span>
                <span className="block font-semibold text-foreground">{resource.country}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{resource.agency}</span>
              </span>
              <ExternalLink aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
            </a>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="col-span-full text-sm text-muted-foreground">
            No match found. Try your country's financial regulator or the resource above for other countries.
          </li>
        )}
      </ul>
    </section>
  );
}