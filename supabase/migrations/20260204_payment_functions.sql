-- Payment System Tables and Functions
-- Checks if transaction tables and RPC functions exist, creating them if missing.

-- 1. Create Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    credits INTEGER NOT NULL,
    provider_id TEXT, -- Stripe Session ID
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own transactions
CREATE POLICY "Users can view own transactions"
    ON transactions FOR SELECT
    USING (auth.uid() = user_id);

-- Policy: Service Role can insert/update (for Webhook)
CREATE POLICY "Service role can manage transactions"
    ON transactions
    TO service_role
    USING (true)
    WITH CHECK (true);

-- 2. Create increment_credits RPC Function
-- Accessible by the webhook (service role) to safely add credits
CREATE OR REPLACE FUNCTION increment_credits(user_id_input UUID, amount INTEGER)
RETURNS void AS $$
BEGIN
    UPDATE profiles
    SET credits = COALESCE(credits, 0) + amount
    WHERE user_id = user_id_input;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
