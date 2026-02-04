-- 1. Add affiliate balance and PIX key to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS affiliate_balance NUMERIC(10,2) DEFAULT 0.00,
ADD COLUMN IF NOT EXISTS pix_key TEXT,
ADD COLUMN IF NOT EXISTS pix_key_type TEXT; -- e.g., 'CPF', 'EMAIL', 'PHONE', 'RANDOM'

-- 2. Create Withdrawals table
CREATE TABLE IF NOT EXISTS public.withdrawals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(user_id) NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    pix_key TEXT NOT NULL,
    pix_key_type TEXT,
    status TEXT DEFAULT 'pending', -- pending, paid, rejected
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for withdrawals
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own withdrawals"
    ON public.withdrawals FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert withdrawals"
    ON public.withdrawals FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 3. Update Reward Function to pay in CASH (Balance) instead of Credits
CREATE OR REPLACE FUNCTION process_affiliate_reward()
RETURNS TRIGGER AS $$
DECLARE
  referrer_id UUID;
  commission_amount NUMERIC(10,2);
BEGIN
  -- Only process if status is 'completed' (paid) and it's not an affiliate reward itself
  IF NEW.status = 'completed' AND NEW.amount > 0 THEN
    
    -- Find if the user was invited by someone
    SELECT referred_by INTO referrer_id
    FROM public.profiles
    WHERE user_id = NEW.user_id;

    -- If there is a referrer, give them 10% of the PAYMENT AMOUNT (Cash)
    IF referrer_id IS NOT NULL THEN
      -- Calculate 10% of the Transaction Amount
      commission_amount := ROUND((NEW.amount * 0.10), 2);

      IF commission_amount > 0 THEN
        -- 1. Add to Affiliate Balance
        UPDATE public.profiles
        SET affiliate_balance = COALESCE(affiliate_balance, 0) + commission_amount
        WHERE user_id = referrer_id;

        -- 2. Log the reward transaction (Optional, but good for history)
        -- We insert with amount=0 for the user, but maybe we should track it differently?
        -- Let's keep using transactions table but mark it clearly.
        -- Actually, keeping it in transactions might be confusing if 'amount' implies payment by user.
        -- Let's NOT insert into transactions for the referrer to avoid double counting 'revenue'.
        -- Instead, we just updated the balance. The 'withdrawals' table tracks the cash out.
        
        -- OPTIONAL: Create a notification (if we had a notifications table)
      END IF;
    END IF;

  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
