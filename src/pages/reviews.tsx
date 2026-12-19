import Head from "next/head";
import Link from "next/link";
import { Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReviewsPage() {
  return (
    <>
      <Head>
        <title>Client Reviews | Cipher Trace</title>
        <meta name="description" content="Cipher Trace is committed to only publishing client testimonials with explicit, verified consent. We do not publish fabricated or unverified reviews." />
        <meta name="keywords" content="Cipher Trace reviews" />
        <link rel="canonical" href="https://cipherstracers.com/reviews" />
      </Head>

      <main>
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white py-20">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm mb-6">
                <Heart className="h-4 w-4 mr-2 text-red-400" />
                <span className="text-sm font-medium text-blue-100">Building Our Track Record</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                We're Collecting Verified Client Reviews
              </h1>

              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                This page previously displayed testimonials that could not be independently verified or authorized by real clients. They have been removed. We only publish client stories with the client's explicit, documented consent.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <Shield className="h-12 w-12 text-blue-600 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Have you worked with us?
            </h2>
            <p className="text-slate-600 mb-8">
              If you're a client and would like to share your experience publicly, contact us — we'll ask for your explicit permission before publishing anything, and will never attribute a review to you without your confirmation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/report-scam">Report Your Scam Case</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}