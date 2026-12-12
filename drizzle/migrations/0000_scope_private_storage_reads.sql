DROP POLICY IF EXISTS "Authenticated users can view profile photos" ON storage.objects;
CREATE POLICY "Owners and administrators can view profile photos"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'profile-photos'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (
      (storage.foldername(name))[1] = 'payment-proofs'
      AND name LIKE 'payment-proofs/' || (SELECT auth.uid())::text || '-%'
    )
    OR (
      (storage.foldername(name))[1] = 'payment-proofs'
      AND (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
    )
  )
);

DROP POLICY IF EXISTS "Authenticated users can view attachments" ON storage.objects;
CREATE POLICY "Users can view authorized announcement attachments"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'announcement-attachments'
  AND EXISTS (
    SELECT 1
    FROM public.announcements AS announcement
    WHERE announcement.attachment_url = storage.objects.name
      AND (
        announcement.status = 'published'
        OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
        OR (SELECT public.has_role((SELECT auth.uid()), 'president'::public.app_role))
        OR (SELECT public.has_role((SELECT auth.uid()), 'general_secretary'::public.app_role))
        OR (SELECT public.has_role((SELECT auth.uid()), 'pro'::public.app_role))
      )
  )
);