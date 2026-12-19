CREATE TABLE public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.admin_users(id) on delete set null,
  admin_email text,
  admin_role text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

CREATE INDEX idx_audit_logs_created_at ON public.audit_logs (created_at desc);
CREATE INDEX idx_audit_logs_admin_id ON public.audit_logs (admin_id);
CREATE INDEX idx_audit_logs_entity_type ON public.audit_logs (entity_type);

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admins can view audit logs" ON public.audit_logs
  FOR SELECT USING (public.is_super_admin((select auth.uid())));

CREATE OR REPLACE FUNCTION public.log_admin_action(
  p_action text,
  p_entity_type text,
  p_entity_id text DEFAULT NULL,
  p_details jsonb DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_email text;
  v_role text;
BEGIN
  SELECT email, role INTO v_email, v_role FROM public.admin_users WHERE id = auth.uid();
  IF v_role IS NULL THEN
    RETURN;
  END IF;
  INSERT INTO public.audit_logs (admin_id, admin_email, admin_role, action, entity_type, entity_id, details)
  VALUES (auth.uid(), v_email, v_role, p_action, p_entity_type, p_entity_id, p_details);
END;
$$;

GRANT EXECUTE ON FUNCTION public.log_admin_action(text, text, text, jsonb) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.log_admin_action(text, text, text, jsonb) FROM PUBLIC, anon;

GRANT SELECT ON public.audit_logs TO authenticated;