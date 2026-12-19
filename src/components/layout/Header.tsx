import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  FileQuestion,
  FileText,
  HelpCircle,
  Home,
  Info,
  Library,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Shield,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { getWhatsAppUrl } from "@/lib/contactConfig";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/scam-types", label: "Scam types" },
  { href: "/blog", label: "Guides" },
  { href: "/glossary", label: "Glossary" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface MobileLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

const MOBILE_SECTIONS: { title: string; links: MobileLink[] }[] = [
  {
    title: "Get help",
    links: [
      { href: "/report-scam", label: "Report a scam", icon: ShieldAlert },
      { href: "/how-we-help-individuals", label: "Help for individuals", icon: Shield },
      { href: "/track-case", label: "Track a case", icon: Search },
      { href: "/contact", label: "Contact", icon: Phone },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/blog", label: "Security guides", icon: BookOpen },
      { href: "/scam-types", label: "Scam types", icon: FileText },
      { href: "/glossary", label: "Glossary", icon: Library },
      { href: "/resources", label: "Resources", icon: FileQuestion },
      { href: "/faq", label: "FAQ", icon: HelpCircle },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "Home", icon: Home },
      { href: "/services", label: "Business services", icon: Briefcase },
      { href: "/about", label: "About", icon: Info },
      { href: "/case-studies", label: "Case studies", icon: FileText },
    ],
  },
];

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = getWhatsAppUrl("Hello, I need help with a crypto fraud case.");

  const isActive = (href: string) =>
    href === "/" ? router.pathname === "/" : router.pathname === href || router.pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Cipher Trace home">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center bg-ink font-mono text-[11px] font-semibold text-white transition-colors group-hover:bg-primary">
            CT
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">Cipher Trace</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-[17px] h-0.5 bg-primary transition-opacity",
                    active ? "opacity-100" : "opacity-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden max-w-xs flex-1 md:flex">
          <HeaderSearch />
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button asChild size="sm" variant="outline" className="rounded-sm border-border text-foreground hover:bg-muted">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" className="mr-1.5 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild size="sm" className="rounded-sm bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
            <Link href="/report-scam">Report a scam</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] overflow-y-auto sm:w-[380px]">
              <div className="flex h-full flex-col">
                <SheetTitle className="flex items-center gap-2.5 border-b border-border pb-4 text-base font-semibold">
                  <span aria-hidden="true" className="grid h-7 w-7 place-items-center bg-ink font-mono text-[11px] font-semibold text-white">
                    CT
                  </span>
                  Cipher Trace
                </SheetTitle>

                <div className="mt-5 md:hidden">
                  <HeaderSearch compact onNavigate={() => setMobileMenuOpen(false)} />
                </div>

                <nav aria-label="Mobile" className="mt-6 flex-1 space-y-7">
                  {MOBILE_SECTIONS.map((section) => (
                    <div key={section.title}>
                      <p className="px-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{section.title}</p>
                      <ul className="mt-2 space-y-0.5">
                        {section.links.map((link) => {
                          const active = isActive(link.href);
                          return (
                            <li key={`${section.title}-${link.href}`}>
                              <Link
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors",
                                  active ? "bg-accent font-medium text-primary" : "text-foreground hover:bg-muted"
                                )}
                              >
                                <link.icon aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                                {link.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>

                <div className="mt-8 space-y-2 border-t border-border pt-4">
                  <Button asChild className="h-11 w-full rounded-sm bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                    <Link href="/report-scam" onClick={() => setMobileMenuOpen(false)}>
                      Report a scam
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 w-full rounded-sm border-border">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                      <MessageCircle aria-hidden="true" className="mr-2 h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}