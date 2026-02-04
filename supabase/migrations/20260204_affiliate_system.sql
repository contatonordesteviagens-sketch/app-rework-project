-- Add referral fields to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS referral_code TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS referred_by UUID REFERENCES auth.users(id);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_referral_code ON public.profiles(referral_code);

-- Function to generate a random referral code
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  result TEXT := '';
  i INTEGER := 0;
  count INTEGER;
BEGIN
  LOOP
    result := '';
    FOR i IN 1..8 LOOP
      result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
    END LOOP;
    
    -- Check if uniqueness collision
    SELECT COUNT(*) INTO count FROM public.profiles WHERE referral_code = result;
    IF count = 0 THEN
      EXIT; -- usage of Unique code
    END IF;
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Trigger to assign referral code on insert if not present
CREATE OR REPLACE FUNCTION set_referral_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := generate_referral_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER ensure_referral_code
BEFORE INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION set_referral_code();

-- Backfill existing profiles
UPDATE public.profiles SET referral_code = generate_referral_code() WHERE referral_code IS NULL;

-- Public RPC to check if a code is valid (returns referrer ID)
CREATE OR REPLACE FUNCTION check_referral_code(code TEXT)
RETURNS UUID AS $$
DECLARE
  referrer_id UUID;
BEGIN
  SELECT user_id INTO referrer_id FROM public.profiles WHERE referral_code = code LIMIT 1;
  RETURN referrer_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update the public_profiles VIEW to include referral_code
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
  created_at,
  referral_code -- Safe to share publicy
FROM public.profiles;

-- Grant access to the view (re-apply grants just in case)
GRANT SELECT ON public.public_profiles TO authenticated;
GRANT SELECT ON public.public_profiles TO anon;
