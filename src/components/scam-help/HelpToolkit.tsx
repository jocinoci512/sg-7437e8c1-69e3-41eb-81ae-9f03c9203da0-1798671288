import { ExternalLink } from "lucide-react";
import { SOURCES, type ScamSource } from "@/data/sources";

interface ToolGroup {
  label: string;
  description: string;
  links: ScamSource[];
}

const toolGroups: ToolGroup[] = [
  { label: "Website scam checker", description: "See whether Google has already flagged a site as unsafe.", links: [SOURCES.safeBrowsing] },
  { label: "Scam link checker", description: "Scan a suspicious link against dozens of security engines without opening it.", links: [SOURCES.virustotal] },
  { label: "Broker and firm checks", description: "Confirm an investment firm or adviser is registered before you deposit.", links: [SOURCES.brokercheck, SOURCES.fca] },
  { label: "Report a scam", description: "Official scam reporting channels in the US, UK and Canada.", links: [SOURCES.ic3, SOURCES.ftcReport, SOURCES.ukReportFraud, SOURCES.cafc] },
];

const stats = [
  { value: "$16.6B", label: "Losses reported to the FBI's IC3 in 2024, across 859,532 complaints.", source: SOURCES.ic3Report2024 },
  { value: "$12.5B", label: "Fraud losses consumers reported to the FTC in 2024.", source: SOURCES.ftcData2024 },
];

function SourceLink({ source }: { source: ScamSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-start gap-1.5 text-sm text-foreground underline-offset-4 hover:text-primary hover:underline"
    >
      <span className="font-mono text-xs uppercase tracking-wider text-primary">{source.outlet}</span>
      <span>{source.title}</span>
      <ExternalLink aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground group-hover:text-primary" />
    </a>
  );
}

export function HelpToolkit() {
  return (
    <section aria-labelledby="toolkit-title" className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Scam detection tools</p>
          <h2 id="toolkit-title" className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Scam checker toolkit</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Free, independent tools for checking a website, a link or a firm. No scam checker catches everything: these tools only know about sites someone has already reported, so a clean result is not a guarantee.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {toolGroups.map((group) => (
              <li key={group.label} className="grid gap-3 py-5 md:grid-cols-[200px_1fr]">
                <h3 className="font-semibold text-foreground">{group.label}</h3>
                <div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {group.links.map((link) => (
                      <SourceLink key={link.url} source={link} />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-labelledby="stats-title" className="self-start bg-ink p-8 text-ink-foreground">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-foreground/60">Reported, not estimated</p>
          <h2 id="stats-title" className="mt-3 text-2xl font-semibold tracking-tight">Online scam statistics</h2>
          <dl className="mt-6 space-y-6">
            {stats.map((stat) => (
              <div key={stat.value} className="border-t border-ink-foreground/15 pt-5">
                <dt className="font-mono text-4xl font-semibold tabular-nums">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-foreground/80">{stat.label}</dd>
                <dd className="mt-2">
                  <a
                    href={stat.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink-foreground/70 underline-offset-4 hover:text-ink-foreground hover:underline"
                  >
                    Source: {stat.source.outlet}
                    <ExternalLink aria-hidden="true" className="h-3 w-3" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-ink-foreground/60">
            These are reported losses only. Many victims of financial crime and cybercrime never file a report.
          </p>
        </aside>
      </div>
    </section>
  );
}