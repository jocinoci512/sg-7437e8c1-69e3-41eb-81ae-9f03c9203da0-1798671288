DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['scam_alerts', 'client_videos', 'countries_helped', 'news_sources'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (is_published OR (SELECT public.is_admin((SELECT auth.uid()))))', t || '_select', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK ((SELECT public.is_admin((SELECT auth.uid()))))', t || '_admin_insert', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid())))) WITH CHECK ((SELECT public.is_admin((SELECT auth.uid()))))', t || '_admin_update', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid()))))', t || '_admin_delete', t);
  END LOOP;
END $$;

ALTER TABLE public.content_ratings ENABLE ROW LEVEL SECURITY;
CREATE POLICY content_ratings_admin_select ON public.content_ratings FOR SELECT TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid()))));
CREATE POLICY content_ratings_admin_delete ON public.content_ratings FOR DELETE TO authenticated USING ((SELECT public.is_admin((SELECT auth.uid()))));

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.scam_alerts;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;