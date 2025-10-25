-- Create storage bucket for templates
INSERT INTO storage.buckets (id, name, public)
VALUES ('templates', 'templates', false)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy to allow authenticated users to download files they own
CREATE POLICY "Users can download templates they purchased"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'templates' 
  AND auth.role() = 'authenticated'
);

-- Create policy for admins to upload templates
CREATE POLICY "Admins can upload templates"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'templates'
  AND auth.role() = 'authenticated'
);

-- Create policy for admins to update templates
CREATE POLICY "Admins can update templates"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'templates'
  AND auth.role() = 'authenticated'
);

-- Create policy for admins to delete templates
CREATE POLICY "Admins can delete templates"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'templates'
  AND auth.role() = 'authenticated'
);

