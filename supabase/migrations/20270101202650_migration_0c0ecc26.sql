CREATE TABLE IF NOT EXISTS public.client_testimonials (
  id uuid primary key default gen_random_uuid(),
  client_label text not null,
  quote text not null,
  country text,
  scam_type text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

ALTER TABLE public.client_testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admin_manage_testimonials" ON public.client_testimonials
FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "public_read_published_testimonials" ON public.client_testimonials
FOR SELECT
USING (is_published OR is_admin(auth.uid()));