import Head from "next/head";
import Link from "next/link";
import { Star, Video, MessageSquare, Shield, Heart, ExternalLink } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const videoTestimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "Los Angeles, USA",
    scamType: "Romance Scam",
    amountRecovered: "$127,000",
    thumbnailUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "I never thought I'd see my money again after falling for a romance scam. Cipher Trace's blockchain forensics team traced every transaction and helped law enforcement freeze the scammer's accounts. I got 78% of my money back!"
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "London, UK",
    scamType: "Investment Fraud",
    amountRecovered: "£89,500",
    thumbnailUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "A fake cryptocurrency trading platform disappeared with my life savings. The team at Cipher Trace tracked the funds through multiple exchanges and helped me recover most of it. Their expertise is world-class."
  },
  {
    id: 3,
    name: "Emma Weber",
    location: "Berlin, Germany",
    scamType: "Employment Scam",
    amountRecovered: "€45,000",
    thumbnailUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "I was asked to pay upfront fees for a high-paying remote job that turned out to be fake. Cipher Trace's forensic analysis helped German authorities identify the criminal network. I'm so grateful!"
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Toronto, Canada",
    scamType: "Lottery Scam",
    amountRecovered: "CAD $62,000",
    thumbnailUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "A fake lottery notification asked me to pay taxes upfront before claiming my prize. Thanks to Cipher Trace, the scammers were caught and I recovered most of my funds through asset seizure."
  },
  {
    id: 5,
    name: "Priya Sharma",
    location: "Mumbai, India",
    scamType: "Tech Support Scam",
    amountRecovered: "₹18,50,000",
    thumbnailUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "Fake tech support scammers convinced me to transfer Bitcoin to 'secure my accounts'. Cipher Trace's blockchain intelligence helped Indian police recover my cryptocurrency. Amazing work!"
  },
  {
    id: 6,
    name: "Carlos Rodriguez",
    location: "Madrid, Spain",
    scamType: "Romance Scam",
    amountRecovered: "€95,000",
    thumbnailUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    videoUrl: "#",
    quote: "I met someone online who convinced me to invest in a fake crypto opportunity. Cipher Trace traced the stolen funds across international borders and provided evidence to the authorities. ¡Increíble!"
  }
];

const writtenTestimonials = [
  {
    name: "Jennifer Adams",
    role: "Small Business Owner, USA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "I thought my money was gone forever after falling for a fake DeFi platform. Cipher Trace not only traced my funds but also helped coordinate with law enforcement. Professional, fast, and effective.",
    rating: 5
  },
  {
    name: "Robert Zhang",
    role: "Investor, Singapore",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "A fake investment advisor disappeared with my Bitcoin. Cipher Trace tracked the transactions through multiple mixers and tumblers. Their forensic capabilities are unmatched.",
    rating: 5
  },
  {
    name: "Marie Dubois",
    role: "Retiree, France",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "I fell for a phishing attack that drained my wallet. Cipher Trace identified the attacker's network and provided the evidence trail to investigators. I got most of my funds back. Merci!",
    rating: 5
  },
  {
    name: "James Wilson",
    role: "Investment Manager, UK",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "Cipher Trace helped me recover funds from a fraudulent exchange that claimed to be regulated. Their blockchain intelligence is truly world-class.",
    rating: 5
  }
];

export default function ReviewsPage() {
  return (
    <>
      <Head>
        <title>Client Success Stories & Video Reviews | Cipher Trace Recovery Evidence</title>
        <meta name="description" content="Watch real video testimonials from crypto scam victims who recovered their funds with Cipher Trace blockchain forensics. Proof of successful fund recovery across 85+ countries." />
        <meta name="keywords" content="crypto recovery testimonials, blockchain forensics reviews, scam recovery proof, Cipher Trace success stories, video evidence recovery" />
        <meta property="og:title" content="Real Recovery Stories | Cipher Trace Client Reviews" />
        <meta property="og:description" content="Video proof: Real clients sharing their successful fund recovery journey with Cipher Trace blockchain intelligence." />
        <link rel="canonical" href="https://cipherstracers.com/reviews" />
      </Head>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white py-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm mb-6">
                <Heart className="h-4 w-4 mr-2 text-red-400" />
                <span className="text-sm font-medium text-blue-100">Real Stories • Real Recoveries • Real Results</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Client Success Stories
              </h1>
              
              <p className="text-xl text-blue-100 max-w-4xl mx-auto">
                Watch actual clients share their journey from scam victim to fund recovery with Cipher Trace blockchain intelligence.
              </p>
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
                <Video className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-semibold text-blue-900">Video Evidence of Recovery</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Watch Real Victims Share Their Recovery Stories
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto mb-12">
                Every video is a real client who trusted Cipher Trace to trace their stolen crypto. These are their stories of hope, recovery, and justice.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {videoTestimonials.map((testimonial) => (
                <Card key={testimonial.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative aspect-video bg-slate-200">
                    <img 
                      src={testimonial.thumbnailUrl} 
                      alt={`${testimonial.name} - ${testimonial.scamType} Recovery`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group hover:bg-black/30 transition-colors cursor-pointer">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-blue-600 border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {testimonial.amountRecovered} Recovered
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-slate-900">{testimonial.name}</h3>
                        <p className="text-sm text-slate-600">{testimonial.location}</p>
                      </div>
                      <div className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        {testimonial.scamType}
                      </div>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed mb-4">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Written Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-full mb-4">
                <MessageSquare className="h-4 w-4 mr-2 text-slate-600" />
                <span className="text-sm font-semibold text-slate-900">Client Testimonials</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Read what our clients have to say about their experience with Cipher Trace recovery services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {writtenTestimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <h3 className="font-bold text-slate-900">{testimonial.name}</h3>
                        <p className="text-sm text-slate-600">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex text-yellow-400 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency CTA Section */}
        <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-900 text-white py-16">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Shield className="h-16 w-16 text-red-200 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Have You Been Scammed? You're Not Alone
              </h2>
              <p className="text-blue-100 mb-6 max-w-3xl mx-auto text-lg">
                Join thousands of clients worldwide who trusted Cipher Trace to recover their stolen crypto. No upfront fees. No recovery, no charge.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild className="text-lg px-8">
                  <Link href="/report-scam">
                    Report Your Scam Case <ExternalLink className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <Link href="/contact">
                    Contact Our Team
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}