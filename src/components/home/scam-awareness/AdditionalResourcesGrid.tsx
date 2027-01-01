import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

interface ResourceLink {
  label: string;
  href: string;
}

const resourceLinks: ResourceLink[] = [
  { label: "Scam prevention checklists", href: "/scam-help" },
  { label: "Digital evidence preservation", href: "/report-scam" },
  { label: "Online account security", href: "/glossary" },
  { label: "Cryptocurrency wallet protection", href: "/scam-types/wallet-drainers-seed-phrase-phishing" },
  { label: "Financial fraud terminology", href: "/glossary" },
  { label: "Protecting older relatives from scams", href: "/scam-help" },
  { label: "Recognizing fraudulent websites", href: "/scam-types/telegram-whatsapp-social-media" },
  { label: "Avoiding recovery scams", href: "/scam-types/recovery-scams-advance-fee" },
];

export function AdditionalResourcesGrid() {
  return (
    <section id="additional-resources" aria-labelledby="additional-resources-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <BookOpen aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Keep learning</p>
          <h3 id="additional-resources-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            More Educational Resources
          </h3>
        </div>
      </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {resourceLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group flex items-center justify-between border border-border bg-background p-3 text-sm text-foreground transition-colors hover:border-primary/60"
            >
              {link.label}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}