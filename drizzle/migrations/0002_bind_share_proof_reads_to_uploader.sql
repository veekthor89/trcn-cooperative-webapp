DROP POLICY IF EXISTS "Users can view their own share payment proofs" ON storage.objects;

CREATE POLICY "Users can view their own share payment proofs"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'profile-photos'
  AND (storage.foldername(name))[1] = 'payment-proofs'
  AND owner_id = (SELECT auth.uid()::text)
);