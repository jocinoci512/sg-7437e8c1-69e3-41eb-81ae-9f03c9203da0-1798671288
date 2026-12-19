CREATE TABLE IF NOT EXISTS public.server_error_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL,
  message text NOT NULL,
  path text,
  method text,
  digest text,
  stack text,
  context jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_server_error_logs_created ON public.server_error_logs (created_at DESC);
ALTER TABLE public.server_error_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_error_logs_admin_select ON public.server_error_logs;
CREATE POLICY server_error_logs_admin_select ON public.server_error_logs FOR SELECT TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid()))));
DROP POLICY IF EXISTS server_error_logs_admin_delete ON public.server_error_logs;
CREATE POLICY server_error_logs_admin_delete ON public.server_error_logs FOR DELETE TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid()))));