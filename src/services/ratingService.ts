import { supabase } from "@/integrations/supabase/client";

export type RatingContentType = "blog" | "scam_type";

export interface RatingSummary {
  average: number;
  count: number;
}

const VOTER_KEY = "ct-voter-id";

const ratingKey = (type: RatingContentType, slug: string) => "ct-rating:" + type + ":" + slug;

const toSummary = (value: unknown): RatingSummary => {
  const data = (value || {}) as { average?: number | string; count?: number | string };
  return { average: Number(data.average) || 0, count: Number(data.count) || 0 };
};

export const ratingService = {
  getVoterId(): string {
    let id = window.localStorage.getItem(VOTER_KEY);
    if (!id) {
      id = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2);
      window.localStorage.setItem(VOTER_KEY, id);
    }
    return id;
  },

  getMyRating(type: RatingContentType, slug: string): number {
    return Number(window.localStorage.getItem(ratingKey(type, slug))) || 0;
  },

  async getSummary(type: RatingContentType, slug: string): Promise<RatingSummary> {
    const { data, error } = await supabase.rpc("get_rating_summary", { p_type: type, p_slug: slug });
    if (error) throw error;
    return toSummary(data);
  },

  async submit(type: RatingContentType, slug: string, rating: number, comment?: string): Promise<RatingSummary> {
    const { data, error } = await supabase.rpc("submit_rating", {
      p_type: type,
      p_slug: slug,
      p_rating: rating,
      p_voter: this.getVoterId(),
      p_comment: comment || undefined,
    });
    if (error) throw error;
    window.localStorage.setItem(ratingKey(type, slug), String(rating));
    return toSummary(data);
  },
};