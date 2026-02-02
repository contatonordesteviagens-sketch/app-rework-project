-- Enable RLS on profiles if not already enabled
alter table profiles enable row level security;

-- Policy: Admins can update any profile (e.g. to ban)
create policy "Admins can update users"
on profiles
for update
using (
  (select is_admin from profiles where user_id = auth.uid()) = true
);

-- Policy: Admins can delete any profile
create policy "Admins can delete users"
on profiles
for delete
using (
  (select is_admin from profiles where user_id = auth.uid()) = true
);

-- Policy: Admins can delete posts
create policy "Admins can delete posts"
on posts
for delete
using (
  (select is_admin from profiles where user_id = auth.uid()) = true
);

-- CRITICAL: Set the specific user as Admin manually first
-- Replace 'USER_ID_GOES_HERE' with the actual UUID from Supabase Auth
-- update profiles set is_admin = true where user_id = 'USER_ID_GOES_HERE';
