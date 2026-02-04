-- ============================================
-- SISTEMA COMPLETO DE AFILIADOS + PAGAMENTO EM DINHEIRO
-- Execute este SQL no Supabase SQL Editor
-- ============================================

-- 1. Adicionar colunas de afiliados na tabela profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS referral_code TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS referred_by TEXT,
ADD COLUMN IF NOT EXISTS affiliate_balance NUMERIC(10,2) DEFAULT 0.00,
ADD COLUMN IF NOT EXISTS pix_key TEXT,
ADD COLUMN IF NOT EXISTS pix_key_type TEXT;

-- 2. Criar função para gerar códigos únicos de afiliado
CREATE OR REPLACE FUNCTION generate_referral_code() 
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := 'REF-';
  i INTEGER;
BEGIN
  FOR i IN 1..6 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- 3. Gerar códigos para usuários existentes que não têm
UPDATE public.profiles 
SET referral_code = generate_referral_code() 
WHERE referral_code IS NULL;

-- 4. Criar trigger para gerar código automaticamente em novos usuários
CREATE OR REPLACE FUNCTION auto_generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := generate_referral_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_auto_referral_code ON public.profiles;
CREATE TRIGGER trigger_auto_referral_code
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_generate_referral_code();

-- 5. Criar tabela de saques (withdrawals)
CREATE TABLE IF NOT EXISTS public.withdrawals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(user_id) NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    pix_key TEXT NOT NULL,
    pix_key_type TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. RLS para tabela withdrawals
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own withdrawals" ON public.withdrawals;
CREATE POLICY "Users can view own withdrawals"
    ON public.withdrawals FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert withdrawals" ON public.withdrawals;
CREATE POLICY "Users can insert withdrawals"
    ON public.withdrawals FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 7. Função para processar comissão de afiliado (10% em DINHEIRO)
CREATE OR REPLACE FUNCTION process_affiliate_reward()
RETURNS TRIGGER AS $$
DECLARE
  referrer_id UUID;
  commission_amount NUMERIC(10,2);
BEGIN
  -- Só processar se o status mudou para 'completed'
  IF NEW.status = 'completed' AND OLD.status != 'completed' AND NEW.amount > 0 THEN
    
    -- Buscar quem indicou este usuário
    SELECT referred_by INTO referrer_id
    FROM public.profiles
    WHERE user_id = NEW.user_id;

    -- Se existe um indicador, pagar comissão
    IF referrer_id IS NOT NULL THEN
      -- Calcular 10% do valor da transação
      commission_amount := ROUND((NEW.amount * 0.10), 2);

      IF commission_amount > 0 THEN
        -- Adicionar ao saldo de afiliado
        UPDATE public.profiles
        SET affiliate_balance = COALESCE(affiliate_balance, 0) + commission_amount
        WHERE user_id = referrer_id;
      END IF;
    END IF;

  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Criar trigger na tabela transactions
DROP TRIGGER IF EXISTS trigger_affiliate_reward ON public.transactions;
CREATE TRIGGER trigger_affiliate_reward
  AFTER UPDATE ON public.transactions
  FOR EACH ROW
  EXECUTE FUNCTION process_affiliate_reward();

-- ============================================
-- VERIFICAÇÃO (Execute para testar)
-- ============================================
-- SELECT referral_code, referred_by, affiliate_balance FROM profiles LIMIT 5;
-- SELECT * FROM withdrawals;
