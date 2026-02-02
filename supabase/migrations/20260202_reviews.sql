
-- Reviews table for user reputation
create table if not exists reviews (
  id uuid default gen_random_uuid() primary key,
  reviewer_id uuid references profiles(user_id) not null,
  reviewed_id uuid references profiles(user_id) not null,
  rating integer check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamptz default now(),
  constraint unique_review unique(reviewer_id, reviewed_id)
);

-- Policy: Anyone can read reviews
create policy "Reviews are public" on reviews for select using (true);

-- Policy: Authenticated users can create reviews
create policy "Users can review others" on reviews for insert with check (auth.uid() = reviewer_id);

-- Policy: Users can update their own reviews
create policy "Users can update own reviews" on reviews for update using (auth.uid() = reviewer_id);

-- Add average_rating field to profiles for easier querying (optional, but good for performance)
-- For now we'll calculate on the fly or just rely on the reviews table
