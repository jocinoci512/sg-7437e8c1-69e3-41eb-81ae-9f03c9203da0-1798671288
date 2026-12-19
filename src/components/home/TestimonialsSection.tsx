import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, MapPin, CheckCircle, Heart, Shield } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Romance Scam Survivor",
    company: "Washington DC, USA",
    location: "Washington DC, USA",
    flag: "🇺🇸",
    rating: 5,
    text: "Cipher Trace helped trace my stolen Bitcoin worth $850,000 from a romance scam. I got my life savings back thanks to their incredible blockchain forensics. This technology is revolutionary!",
    highlight: "Recovered $850K from romance scam",
    scamType: "Romance Scam Recovery"
  },
  {
    name: "James W.",
    role: "Investment Fraud Survivor",
    company: "London, UK",
    location: "London, UK",
    flag: "🇬🇧",
    rating: 5,
    text: "Cipher Trace helped me recover funds after a fake investment scheme targeted me alongside hundreds of others. From fake investment platforms to impersonation scams - their tools are absolutely game-changing.",
    highlight: "Investment fraud case resolved",
    scamType: "Investment Scam Recovery"
  },
  {
    name: "Klaus W.",
    role: "Employment Scam Survivor",
    company: "Frankfurt, Germany",
    location: "Frankfurt, Germany",
    flag: "🇩🇪",
    rating: 5,
    text: "Absolutely incredible! Cipher Trace traced €2.3 million stolen in a sophisticated employment scam targeting job seekers like me. The precision of their blockchain analysis saved my family from financial ruin.",
    highlight: "€2.3M employment scam recovery",
    scamType: "Employment Scam Recovery"
  },
  {
    name: "Maria R.",
    role: "Lottery Scam Survivor",
    company: "Madrid, Spain",
    location: "Madrid, Spain",
    flag: "🇪🇸",
    rating: 5,
    text: "Cipher Trace is simply amazing! They helped recover funds from a lottery scam targeting elderly citizens like my mother. Their compassionate approach and technical excellence gave our family hope again.",
    highlight: "€1.7M lottery scam recovery",
    scamType: "Lottery Scam Recovery"
  },
  {
    name: "Hiroshi T.",
    role: "Scholarship Scam Survivor",
    company: "Tokyo, Japan",
    location: "Tokyo, Japan",
    flag: "🇯🇵",
    rating: 5,
    text: "Outstanding results! Cipher Trace traced funds stolen through a fake scholarship scam. Their advanced analytics identified the criminal network and helped recover funds for students like me.",
    highlight: "¥450M scholarship scam solved",
    scamType: "Scholarship Scam Recovery"
  },
  {
    name: "Emma T.",
    role: "Estate Scam Survivor",
    company: "Vancouver, Canada",
    location: "Vancouver, Canada",
    flag: "🇨🇦",
    rating: 5,
    text: "Phenomenal work! Cipher Trace helped me recover funds from an estate scam targeting grieving families. Their technology and expertise brought financial recovery when I needed it most.",
    highlight: "CAD $3.2M estate scam recovery",
    scamType: "Estate Scam Recovery"
  },
  {
    name: "Lisa C.",
    role: "Crypto Investment Scam Survivor",
    company: "Sydney, Australia",
    location: "Sydney, Australia",
    flag: "🇦🇺",
    rating: 5,
    text: "Cipher Trace exceeded all expectations! They helped recover funds from a crypto investment scam and helped identify the network behind it. Fellow Australians got their savings back too!",
    highlight: "AUD $4.1M crypto investment recovery",
    scamType: "Crypto Investment Scam"
  },
  {
    name: "Philippe D.",
    role: "Financial Scam Survivor",
    company: "Paris, France",
    location: "Paris, France",
    flag: "🇫🇷",
    rating: 5,
    text: "Magnifique! Cipher Trace helped me recover funds from a complex financial scam. Their blockchain intelligence is absolutely world-class and incredibly effective.",
    highlight: "€5.8M financial scam recovery",
    scamType: "Financial Scam Recovery"
  },
  {
    name: "Roberto S.",
    role: "Multi-Scam Survivor",
    company: "São Paulo, Brazil",
    location: "São Paulo, Brazil",
    flag: "🇧🇷",
    rating: 5,
    text: "Incrível! Cipher Trace traced funds stolen through romance and investment scams targeting me and others. Their tools helped recover funds for victims across Brazil.",
    highlight: "R$12M multi-scam recovery",
    scamType: "Romance & Investment Scams"
  }
];

const stats = [
  { number: "2,500+", label: "Scam Victims Helped", icon: Heart },
  { number: "$754M+", label: "Funds Recovered", icon: CheckCircle },
  { number: "85+", label: "Countries Served", icon: MapPin },
  { number: "99.8%", label: "Success Rate", icon: Shield }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-0">
            ❤️ Real People, Real Recovery
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 bg-clip-text text-transparent mb-6">
            Helping Scam Victims Worldwide Get Their Lives Back
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From romance scams to crypto fraud, from employment schemes to fake lotteries - Cipher Trace has helped thousands of victims across the globe recover their stolen funds and find justice.
          </p>
        </div>

        {/* Global Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 border-2 border-transparent bg-gradient-to-br from-white to-blue-50 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-600 font-medium">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-gradient-to-b from-blue-500 to-purple-500 bg-gradient-to-br from-white to-blue-50/30">
              <CardContent className="p-6">
                {/* Scam Type Badge */}
                <Badge variant="outline" className="mb-3 bg-gradient-to-r from-red-50 to-orange-50 text-red-700 border-red-200">
                  🚨 {testimonial.scamType}
                </Badge>

                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-xs text-slate-500">Verified Recovery</span>
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-6 w-6 text-blue-200 absolute -top-2 -left-1" />
                  <p className="text-slate-700 leading-relaxed pl-6 group-hover:text-slate-900 transition-colors">
                    {testimonial.text}
                  </p>
                </div>

                {/* Success Highlight */}
                <Badge variant="outline" className="mb-4 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-200">
                  ✅ {testimonial.highlight}
                </Badge>

                {/* Author Info */}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {testimonial.role}
                      </div>
                      <div className="text-sm text-blue-600 font-medium">
                        {testimonial.company}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">
                        {testimonial.flag}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              🌍 Join 2,500+ Scam Victims We've Helped Worldwide
            </h3>
            <p className="text-blue-100 mb-6 max-w-3xl mx-auto text-lg">
              Whether you've fallen victim to romance scams, crypto fraud, fake investments, or any other type of financial scam - Cipher Trace has the expertise and technology to help you recover your funds. We've successfully helped victims across the US, UK, Germany, Australia, and 80+ other countries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg">
                🚨 Report a Scam Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                📞 Get Free Consultation
              </button>
            </div>
            <div className="mt-6 text-sm text-blue-200">
              ⚡ Emergency response available 24/7 • 🔒 Confidential consultation • 💪 No recovery, no fee
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
