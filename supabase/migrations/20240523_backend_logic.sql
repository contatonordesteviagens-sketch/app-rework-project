-- Enable Extensions if not already
create extension if not exists "uuid-ossp";

-- 1. Create Notifications Trigger Function
CREATE OR REPLACE FUNCTION handle_new_notification()
RETURNS TRIGGER AS $$
BEGIN
  -- Trigger on LIKE (existing table logic assumed 'likes' or similar)
  IF (TG_OP = 'INSERT' AND TG_TABLE_NAME = 'likes') THEN
     -- Insert notification for the owner of the post
     -- Assuming 'likes' has user_id (liker) and post_id
     -- We need to look up the post owner
     INSERT INTO notifications (user_id, title, message, type, link)
     SELECT p.user_id, 'Novo like!', 'Alguém curtiu sua publicação.', 'LIKE', '/post/' || NEW.post_id
     FROM posts p
     WHERE p.id = NEW.post_id AND p.user_id != NEW.user_id; -- Don't notify self-likes
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Note: We need to know the exact schema for 'likes', 'comments', 'follows'. 
-- Assuming standard schema for now.

-- 2. XP Logic
CREATE OR REPLACE FUNCTION handle_xp_gain()
RETURNS TRIGGER AS $$
BEGIN
  -- XP for New Post
  IF (TG_OP = 'INSERT' AND TG_TABLE_NAME = 'posts') THEN
     UPDATE profiles
     SET xp = COALESCE(xp, 0) + 50, -- 50 XP per post
         credits = COALESCE(credits, 0) - 1 -- Consume 1 credit per post (optional logic)
     WHERE user_id = NEW.user_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Create Triggers (Drop if exists to avoid errors)
DROP TRIGGER IF EXISTS on_post_created ON posts;
CREATE TRIGGER on_post_created
  AFTER INSERT ON posts
  FOR EACH ROW EXECUTE FUNCTION handle_xp_gain();

-- Assuming you have a 'likes' table. If not, we skip this trigger for now.
-- CREATE TRIGGER on_like_created
--   AFTER INSERT ON likes
--   FOR EACH ROW EXECUTE FUNCTION handle_new_notification();
