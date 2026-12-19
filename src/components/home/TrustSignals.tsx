import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Globe, Users, Award, MapPin, Zap } from "lucide-react";
import { CONTACT_INFO, getTelUrl } from "@/lib/contactConfig";

const trustPillars = [
  {
    icon: Globe,
    label: "Broad Blockchain Coverage",
    description: "Analysis across major public blockchains and tokens",
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    icon: Users,
    label: "Dedicated Case Teams",
    description: "Blockchain forensics specialists on every case",
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    icon: Shield,
    label: "Confidential Process",
    description: "Your case details are kept private",
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    icon: Zap,
    label: "No Recovery, No Fee",
    description: "You only pay if funds are recovered",
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  }
];

const certifications = [
  { name: "SOC 2 Type II Certified", icon: "security", description: "Highest security standards" },
  { name: "ISO 27001 Compliant", icon: "shield", description: "International security certification" },
  { name: "GDPR Compliant", icon: "eu", description: "European data protection" },
  { name: "24/7 Monitoring", icon: "clock", description: "Round-the-clock case tracking" }
];

const globalPresence = [
  {
    region: "North America",
    countries: ["United States", "Canada"],
    highlight: "North America Operations"
  },
  {
    region: "Europe",
    countries: ["United Kingdom", "Germany", "France", "Spain"],
    highlight: "Europe Operations"
  },
  {
    region: "Asia-Pacific",
    countries: ["Japan", "Australia", "Singapore"],
    highlight: "Regional Hub Tokyo"
  },
  {
    region: "Latin America",
    countries: ["Brazil", "Mexico", "Argentina"],
    highlight: "Growing Presence"
  }
];

export default function TrustSignals() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-gradient-to-r from-blue-100 to-green-100 text-blue-700 border-0">
            Blockchain Intelligence & Cryptocurrency Recovery
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 bg-clip-text text-transparent mb-6">
            Trusted Blockchain Forensics Partner
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Cipher Trace provides blockchain intelligence and cryptocurrency recovery support for individuals and businesses navigating crypto-related fraud.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustPillars.map((pillar, index) => (
            <Card key={index} className="text-center p-6 shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-blue-300">
              <CardContent className="p-0">
                <div className={`${pillar.bgColor} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <pillar.icon className={`h-8 w-8 ${pillar.color}`} />
                </div>
                <div className="text-sm font-semibold text-slate-900 mb-2">
                  {pillar.label}
                </div>
                <div className="text-xs text-slate-600">
                  {pillar.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-8 flex items-center justify-center">
            <MapPin className="h-6 w-6 text-blue-600 mr-2" />
            Global Operations
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {globalPresence.map((region, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500">
                <CardContent className="p-0">
                  <Badge variant="outline" className="mb-3 bg-blue-50 text-blue-700 border-blue-200">
                    {region.highlight}
                  </Badge>
                  <h4 className="font-bold text-slate-900 mb-3">{region.region}</h4>
                  <div className="space-y-2">
                    {region.countries.map((country, idx) => (
                      <div key={idx} className="text-sm text-slate-600">{country}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-white to-blue-50 rounded-2xl p-8 shadow-lg border-2 border-blue-100">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <Award className="h-7 w-7 text-blue-600 mr-3" />
                Enterprise Security & Compliance
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center bg-white rounded-lg p-4 shadow-sm border">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 mb-1">{cert.name}</div>
                      <div className="text-xs text-slate-600">{cert.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-8 py-4 rounded-xl font-bold text-2xl mb-3 shadow-lg">
                24/7
              </div>
              <Badge variant="outline" className="mb-3 bg-green-50 text-green-700 border-green-200">
                Global Support
              </Badge>
              <div className="text-sm text-slate-600 mb-2">
                Always available when you need us
              </div>
              <div className="text-xs text-slate-500">
                Dedicated blockchain forensics team
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-red-600 via-red-700 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
            <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-4 animate-pulse" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              24/7 Emergency Scam Recovery Hotline
            </h3>
            <p className="text-red-100 mb-6 max-w-3xl mx-auto">
              Don't wait - every moment counts in scam recovery. Our blockchain experts are ready to help trace your stolen funds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <a href={getTelUrl()} className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold hover:bg-red-50 transition-colors shadow-lg text-lg">
                Call {CONTACT_INFO.phoneDisplay}
              </a>
              <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Free Consultation
              </a>
            </div>
            <div className="text-sm text-red-200">
              Confidential - No recovery, no fee
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}