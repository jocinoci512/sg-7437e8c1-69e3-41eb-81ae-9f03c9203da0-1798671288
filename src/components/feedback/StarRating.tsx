import { useEffect, useState } from "react";
import { Loader2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { ratingService, type RatingContentType, type RatingSummary } from "@/services/ratingService";

interface StarRatingProps {
  contentType: RatingContentType;
  slug: string;
  prompt?: string;
  className?: string;
}

const LABELS = ["", "Not useful", "Slightly useful", "Useful", "Very useful", "Exactly what I needed"];

export function StarRating({ contentType, slug, prompt = "Was this page useful?", className }: StarRatingProps) {
  const [summary, setSummary] = useState<RatingSummary | null>(null);
  const [myRating, setMyRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [commentSent, setCommentSent] = useState(false);

  useEffect(() => {
    setMyRating(ratingService.getMyRating(contentType, slug));
    ratingService.getSummary(contentType, slug).then(setSummary).catch(() => setSummary(null));
  }, [contentType, slug]);

  const submit = async (rating: number, note?: string) => {
    setStatus("saving");
    try {
      const next = await ratingService.submit(contentType, slug, rating, note);
      setSummary(next);
      setMyRating(rating);
      setStatus("saved");
      if (note) setCommentSent(true);
    } catch {
      setStatus("error");
    }
  };

  const active = hover || myRating;

  return (
    <section
      aria-labelledby={"rating-" + slug}
      className={cn("border border-border bg-card p-6 md:p-8", className)}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Reader feedback</p>
          <h2 id={"rating-" + slug} className="mt-2 text-xl font-semibold tracking-tight">{prompt}</h2>
          <p className="mt-2 text-sm text-muted-foreground tabular-nums" aria-live="polite">
            {summary && summary.count > 0
              ? summary.average.toFixed(1) + " out of 5 from " + summary.count + (summary.count === 1 ? " rating" : " ratings")
              : "No ratings yet. Be the first."}
          </p>
        </div>

        <div>
          <div role="radiogroup" aria-label="Rate this page from 1 to 5 stars" className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={myRating === value}
                aria-label={value + (value === 1 ? " star" : " stars") + ", " + LABELS[value]}
                disabled={status === "saving"}
                onMouseEnter={() => setHover(value)}
                onFocus={() => setHover(value)}
                onBlur={() => setHover(0)}
                onClick={() => submit(value)}
                className="p-1 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
              >
                <Star
                  aria-hidden="true"
                  className={cn(
                    "h-8 w-8 transition-colors",
                    value <= active ? "fill-primary text-primary" : "fill-transparent text-muted-foreground/50"
                  )}
                />
              </button>
            ))}
          </div>
          <p className="mt-2 h-5 font-mono text-xs text-muted-foreground">
            {status === "saving" ? (
              <span className="inline-flex items-center gap-1.5"><Loader2 className="h-3 w-3 animate-spin" /> Saving</span>
            ) : status === "error" ? (
              <span className="text-signal">Could not save your rating. Please try again.</span>
            ) : active ? (
              LABELS[active]
            ) : (
              "Tap a star to rate"
            )}
          </p>
        </div>
      </div>

      {myRating > 0 && !commentSent && (
        <form
          className="mt-6 border-t border-dashed border-border pt-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (comment.trim()) submit(myRating, comment.trim());
          }}
        >
          <label htmlFor={"rating-note-" + slug} className="text-sm font-medium">
            Thanks. What was missing or could be clearer? <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id={"rating-note-" + slug}
            value={comment}
            maxLength={500}
            rows={3}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Do not include personal details, wallet keys or seed phrases."
            className="mt-2 w-full border border-input bg-background p-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground tabular-nums">{comment.length}/500</span>
            <button
              type="submit"
              disabled={!comment.trim() || status === "saving"}
              className="bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              Send feedback
            </button>
          </div>
        </form>
      )}

      {commentSent && (
        <p className="mt-6 border-t border-dashed border-border pt-6 text-sm text-muted-foreground">
          Feedback received. It helps us improve this page.
        </p>
      )}
    </section>
  );
}