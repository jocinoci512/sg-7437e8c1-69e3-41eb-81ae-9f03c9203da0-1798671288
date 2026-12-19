import { useEffect, useMemo, useState } from "react";
import { Loader2, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface RatingRow {
  content_type: string;
  content_slug: string;
  rating: number;
  comment: string | null;
  updated_at: string;
}

interface RatingGroup {
  key: string;
  type: string;
  slug: string;
  average: number;
  count: number;
  comments: { text: string; rating: number; date: string }[];
}

export function RatingsOverview() {
  const [rows, setRows] = useState<RatingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from("content_ratings")
      .select("content_type, content_slug, rating, comment, updated_at")
      .order("updated_at", { ascending: false })
      .limit(2000)
      .then(({ data, error: loadError }) => {
        if (loadError) setError(loadError.message);
        setRows((data || []) as RatingRow[]);
        setLoading(false);
      });
  }, []);

  const groups = useMemo<RatingGroup[]>(() => {
    const map = new Map<string, RatingGroup & { total: number }>();
    rows.forEach((row) => {
      const key = `${row.content_type}:${row.content_slug}`;
      const group = map.get(key) ?? { key, type: row.content_type, slug: row.content_slug, average: 0, count: 0, total: 0, comments: [] };
      group.count += 1;
      group.total += row.rating;
      if (row.comment && group.comments.length < 3) {
        group.comments.push({ text: row.comment, rating: row.rating, date: row.updated_at.slice(0, 10) });
      }
      map.set(key, group);
    });
    return Array.from(map.values())
      .map(({ total, ...g }) => ({ ...g, average: Math.round((total / g.count) * 10) / 10 }))
      .sort((a, b) => b.count - a.count);
  }, [rows]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Reader ratings</h3>
        <p className="text-sm text-slate-600">Star ratings and optional feedback left on articles and scam type pages. Low scores with comments show what to improve first.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {groups.length === 0 ? (
        <p className="border border-slate-200 bg-white p-6 text-sm text-slate-500">No ratings yet.</p>
      ) : (
        <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {groups.map((group) => (
            <div key={group.key} className="px-4 py-3">
              <div className="flex flex-wrap items-center gap-4">
                <div className="min-w-0 flex-1">
                  <a
                    href={group.type === "blog" ? `/blog/${group.slug}` : `/scam-types/${group.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-medium text-slate-900 hover:text-blue-700 hover:underline"
                  >
                    {group.slug}
                  </a>
                  <p className="font-mono text-xs text-slate-500">{group.type === "blog" ? "Article" : "Scam type"}</p>
                </div>
                <p className="flex items-center gap-1 font-mono text-sm tabular-nums text-slate-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {group.average.toFixed(1)}
                  <span className="text-slate-500">({group.count})</span>
                </p>
              </div>
              {group.comments.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {group.comments.map((comment, index) => (
                    <li key={index} className="border-l-2 border-slate-200 pl-3 text-sm text-slate-600">
                      <span className="font-mono text-xs text-slate-400">{comment.date} · {comment.rating}★ </span>
                      {comment.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}