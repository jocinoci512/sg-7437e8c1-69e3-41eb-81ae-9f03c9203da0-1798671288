import { KeyRound, Landmark, Lock, Scale, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Badge {
  code: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const badges: Badge[] = [
  {
    code: "C-01",
    icon: KeyRound,
    title: "We never ask for your keys",
    description: "No request for seed phrases, private keys, passwords or one-time codes — ever, on any channel.",
  },
  {
    code: "C-02",
    icon: Lock,
    title: "Encrypted connection",
    description: "Every page and form on this site is served over HTTPS, so what you submit is encrypted in transit.",
  },
  {
    code: "C-03",
    icon: ShieldCheck,
    title: "Restricted case records",
    description: "Reports are stored with database access rules, so submitted case details are not publicly readable.",
  },
  {
    code: "C-04",
    icon: Scale,
    title: "No recovery guarantees",
    description: "Tracing shows where funds moved. We will not promise their return, and neither should anyone else.",
  },
  {
    code: "C-05",
    icon: Landmark,
    title: "Official reporting first",
    description: "We point you to the right authority — IC3, the FTC, Report Fraud or your local police.",
  },
];

export function TrustBadges() {
  return (
    <section className="border-t border-border bg-muted/60" aria-labelledby="conduct-title">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Security &amp; conduct</p>
            <h2 id="conduct-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Commitments you can hold us to.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Be cautious of any service — including ours — that promises guaranteed recovery or asks for an upfront fee to &ldquo;release&rdquo; funds.
          </p>
        </div>

        <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge, index) => (
            <li
              key={badge.code}
              className={`group flex flex-col gap-4 bg-card p-6 transition-colors hover:bg-accent/60 ${
                index === badges.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-primary/30 bg-primary/5 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <badge.icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground tabular-nums">{badge.code}</span>
              </div>
              <h3 className="text-base font-semibold text-card-foreground">{badge.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{badge.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}