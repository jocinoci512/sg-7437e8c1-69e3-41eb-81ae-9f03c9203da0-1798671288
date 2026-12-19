CREATE OR REPLACE FUNCTION public.is_super_admin(check_user_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users au
    WHERE au.id = check_user_id AND au.role = 'super_admin' AND au.is_active = true
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_super_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_super_admin(uuid) TO authenticated;

DROP POLICY IF EXISTS "Only super admins can manage admin users" ON public.admin_users;
DROP POLICY IF EXISTS "Admins can view other admins" ON public.admin_users;

CREATE POLICY "Authenticated users can view admin users" ON public.admin_users FOR SELECT USING ((select auth.uid()) IS NOT NULL);
CREATE POLICY "Super admins can insert admin users" ON public.admin_users FOR INSERT WITH CHECK (public.is_super_admin((select auth.uid())));
CREATE POLICY "Super admins can update admin users" ON public.admin_users FOR UPDATE USING (public.is_super_admin((select auth.uid())));
CREATE POLICY "Super admins can delete admin users" ON public.admin_users FOR DELETE USING (public.is_super_admin((select auth.uid())));