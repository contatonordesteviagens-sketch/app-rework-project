-- Logic for Affiliate Rewards (10% Commission)

-- 1. Create function to process the reward
CREATE OR REPLACE FUNCTION process_affiliate_reward()
RETURNS TRIGGER AS $$
DECLARE
  referrer_id UUID;
  commission_amount INTEGER;
BEGIN
  -- Only process if status is 'completed' (paid) and it's not an affiliate reward itself
  -- Assuming 'amount' > 0 implies a purchase.
  IF NEW.status = 'completed' AND NEW.amount > 0 THEN
    
    -- Find if the user was invited by someone
    SELECT referred_by INTO referrer_id
    FROM public.profiles
    WHERE user_id = NEW.user_id;

    -- If there is a referrer, give them 10%
    IF referrer_id IS NOT NULL THEN
      -- Calculate 10% of the credits bought
      commission_amount := FLOOR(NEW.credits * 0.10);

      IF commission_amount > 0 THEN
        -- 1. Give credits to referrer
        UPDATE public.profiles
        SET credits = credits + commission_amount
        WHERE user_id = referrer_id;

        -- 2. Log the reward transaction for the referrer
        INSERT INTO public.transactions (user_id, amount, credits, status, provider_id)
        VALUES (
          referrer_id, 
          0, -- No money paid by referrer
          commission_amount, 
          'completed',
          'AFFILIATE_REWARD_' || NEW.id -- Link to original transaction
        );
      END IF;
    END IF;

  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Create Trigger on Transactions table
-- This assumes 'transactions' table exists from previous step or payment_functions.sql
-- We trigger AFTER INSERT or UPDATE because we need to know the final status.
DROP TRIGGER IF EXISTS on_transaction_completed_reward ON public.transactions;

CREATE TRIGGER on_transaction_completed_reward
AFTER INSERT OR UPDATE ON public.transactions
FOR EACH ROW
EXECUTE FUNCTION process_affiliate_reward();
