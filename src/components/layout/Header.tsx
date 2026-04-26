import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-slate-900 text-lg hover:text-blue-600 transition-colors">
          CipherTrace
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-slate-700">
          <Link href="/about" className="hover:text-slate-900 transition-colors">About</Link>
          <Link href="/services" className="hover:text-slate-900 transition-colors">Services</Link>
          <Link href="/how-we-help-individuals" className="hover:text-slate-900 transition-colors">How We Help</Link>
          <Link href="/reviews" className="hover:text-slate-900 transition-colors font-medium">Reviews</Link>
          <Link href="/resources" className="hover:text-slate-900 transition-colors">Resources</Link>
          <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/report-scam">Report a Scam</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
