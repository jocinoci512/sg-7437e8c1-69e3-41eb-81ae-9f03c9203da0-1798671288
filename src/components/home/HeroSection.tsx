import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import BlockchainAnimation from "@/components/ui/BlockchainAnimation";
import { Shield, Globe, Lock, Search } from "lucide-react";

const trustPoints = [
  { label: "Confidential Consultations", icon: Lock },
  { label: "Blockchain Forensics Experts", icon: Search },
  { label: "Global Case Experience", icon: Globe },
  { label: "No Recovery, No Fee", icon: Shield }
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 min-h-[600px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-parallax"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-slate-900/85 to-blue-950/90" />
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <BlockchainAnimation />
      </div>

      <div className="relative container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20 z-10">
        <div className="max-w-4xl">
          <Badge className="mb-6 bg-blue-500/20 text-blue-100 border-blue-400/30 backdrop-blur-sm">
            <Shield className="h-4 w-4 mr-2" />
            Blockchain Intelligence - Fraud Recovery Specialists
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Cipher Trace: Securing Your Crypto Future
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl leading-relaxed">
            World-class blockchain intelligence to combat fraud and protect your assets.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 flex flex-col items-start">
                  <Icon className="h-5 w-5 text-blue-300 mb-2" />
                  <div className="text-sm font-semibold text-white">{point.label}</div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/50">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
              <Link href="/report-scam">Report Fraud Case</Link>
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-parallax {
          animation: slowPan 20s ease-in-out infinite alternate;
        }

        @keyframes slowPan {
          0% {
            transform: scale(1.05) translateX(0);
          }
          100% {
            transform: scale(1.05) translateX(-20px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-parallax {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}