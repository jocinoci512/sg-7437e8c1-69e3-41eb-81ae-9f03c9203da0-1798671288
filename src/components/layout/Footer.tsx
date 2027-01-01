import Link from "next/link";
import { Mail, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { CONTACT_INFO, getWhatsAppUrl, getTelUrl } from "@/lib/contactConfig";

const linkGroups = [
  {
    title: "Get help",
    links: [
      { href: "/report-scam", label: "Report a scam" },
      { href: "/track-case", label: "Track a case" },
      { href: "/how-we-help-individuals", label: "Help for individuals" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/scam-help", label: "Scam help & checks" },
      { href: "/blog", label: "Security guides" },
      { href: "/scam-types", label: "Scam types" },
      { href: "/glossary", label: "Glossary" },
      { href: "/resources", label: "Resources" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/services", label: "Business services" },
      { href: "/about", label: "About" },
      { href: "/case-studies", label: "Case studies" },
    ],
  },
];

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl("Hello, I need help with crypto security.");
  const telUrl = getTelUrl();

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="text-xl font-semibold tracking-tight text-white">
              Cipher Trace
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Blockchain tracing, scam reporting support and fraud education for people and businesses.
            </p>
            <p className="mt-6 flex max-w-xs items-start gap-2 border-l-2 border-signal pl-3 text-xs leading-relaxed text-slate-300">
              <ShieldAlert aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" />
              We will never ask for your seed phrase, private keys or an upfront recovery fee.
            </p>
          </div>

          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-400">{group.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Talk to us</h2>
            <a href={telUrl} className="mt-4 block font-mono text-lg font-medium text-white transition-colors hover:text-blue-200">
              {CONTACT_INFO.phoneDisplay}
            </a>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={telUrl} className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call
                </a>
              </li>
              <li>
                <a href="mailto:support@cipherstracers.com" className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  support@cipherstracers.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Cipher Trace, a Mastercard Company. Blockchain tracing does not guarantee the recovery of funds.</p>
          <Link href="/admin" className="transition-colors hover:text-slate-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}