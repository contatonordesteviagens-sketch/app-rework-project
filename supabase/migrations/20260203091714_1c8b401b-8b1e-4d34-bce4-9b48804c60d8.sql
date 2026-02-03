-- Adiciona coluna para armazenar mapeamento de emojis por categoria no perfil
-- Formato JSONB: {"VIDEO_EDITOR": "🎬", "TRAFFIC_MANAGER": "📊", ...}
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS category_emojis JSONB DEFAULT '{}'::jsonb;