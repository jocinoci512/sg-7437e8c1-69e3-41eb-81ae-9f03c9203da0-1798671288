import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Globe, Users, TrendingUp, Award, CheckCircle } from "lucide-react";

const trustMetrics = [
  {
    icon: Globe,
    number: "900+",
    label: "Cryptocurrencies Tracked",
    description: "Comprehensive coverage across all major blockchains"
  },
  {
    icon: Users,
    number: "500+",
    label: "Global Clients",
    description: "Trusted by organizations worldwide"
  },
  {
    icon: Shield,
    number: "$2.8B+",
    label: "Assets Recovered",
    description: "Successfully traced and recovered stolen funds"
  },
  {
    icon: TrendingUp,
    number: "99.9%",
    label: "Uptime Reliability",
    description: "Enterprise-grade infrastructure"
  }
];

const certifications = [
  "SOC 2 Type II Certified",
  "ISO 27001 Compliant",
  "GDPR Compliant",
  "Mastercard Acquired 2021"
];

const regions = [
  { flag: "🇺🇸", name: "United States", clients: "200+" },
  { flag: "🇬🇧", name: "United Kingdom", clients: "85+" },
  { flag: "🇩🇪", name: "Germany", clients: "65+" },
  { flag: "🇪🇸", name: "Spain", clients: "45+" },
  { flag: "🇯🇵", name: "Japan", clients: "40+" },
  { flag: "🇨🇦", name: "Canada", clients: "35+" },
  { flag: "🇫🇷", name: "France", clients: "30+" },
  { flag: "🇦🇺", name: "Australia", clients: "25+" }
];

export default function TrustSignals() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Global Presence */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700">
            Global Leader
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Trusted by Organizations in 50+ Countries
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From Silicon Valley startups to European banks, CipherTrace protects the global crypto economy
          </p>
        </div>

        {/* Regional Presence */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">
          {regions.map((region, index) => (
            <Card key={index} className="text-center p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="text-2xl mb-2">{region.flag}</div>
                <div className="text-xs font-semibold text-slate-900 mb-1">{region.name}</div>
                <div className="text-xs text-blue-600 font-medium">{region.clients} clients</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {trustMetrics.map((metric, index) => (
            <Card key={index} className="text-center p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <metric.icon className="h-10 w-10 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  {metric.number}
                </div>
                <div className="text-sm font-semibold text-slate-900 mb-2">
                  {metric.label}
                </div>
                <div className="text-xs text-slate-600">
                  {metric.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications and Mastercard */}
        <div className="bg-white rounded-xl p-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Award className="h-6 w-6 text-blue-600 mr-2" />
                Enterprise Security & Compliance
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center text-sm text-slate-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {cert}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg font-bold text-lg mb-2">
                Mastercard
              </div>
              <div className="text-sm text-slate-600">
                Acquired 2021
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Part of the Mastercard family
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
