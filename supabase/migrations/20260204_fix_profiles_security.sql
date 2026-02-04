-- Secure profiles table and create public view

-- 1. Create a secure view for public profile data
CREATE OR REPLACE VIEW public.public_profiles AS
SELECT
  id,
  user_id,
  name,
  username,
  avatar,
  type,
  location,
  bio,
  verified,
  rating,
  completed_projects,
  created_at
FROM public.profiles;

-- Grant access to the view
GRANT SELECT ON public.public_profiles TO authenticated;
GRANT SELECT ON public.public_profiles TO anon;

-- 2. Drop the insecure policy
DROP POLICY IF EXISTS "Profiles são visíveis para todos autenticados" ON public.profiles;

-- 3. Create a strict policy for the profiles table
-- Only the user themselves can view their full profile (including sensitive data like whatsapp)
CREATE POLICY "Users can only view their own profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Ensure other policies still exist (update, insert) - relying on previous migrations for those.
-- "Usuários podem atualizar próprio perfil" and "Usuários podem inserir próprio perfil" should already exist.
