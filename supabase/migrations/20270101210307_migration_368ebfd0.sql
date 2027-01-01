CREATE TABLE IF NOT EXISTS public.scam_type_submissions (
  id uuid primary key default gen_random_uuid(),
  scam_name text not null check (char_length(scam_name) between 3 and 160),
  description text not null check (char_length(description) between 20 and 2000),
  warning_signs text,
  submitter_email text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'added', 'not_applicable')),
  ip_address text,
  created_at timestamptz not null default now()
);

ALTER TABLE public.scam_type_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "scam_type_submissions_public_insert" ON public.scam_type_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "scam_type_submissions_admin_select" ON public.scam_type_submissions
FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "scam_type_submissions_admin_update" ON public.scam_type_submissions
FOR UPDATE TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "scam_type_submissions_admin_delete" ON public.scam_type_submissions
FOR DELETE TO authenticated
USING (is_admin(auth.uid()));

CREATE INDEX idx_scam_type_submissions_status ON public.scam_type_submissions (status, created_at DESC);