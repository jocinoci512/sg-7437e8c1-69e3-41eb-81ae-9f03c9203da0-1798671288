import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Play, Star, CheckCircle } from "lucide-react";

interface Video {
  id: string;
  title: string;
  location: string;
}

export function LazyVideoTestimonials() {
  const [visibleVideos, setVisibleVideos] = useState<Set<string>>(new Set());
  const videoRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const featuredVideos: Video[] = [
    {
      id: "996807223",
      title: "Romance Scam - $127K Recovered",
      location: "United States 🇺🇸"
    },
    {
      id: "996807160",
      title: "Investment Fraud - €89K Recovered",
      location: "Germany 🇩🇪"
    },
    {
      id: "996807100",
      title: "Mining Scam - £54K Recovered",
      location: "United Kingdom 🇬🇧"
    }
  ];

  const additionalVideos: Video[] = [
    {
      id: "996806916",
      title: "Ponzi Scheme - $203K Recovered",
      location: "Australia 🇦🇺"
    },
    {
      id: "996805094",
      title: "Exit Scam - ¥12.5M Protected",
      location: "Japan 🇯🇵"
    }
  ];

  useEffect(() => {
    // Intersection Observer for lazy loading videos
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const videoId = entry.target.getAttribute("data-video-id");
            if (videoId) {
              setVisibleVideos((prev) => new Set([...prev, videoId]));
            }
          }
        });
      },
      {
        rootMargin: "100px", // Start loading 100px before video enters viewport
        threshold: 0.1,
      }
    );

    videoRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const renderVideoCard = (video: Video) => {
    const isVisible = visibleVideos.has(video.id);

    return (
      <Card
        key={video.id}
        className="overflow-hidden shadow-lg hover:shadow-xl transition-all group border-slate-200"
      >
        <CardContent className="p-0">
          <div
            ref={(el) => {
              if (el) videoRefs.current.set(video.id, el);
            }}
            data-video-id={video.id}
            className="relative w-full bg-slate-900"
            style={{ paddingBottom: "56.25%" }}
          >
            {isVisible ? (
              <iframe
                src={`https://player.vimeo.com/video/${video.id}?badge=0&autopause=0&player_id=0&app_id=58479`}
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                title={video.title}
                loading="lazy"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                <Play className="h-12 w-12 text-white opacity-50" />
              </div>
            )}
          </div>
          <div className="p-4 bg-white">
            <h3 className="font-semibold text-slate-900 mb-2">{video.title}</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{video.location}</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-3 bg-blue-100 text-blue-700">
            <Play className="h-3 w-3 mr-1" />
            Video Proof
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Real Clients. Real Recovery. Real Hope.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Watch actual clients share their journey from scam victim to successful fund recovery with Cipher Trace blockchain forensics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {featuredVideos.map((video) => renderVideoCard(video))}
        </div>

        {/* Additional Videos Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {additionalVideos.map((video) => renderVideoCard(video))}
        </div>

        {/* CTA to Reviews Page */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <span className="text-sm font-medium text-slate-700">
              All testimonials verified • 2,400+ successful cases
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            See More Success Stories
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Watch extended video interviews and read detailed written testimonials from clients across 78 countries who recovered their stolen crypto.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/reviews">View All Reviews & Video Testimonials</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}