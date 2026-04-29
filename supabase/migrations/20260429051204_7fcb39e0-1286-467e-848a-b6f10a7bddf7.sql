
-- 1. Restrict bucket listing: only allow direct file fetch, not listing
DROP POLICY IF EXISTS "Listing images publicly readable" ON storage.objects;
CREATE POLICY "Listing images publicly readable"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'listings' AND (storage.foldername(name))[1] IS NOT NULL);

-- 2. Lock down SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
