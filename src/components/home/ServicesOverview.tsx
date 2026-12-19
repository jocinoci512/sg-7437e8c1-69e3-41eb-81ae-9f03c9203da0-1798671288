import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
}

interface ServiceGroup {
  audience: string;
  title: string;
  href: string;
  linkLabel: string;
  dark: boolean;
  items: ServiceItem[];
}

const groups: ServiceGroup[] = [
  {
    audience: "For individuals",
    title: "Support after a crypto scam",
    href: "/how-we-help-individuals",
    linkLabel: "How we help individuals",
    dark: false,
    items: [
      {
        title: "Reporting guidance",
        description: "Help organising your evidence and identifying the right agencies and platforms to report to."
      },
      {
        title: "Fund path tracing",
        description: "A review of where your transactions went on the public blockchain after they left your wallet."
      },
      {
        title: "Account safety checks",
        description: "Practical steps to secure remaining wallets and exchange accounts and avoid follow-up scams."
      }
    ]
  },
  {
    audience: "For businesses",
    title: "Investigation and compliance support",
    href: "/services",
    linkLabel: "View business services",
    dark: true,
    items: [
      {
        title: "Transaction investigation",
        description: "Analysis of suspicious transfers, counterparties, and wallet exposure across public ledgers."
      },
      {
        title: "Incident response",
        description: "Prompt review of unexpected outflows after a breach, fraud event, or compromised account."
      },
      {
        title: "Compliance research",
        description: "Background research on wallets and counterparties to support internal AML reviews."
      }
    ]
  }
];

export default function ServicesOverview() {
  return (
    <section className="bg-background py-20 md:py-24" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">Services</p>
          <h2 id="services-title" className="mt-4 text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            Support for people and organisations affected by crypto fraud
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {groups.map((group) => {
            const mutedText = group.dark ? "text-slate-400" : "text-muted-foreground";
            return (
              <div
                key={group.audience}
                className={
                  "flex flex-col border p-8 md:p-10 " +
                  (group.dark ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card text-card-foreground shadow-sm")
                }
              >
                <p className={"font-mono text-xs uppercase tracking-[0.2em] " + (group.dark ? "text-blue-200" : "text-primary")}>
                  {group.audience}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{group.title}</h3>

                <ul className={"mt-8 flex-1 divide-y border-y " + (group.dark ? "divide-white/10 border-white/10" : "divide-border border-border")}>
                  {group.items.map((item, index) => (
                    <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-2 py-5">
                      <span className={"font-mono text-sm tabular-nums " + mutedText}>{"0" + (index + 1)}</span>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className={"mt-1 text-sm leading-relaxed " + mutedText}>{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <Link
                  href={group.href}
                  className={
                    "group mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 " +
                    (group.dark ? "text-white focus-visible:outline-white" : "text-primary focus-visible:outline-ring")
                  }
                >
                  {group.linkLabel}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}