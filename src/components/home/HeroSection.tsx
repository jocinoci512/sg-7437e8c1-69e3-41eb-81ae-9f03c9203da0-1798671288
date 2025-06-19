
import { Button } from "@/components/ui/button";
import Link from "next/link";
import BlockchainAnimation from "@/components/ui/BlockchainAnimation";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <BlockchainAnimation />
      
      <div className="relative container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            CipherTrace: Securing Your{" "}
            <span className="text-blue-400">Crypto Future</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
            World-class blockchain intelligence to combat fraud and protect your assets.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-transparent border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3">
              <Link href="/contact">Report a Scam</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
