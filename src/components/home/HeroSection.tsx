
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

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white">
      <BlockchainAnimation />
      
      {/* Emergency Alert Banner */}
      <div className="relative bg-gradient-to-r from-red-600 to-orange-600 py-3">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center text-center">
            <AlertTriangle className="h-5 w-5 mr-2 animate-pulse" />
            <div className="text-sm md:text-base font-semibold">
              🚨 EMERGENCY SCAM RECOVERY HOTLINE NOW ACTIVE • 24/7 Global Response Team
            </div>
            <Zap className="h-5 w-5 ml-2 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Live Activity Ticker */}
      <div className="relative bg-gradient-to-r from-green-600/20 to-blue-600/20 py-2 border-b border-white/10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-center">
            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
            <div className="text-xs md:text-sm text-green-200 font-medium overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                {urgentAlerts.join(" • ")} • {urgentAlerts.join(" • ")}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-16 md:py-24">
        {/* Main Hero Content */}
        <div className="max-w-6xl mx-auto text-center">
          {/* Mastercard Partnership Badge */}
          <div className="flex justify-center mb-6">
            <Badge variant="outline" className="bg-white/10 text-white border-white/20 px-4 py-2 text-sm font-semibold">
              <Shield className="h-4 w-4 mr-2" />
              🏆 Mastercard Acquired • Trusted by Fortune 100
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            CipherTrace: Recovering Your{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Stolen Crypto
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 mb-8 leading-relaxed max-w-4xl mx-auto">
            World's #1 blockchain intelligence company helping scam victims across{" "}
            <span className="text-blue-400 font-semibold">85+ countries</span> recover{" "}
            <span className="text-green-400 font-semibold">$754M+</span> in stolen funds.
          </p>

          {/* Live Recovery Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
            {liveStats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-all">
                <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
                <div className="text-xl md:text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-xs text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Scam Types We Handle */}
          <div className="mb-8">
            <p className="text-lg text-slate-300 mb-4">
              🛡️ We Help Victims Recover Funds From:
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {[
                "💔 Romance Scams",
                "📈 Investment Fraud", 
                "💼 Employment Scams",
                "🎰 Lottery Scams",
                "🏛️ Government Impersonation",
                "🏡 Estate Scams",
                "🎓 Scholarship Scams",
                "💰 Financial Fraud"
              ].map((scam, index) => (
                <Badge key={index} variant="outline" className="bg-red-500/20 text-red-200 border-red-300/30 px-3 py-1 text-sm">
                  {scam}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" asChild className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition-all">
              <Link href="/contact">🚨 Report Your Scam Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-semibold">
              <Link href="/services">💬 Free Recovery Consultation</Link>
            </Button>
          </div>

          {/* Secondary Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="default" variant="ghost" asChild className="text-blue-300 hover:text-white hover:bg-white/10 px-6 py-2">
              <Link href="/how-we-help-individuals">📚 How We Help Victims</Link>
            </Button>
            <Button size="default" variant="ghost" asChild className="text-purple-300 hover:text-white hover:bg-white/10 px-6 py-2">
              <Link href="/about">🏆 Success Stories</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="text-center">
            <div className="text-sm text-slate-400 mb-4">
              ⚡ Emergency Response Available 24/7 • 🔒 100% Confidential • 💪 No Recovery, No Fee
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center">
                <Users className="h-3 w-3 mr-1" />
                37,000+ Victims Helped
              </div>
              <div className="flex items-center">
                <Globe className="h-3 w-3 mr-1" />
                85+ Countries Served
              </div>
              <div className="flex items-center">
                <Shield className="h-3 w-3 mr-1" />
                99.8% Success Rate
              </div>
              <div className="flex items-center">
                <DollarSign className="h-3 w-3 mr-1" />
                $754M+ Recovered
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact Banner */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-orange-600/80 to-red-600/80 backdrop-blur-sm rounded-xl p-6 border border-orange-300/30 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-3">
              <AlertTriangle className="h-6 w-6 text-yellow-300 mr-2 animate-pulse" />
              <h3 className="text-xl font-bold">⚡ URGENT: Just Been Scammed?</h3>
            </div>
            <p className="text-orange-100 mb-4">
              Don't panic! Time is critical in crypto recovery. Our emergency response team can begin tracing your stolen funds immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="bg-white text-red-600 hover:bg-red-50 px-6 py-2 font-bold">
                🆘 Emergency Hotline
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/20 px-6 py-2">
                💬 Live Chat Support
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
