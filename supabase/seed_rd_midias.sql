-- Inserir serviços da RD Mídias (Seed Data)

-- 1. Gestão de Tráfego Pago
INSERT INTO posts (
    created_at, title, description, category, type, price_min, price_max, 
    user_id, status, is_highlighted, budget
) VALUES (
    NOW(),
    'Gestão de Tráfego Pago (Google & Meta Ads)',
    'Campanhas no Google Ads e Meta Ads com ROI garantido. Aumente suas vendas com anúncios estratégicos. Relatórios semanais inclusos. Ideal para e-commerce e serviços locais.',
    'MARKETING', -- assumindo que CATEGORY_OPTIONS tem MARKETING ou similar
    'SERVICE',
    500,
    1500,
    'USER_ID_PLACEHOLDER', -- Será substituído pelo seu ID real se rodar via App, ou precisa pegar do auth.uid()
    'ACTIVE',
    true, -- Destaque para testes
    0
);

-- 2. Criação de Sites
INSERT INTO posts (
    created_at, title, description, category, type, price_min, price_max, 
    user_id, status, is_highlighted, budget
) VALUES (
    NOW() - interval '1 hour',
    'Criação de Sites Profissionais e Landing Pages',
    'Desenvolvimento de sites responsivos com SEO otimizado. Entrega em 15 dias. Domínio e hospedagem grátis no 1° ano. Tecnologias modernas (React/Next.js).',
    'DEVELOPMENT',
    'SERVICE',
    1200,
    3000,
    'USER_ID_PLACEHOLDER',
    'ACTIVE',
    false,
    0
);

-- 3. Social Media
INSERT INTO posts (
    created_at, title, description, category, type, price_min, price_max, 
    user_id, status, is_highlighted, budget
) VALUES (
    NOW() - interval '2 hours',
    'Social Media Completo (12 posts/mês)',
    '12 posts mensais + stories + análise de métricas. Conteúdo criativo que engaja e converte. Atendemos todo Brasil. Inclui design e copywriting.',
    'CONTENT',
    'SERVICE',
    600,
    1000,
    'USER_ID_PLACEHOLDER',
    'ACTIVE',
    true,
    0
);
