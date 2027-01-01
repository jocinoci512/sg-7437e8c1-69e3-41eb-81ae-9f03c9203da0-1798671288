import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

export interface ClientTestimonial {
  id: string;
  client_label: string;
  quote: string;
  country: string | null;
  scam_type: string | null;
}

interface TestimonialsSectionProps {
  testimonials: ClientTestimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="bg-accent py-16 md:py-20" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Client experiences
          </p>
          <h2 id="testimonials-title" className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            What clients say after working with us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Shared with consent. Names are shortened or omitted on request.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.id} className="border border-border bg-background shadow-none">
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <Quote aria-hidden="true" className="h-5 w-5 text-primary/60" />
                <p className="flex-1 text-sm leading-relaxed text-foreground">{item.quote}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.client_label}</p>
                    {item.country && (
                      <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{item.country}</p>
                    )}
                  </div>
                  {item.scam_type && (
                    <Badge variant="outline" className="border-border text-xs font-normal text-muted-foreground">
                      {item.scam_type}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}