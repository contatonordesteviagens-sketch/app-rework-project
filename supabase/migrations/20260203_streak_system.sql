-- Add last_active_date and streak_count to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS last_active_date timestamptz DEFAULT now(),
ADD COLUMN IF NOT EXISTS streak_count int DEFAULT 0;

-- Function to check and update streak
CREATE OR REPLACE FUNCTION check_daily_streak()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_last_active timestamptz;
  v_streak int;
BEGIN
  -- Get current stats
  SELECT last_active_date, streak_count INTO v_last_active, v_streak
  FROM profiles
  WHERE user_id = v_user_id;

  -- Logic:
  -- If last_active < 24h ago (same day or close), do nothing (already counted).
  -- If last_active between 24h and 48h ago, increment streak.
  -- If last_active > 48h ago, reset streak to 1.
  
  -- Simplified Logic: Date Trunc to Day
  -- If Last Active Day == Today, do nothing.
  -- If Last Active Day == Yesterday, Increment.
  -- Else, Reset to 1.

  IF v_last_active IS NULL THEN
     UPDATE profiles SET streak_count = 1, last_active_date = now() WHERE user_id = v_user_id;
     RETURN;
  END IF;

  IF date_trunc('day', v_last_active) = date_trunc('day', now()) THEN
     -- Already active today, just update timestamp
     UPDATE profiles SET last_active_date = now() WHERE user_id = v_user_id;
  ELSIF date_trunc('day', v_last_active) = date_trunc('day', now() - interval '1 day') THEN
     -- Consecutive day
     UPDATE profiles SET streak_count = v_streak + 1, last_active_date = now() WHERE user_id = v_user_id;
  ELSE
     -- Missed a day
     UPDATE profiles SET streak_count = 1, last_active_date = now() WHERE user_id = v_user_id;
  END IF;
END;
$$;
