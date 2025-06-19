
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, MapPin, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Compliance Director",
    company: "Digital Assets Exchange",
    location: "New York, USA",
    flag: "🇺🇸",
    rating: 5,
    text: "CipherTrace's AML solutions helped us achieve regulatory compliance across all 50 states. Their blockchain forensics recovered $2.3M in stolen funds for our clients.",
    highlight: "Recovered $2.3M in stolen funds"
  },
  {
    name: "James Thompson",
    role: "Financial Crime Investigator",
    company: "Metropolitan Police",
    location: "London, UK",
    flag: "🇬🇧",
    rating: 5,
    text: "Working with CipherTrace transformed our cryptocurrency investigations. We've successfully traced and recovered assets in over 200 fraud cases this year.",
    highlight: "200+ successful fraud cases"
  },
  {
    name: "Dr. Klaus Weber",
    role: "Head of Digital Security",
    company: "Deutsche Fintech AG",
    location: "Berlin, Germany",
    flag: "🇩🇪",
    rating: 5,
    text: "CipherTrace's threat intelligence platform prevented 15 major ransomware attacks on our infrastructure. Their real-time monitoring is exceptional.",
    highlight: "Prevented 15 ransomware attacks"
  },
  {
    name: "Maria Rodriguez",
    role: "Fraud Prevention Manager",
    company: "Banco Internacional",
    location: "Madrid, Spain",
    flag: "🇪🇸",
    rating: 5,
    text: "Since implementing CipherTrace, we've reduced crypto-related fraud by 89%. Their de-anonymization tools are industry-leading.",
    highlight: "89% reduction in fraud"
  },
  {
    name: "Hiroshi Tanaka",
    role: "Risk Management Director",
    company: "Tokyo Crypto Exchange",
    location: "Tokyo, Japan",
    flag: "🇯🇵",
    rating: 5,
    text: "CipherTrace helped us maintain compliance with Japan's strict crypto regulations while processing $500M+ in daily transactions.",
    highlight: "$500M+ daily transactions secured"
  },
  {
    name: "Emma Johnson",
    role: "Cybersecurity Analyst",
    company: "Financial Services Corp",
    location: "Toronto, Canada",
    flag: "🇨🇦",
    rating: 5,
    text: "The blockchain analytics from CipherTrace identified suspicious patterns that saved our institution from a $50M money laundering scheme.",
    highlight: "Prevented $50M laundering scheme"
  }
];

const stats = [
  { number: "500+", label: "Global Clients", icon: CheckCircle },
  { number: "$2.8B+", label: "Assets Recovered", icon: CheckCircle },
  { number: "50+", label: "Countries Served", icon: MapPin },
  { number: "99.9%", label: "Uptime Guarantee", icon: CheckCircle }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700">
            Trusted Worldwide
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Protecting Organizations Across the Globe
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From law enforcement agencies to financial institutions, organizations worldwide trust CipherTrace to secure their crypto operations and investigate digital crimes.
          </p>
        </div>

        {/* Global Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 border-2 border-blue-100 hover:border-blue-300 transition-colors">
              <CardContent className="p-0">
                <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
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
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-6 w-6 text-blue-200 absolute -top-2 -left-1" />
                  <p className="text-slate-700 italic pl-6 leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>

                {/* Highlight Badge */}
                <Badge variant="outline" className="mb-4 bg-green-50 text-green-700 border-green-200">
                  ✓ {testimonial.highlight}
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
                      <div className="text-2xl mb-1">{testimonial.flag}</div>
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
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Join 500+ Organizations Worldwide
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Experience the same level of protection and intelligence that leading organizations across the US, UK, Germany, and beyond rely on every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Get Started Today
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
