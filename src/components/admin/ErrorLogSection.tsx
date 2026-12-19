import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Loader2, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface ErrorLogRow {
  id: string;
  source: string;
  message: string;
  path: string | null;
  method: string | null;
  digest: string | null;
  stack: string | null;
  created_at: string;
}

const db = supabase as unknown as SupabaseClient;

const formatTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export function ErrorLogSection() {
  const [rows, setRows] = useState<ErrorLogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await db
      .from("server_error_logs")
      .select("id, source, message, path, method, digest, stack, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      setLoadError(error.message);
    } else {
      setRows((data ?? []) as ErrorLogRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Server errors</h3>
          <p className="text-sm text-slate-600">
            Crashes and failed requests on the live site from the last 30 days. Failed deployment builds appear in the Publish panel instead.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          Refresh
        </Button>
      </div>

      {loadError && (
        <p className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">Could not load the error log: {loadError}</p>
      )}

      {!loading && !loadError && rows.length === 0 && (
        <p className="rounded border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
          No server errors recorded. That is a good sign.
        </p>
      )}

      {rows.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
          {rows.map((row) => (
            <li key={row.id} className="space-y-1.5 p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
                <span>{formatTime(row.created_at)}</span>
                <span className="rounded border border-red-200 bg-red-50 px-1.5 py-0.5 uppercase tracking-wider text-red-700">{row.source}</span>
                {row.path && (
                  <span className="text-slate-700">
                    {row.method ? row.method + " " : ""}
                    {row.path}
                  </span>
                )}
                {row.digest && <span>digest {row.digest}</span>}
              </div>
              <p className="break-words text-sm font-medium text-slate-900">{row.message}</p>
              {row.stack && (
                <details className="text-xs">
                  <summary className="cursor-pointer text-slate-600 hover:text-slate-900">Stack trace</summary>
                  <pre className="mt-2 max-h-64 overflow-auto rounded bg-slate-900 p-3 text-slate-100">{row.stack}</pre>
                </details>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}