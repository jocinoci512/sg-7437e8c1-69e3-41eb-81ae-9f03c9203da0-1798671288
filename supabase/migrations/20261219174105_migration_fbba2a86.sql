CREATE TABLE IF NOT EXISTS public.scam_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  summary text NOT NULL CHECK (char_length(summary) BETWEEN 10 AND 600),
  severity text NOT NULL DEFAULT 'advisory' CHECK (severity IN ('critical', 'high', 'advisory')),
  category text,
  source_name text,
  source_url text CHECK (source_url IS NULL OR source_url ~ '^https://'),
  is_published boolean NOT NULL DEFAULT true,
  published_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_scam_alerts_feed ON public.scam_alerts (is_published, published_at DESC);

CREATE TABLE IF NOT EXISTS public.client_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vimeo_id text NOT NULL CHECK (vimeo_id ~ '^[0-9]+$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  scam_type text,
  country text,
  country_code text CHECK (country_code IS NULL OR country_code ~ '^[A-Z]{2}$'),
  description text,
  is_published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.countries_helped (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country text NOT NULL,
  country_code text NOT NULL UNIQUE CHECK (country_code ~ '^[A-Z]{2}$'),
  focus text,
  is_published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.news_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  outlet text NOT NULL,
  title text NOT NULL,
  url text NOT NULL UNIQUE CHECK (url ~ '^https://'),
  kind text NOT NULL DEFAULT 'news' CHECK (kind IN ('news', 'official')),
  is_published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.content_ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN ('blog', 'scam_type')),
  content_slug text NOT NULL CHECK (content_slug ~ '^[a-z0-9-]{1,200}$'),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  voter_id text NOT NULL CHECK (char_length(voter_id) BETWEEN 16 AND 64),
  comment text CHECK (comment IS NULL OR char_length(comment) <= 500),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (content_type, content_slug, voter_id)
);