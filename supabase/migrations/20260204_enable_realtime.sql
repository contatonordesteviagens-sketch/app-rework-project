-- Enable Realtime for Notifications and Profiles
-- Purpose: Allow the UI to update instantly (XP change, new notification) without page reload.

BEGIN;
  -- Check if publication exists, if not create it (standard Supabase setup usually has it)
  -- We just add the tables.
  
  -- Enable for Notifications (Bell icon)
  ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
  
  -- Enable for Profiles (XP/Level display)
  ALTER PUBLICATION supabase_realtime ADD TABLE profiles;
COMMIT;
