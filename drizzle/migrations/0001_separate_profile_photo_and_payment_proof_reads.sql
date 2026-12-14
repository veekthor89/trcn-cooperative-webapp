DROP POLICY IF EXISTS "Owners and administrators can view profile photos" ON storage.objects;

CREATE POLICY "Users can view their own profile photos"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'profile-photos'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
);

CREATE POLICY "Users can view their own share payment proofs"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'profile-photos'
  AND (storage.foldername(name))[1] = 'payment-proofs'
  AND name LIKE 'payment-proofs/' || (SELECT auth.uid())::text || '-%'
);

CREATE POLICY "Administrators can view share payment proofs"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'profile-photos'
  AND (storage.foldername(name))[1] = 'payment-proofs'
  AND name LIKE 'payment-proofs/%'
  AND (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
);