-- Add Gamification and Profile Customization fields

-- 1. Profile Emoji (missed in Phase 2)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS profile_emoji TEXT DEFAULT '🧑‍💼';

-- 2. Gamification Fields
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS level INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS xp INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS clicks_received INTEGER DEFAULT 0;

-- 3. Update Default Credits (New users get 3 instead of 100)
ALTER TABLE public.profiles 
ALTER COLUMN credits SET DEFAULT 3;
