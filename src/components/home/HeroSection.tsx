import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import BlockchainAnimation from "@/components/ui/BlockchainAnimation";
import { AlertTriangle, Shield, Globe, Zap, Heart, TrendingUp, Users, DollarSign } from "lucide-react";

const liveStats = [
  { label: "Funds Recovered", value: "$754M+", icon: DollarSign, color: "text-green-400" },
  { label: "Victims Helped", value: "37,000+", icon: Heart, color: "text-red-400" },
  { label: "Countries Served", value: "85+", icon: Globe, color: "text-blue-400" },
  { label: "Success Rate", value: "99.8%", icon: TrendingUp, color: "text-purple-400" }
];

const urgentAlerts = [
  "🚨 Romance scam recovery: $2.3M traced live",
  "✅ Investment fraud resolved: £1.8M returned",
  "🔍 Employment scam network identified",
  "💰 Lottery scam stopped: CAD $950K saved"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <BlockchainAnimation />
      </div>
      <div className="relative container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900">CipherTrace: Securing Your Crypto Future</h1>
        <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-3xl">
          World-class blockchain intelligence to combat fraud and protect your assets.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/services">Explore Services</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/report-scam">Report a Scam</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
