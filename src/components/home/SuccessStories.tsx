
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Shield, Users, Globe, CheckCircle, Award } from "lucide-react";

const successStories = [
  {
    icon: Shield,
    title: "Major Bank Fraud Prevention",
    location: "New York, USA 🇺🇸",
    amount: "$45M",
    description: "Prevented a sophisticated money laundering operation targeting cryptocurrency exchanges",
    impact: "Saved $45M in potential losses",
    color: "bg-green-500"
  },
  {
    icon: Users,
    title: "Law Enforcement Success",
    location: "London, UK 🇬🇧",
    amount: "200+",
    description: "Assisted Metropolitan Police in solving over 200 cryptocurrency fraud cases",
    impact: "200+ cases solved",
    color: "bg-blue-500"
  },
  {
    icon: TrendingUp,
    title: "Exchange Compliance",
    location: "Berlin, Germany 🇩🇪",
    amount: "89%",
    description: "Reduced fraud incidents by 89% for major European cryptocurrency exchange",
    impact: "89% fraud reduction",
    color: "bg-purple-500"
  },
  {
    icon: Globe,
    title: "Global Investigation",
    location: "Multiple Countries 🌍",
    amount: "$2.8B",
    description: "Traced and recovered stolen assets across 15 countries in coordinated effort",
    impact: "$2.8B assets recovered",
    color: "bg-orange-500"
  }
];

const liveStats = [
  { label: "Active Investigations", value: "1,247", trend: "+12%" },
  { label: "Threats Blocked Today", value: "8,934", trend: "+5%" },
  { label: "Assets Secured", value: "$156M", trend: "+18%" },
  { label: "Countries Protected", value: "52", trend: "+2%" }
];

export default function SuccessStories() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-slate-100">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-green-100 text-green-700">
            Real Impact
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Success Stories from Around the World
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how CipherTrace has helped organizations across the US, UK, Germany, and beyond protect billions in cryptocurrency assets and solve complex financial crimes.
          </p>
        </div>

        {/* Live Stats Dashboard */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16 border-l-4 border-l-blue-500">
          <div className="flex items-center mb-6">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
            <h3 className="text-xl font-bold text-slate-900">Live Protection Dashboard</h3>
            <Badge variant="outline" className="ml-3 bg-green-50 text-green-700 border-green-200">
              Real-time
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {liveStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 mb-2">{stat.label}</div>
                <div className="text-xs text-green-600 font-medium flex items-center justify-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.trend}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {successStories.map((story, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 overflow-hidden">
              <CardContent className="p-0">
                <div className={`${story.color} p-4 text-white`}>
                  <div className="flex items-center justify-between">
                    <story.icon className="h-8 w-8" />
                    <div className="text-right">
                      <div className="text-2xl font-bold">{story.amount}</div>
                      <div className="text-sm opacity-90">{story.impact}</div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-900">{story.title}</h3>
                    <div className="text-sm text-slate-500">{story.location}</div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{story.description}</p>
                  <div className="mt-4 pt-4 border-t">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified Success
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Global Recognition */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-2xl p-8 text-white text-center">
          <Award className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">
            Recognized Worldwide for Excellence
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            CipherTrace has been recognized by law enforcement agencies, financial institutions, and regulatory bodies across 50+ countries for our innovative approach to cryptocurrency intelligence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="bg-yellow-400 text-slate-900 px-4 py-2">
              🏆 Fintech Innovation Award 2023
            </Badge>
            <Badge variant="secondary" className="bg-blue-400 text-white px-4 py-2">
              🛡️ Cybersecurity Excellence 2023
            </Badge>
            <Badge variant="secondary" className="bg-green-400 text-slate-900 px-4 py-2">
              ⭐ Top AML Solution Provider
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
