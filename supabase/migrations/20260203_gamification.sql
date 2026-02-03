-- Migration: Gamification System (XP, Levels, Rankings)
-- Created: 2026-02-03

-- 1. Add gamification columns to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS xp INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS level INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS profile_views INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS whatsapp_clicks INTEGER DEFAULT 0;

-- 2. Create activity_events table for tracking
CREATE TABLE IF NOT EXISTS activity_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    xp_gained INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Create index for performance
CREATE INDEX IF NOT EXISTS idx_activity_events_user_id ON activity_events(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_events_created_at ON activity_events(created_at);
CREATE INDEX IF NOT EXISTS idx_activity_events_type ON activity_events(event_type);

-- 4. Function: Add XP and update level
CREATE OR REPLACE FUNCTION add_xp(user_id_input UUID, xp_amount INTEGER, event_name TEXT)
RETURNS void AS $$
DECLARE
    new_xp INTEGER;
    new_level INTEGER;
BEGIN
    -- Update XP
    UPDATE profiles 
    SET xp = xp + xp_amount
    WHERE user_id = user_id_input
    RETURNING xp INTO new_xp;
    
    -- Calculate new level using sqrt formula
    new_level := FLOOR(SQRT(new_xp / 100.0)) + 1;
    
    -- Update level
    UPDATE profiles 
    SET level = new_level
    WHERE user_id = user_id_input;
    
    -- Log event
    INSERT INTO activity_events (user_id, event_type, xp_gained)
    VALUES (user_id_input, event_name, xp_amount);
END;
$$ LANGUAGE plpgsql;

-- 5. Function: Track events and award XP
CREATE OR REPLACE FUNCTION track_event(
    target_user_id UUID, 
    event_type TEXT
)
RETURNS void AS $$
DECLARE
    xp_reward INTEGER := 0;
BEGIN
    -- Define XP based on event type
    CASE event_type
        WHEN 'profile_viewed' THEN xp_reward := 2;
        WHEN 'whatsapp_clicked' THEN xp_reward := 15;
        WHEN 'post_created' THEN xp_reward := 10;
        WHEN 'credit_purchased' THEN xp_reward := 5;
        WHEN 'post_highlighted' THEN xp_reward := 20;
        ELSE xp_reward := 0;
    END CASE;
    
    -- Add XP
    PERFORM add_xp(target_user_id, xp_reward, event_type);
    
    -- Update specific counters
    IF event_type = 'profile_viewed' THEN
        UPDATE profiles SET profile_views = profile_views + 1 WHERE user_id = target_user_id;
    ELSIF event_type = 'whatsapp_clicked' THEN
        UPDATE profiles SET whatsapp_clicks = whatsapp_clicks + 1 WHERE user_id = target_user_id;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- 6. Function: Get Top Professionals of the Month
CREATE OR REPLACE FUNCTION get_top_professionals(limit_count INTEGER DEFAULT 10)
RETURNS TABLE (
    user_id UUID,
    name TEXT,
    username TEXT,
    profile_emoji TEXT,
    level INTEGER,
    verified BOOLEAN,
    score NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.user_id,
        p.name,
        p.username,
        p.profile_emoji,
        p.level,
        p.verified,
        (
            (COALESCE(ae_whatsapp.count, 0) * 10) +
            (COALESCE(ae_views.count, 0) * 2) +
            (p.level * 50) +
            (CASE WHEN p.verified THEN 100 ELSE 0 END) +
            (COALESCE(posts_count.count, 0) * 5)
        )::NUMERIC AS score
    FROM profiles p
    LEFT JOIN (
        SELECT user_id, COUNT(*) as count 
        FROM activity_events 
        WHERE event_type = 'whatsapp_clicked' 
        AND created_at >= DATE_TRUNC('month', NOW())
        GROUP BY user_id
    ) ae_whatsapp ON p.user_id = ae_whatsapp.user_id
    LEFT JOIN (
        SELECT user_id, COUNT(*) as count 
        FROM activity_events 
        WHERE event_type = 'profile_viewed' 
        AND created_at >= DATE_TRUNC('month', NOW())
        GROUP BY user_id
    ) ae_views ON p.user_id = ae_views.user_id
    LEFT JOIN (
        SELECT user_id, COUNT(*) as count
        FROM posts
        WHERE status = 'ACTIVE'
        GROUP BY user_id
    ) posts_count ON p.user_id = posts_count.user_id
    WHERE p.type = 'PROFESSIONAL'
    ORDER BY score DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
