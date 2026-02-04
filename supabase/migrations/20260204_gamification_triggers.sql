-- Migration: Fix Triggers for Gamification and Notifications (V2 - Fixed)
-- Created: 2026-02-04
-- Purpose: Unify XP/Notification logic using the correct 'favorites' table.

-- 1. Limpeza de funções antigas (SEM tocar na tabela likes que não existe)
DROP TRIGGER IF EXISTS on_post_created ON posts;
DROP FUNCTION IF EXISTS handle_xp_gain();
-- DROP TRIGGER IF EXISTS on_like_created ON likes; -- REMOVIDO: Causa erro se tabela não existe
DROP FUNCTION IF EXISTS handle_new_notification();

-- 2. Atualizar função de eventos para incluir 'post_favorited'
CREATE OR REPLACE FUNCTION track_event(
    target_user_id UUID, 
    event_type TEXT
)
RETURNS void AS $$
DECLARE
    xp_reward INTEGER := 0;
BEGIN
    CASE event_type
        WHEN 'profile_viewed' THEN xp_reward := 2;
        WHEN 'whatsapp_clicked' THEN xp_reward := 15;
        WHEN 'post_created' THEN xp_reward := 10;
        WHEN 'credit_purchased' THEN xp_reward := 5;
        WHEN 'post_highlighted' THEN xp_reward := 20;
        WHEN 'post_favorited' THEN xp_reward := 5;
        ELSE xp_reward := 0;
    END CASE;
    
    PERFORM add_xp(target_user_id, xp_reward, event_type);
    
    IF event_type = 'profile_viewed' THEN
        UPDATE profiles SET profile_views = profile_views + 1 WHERE user_id = target_user_id;
    ELSIF event_type = 'whatsapp_clicked' THEN
        UPDATE profiles SET whatsapp_clicks = whatsapp_clicks + 1 WHERE user_id = target_user_id;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- 3. Trigger para Novos Posts
CREATE OR REPLACE FUNCTION trigger_on_post_created()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM track_event(NEW.user_id, 'post_created');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_post_created
    AFTER INSERT ON posts
    FOR EACH ROW EXECUTE FUNCTION trigger_on_post_created();

-- 4. Trigger para Favoritos (Notificação + XP)
CREATE OR REPLACE FUNCTION trigger_on_post_favorited()
RETURNS TRIGGER AS $$
DECLARE
    post_owner_id UUID;
BEGIN
    SELECT user_id INTO post_owner_id FROM posts WHERE id = NEW.post_id;

    IF post_owner_id IS NOT NULL AND post_owner_id != NEW.user_id THEN
        PERFORM track_event(post_owner_id, 'post_favorited');

        INSERT INTO notifications (user_id, title, message, type, link)
        VALUES (
            post_owner_id,
            'Novo Favorito! ⭐',
            'Alguém adicionou sua publicação aos favoritos.',
            'FAVORITE',
            '/post/' || NEW.post_id
        );
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_favorite_created ON favorites;
CREATE TRIGGER on_favorite_created
    AFTER INSERT ON favorites
    FOR EACH ROW EXECUTE FUNCTION trigger_on_post_favorited();
