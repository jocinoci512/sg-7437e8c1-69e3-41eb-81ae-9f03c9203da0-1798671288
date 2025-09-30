import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-slate-900 text-lg">CipherTrace</Link>
        <nav className="hidden md:flex items-center gap-6 text-slate-700">
          <Link href="/about" className="hover:text-slate-900">About</Link>
          <Link href="/services" className="hover:text-slate-900">Services</Link>
          <Link href="/how-we-help-individuals" className="hover:text-slate-900">How We Help</Link>
          <Link href="/resources" className="hover:text-slate-900">Resources</Link>
          <Link href="/contact" className="hover:text-slate-900">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/report-scam" className="px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 text-sm">Report a Scam</Link>
          <Link href="/services" className="px-3 py-2 rounded-md border border-slate-300 hover:bg-slate-50 text-sm">Explore Services</Link>
        </div>
      </div>
    </header>
  );
}
