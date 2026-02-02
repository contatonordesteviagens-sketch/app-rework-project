import { Post, ServiceCategory } from '@/types';

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    type: 'SERVICE',
    category: ServiceCategory.AI_AUTOMATION,
    yearsExperience: 3,
    priceMin: 2000,
    priceMax: 8000,
    instagramHandle: '@ia_creator',
    location: 'Remoto',
    description: 'Transformo seu negócio com agentes de IA personalizados. Atendimento 24/7 e automação de CRM. 🤖✨',
    timestamp: '1h',
    ranking: 1,
    rating: 4.9,
    isHighlighted: true
  },
  {
    id: 'p2',
    userId: 'u2',
    type: 'OPPORTUNITY',
    title: 'Landing Page de Alta Conversão',
    description: 'Preciso de um designer para criar uma LP em React/NextJS para produto de emagrecimento. 🚀',
    budget: 1500,
    category: ServiceCategory.SITES_LP,
    location: 'São Paulo, SP',
    timestamp: '3h'
  },
  {
    id: 'p3',
    userId: 'u3',
    type: 'SERVICE',
    category: ServiceCategory.GOOGLE_ADS,
    yearsExperience: 6,
    priceMin: 3000,
    priceMax: 15000,
    instagramHandle: '@ads_master',
    location: 'Curitiba, PR',
    description: 'Gestão de tráfego profissional para e-commerce. ROI médio de 5.5 nos últimos 12 meses. 📈💰',
    timestamp: '5h',
    ranking: 2,
    rating: 5.0
  },
  {
    id: 'p4',
    userId: 'u4',
    type: 'SERVICE',
    category: ServiceCategory.VIDEO_EDITOR,
    yearsExperience: 4,
    priceMin: 800,
    priceMax: 3500,
    instagramHandle: '@edit_pro',
    location: 'Rio de Janeiro, RJ',
    description: 'Edição de vídeos para YouTube, TikTok e Reels. Cortes dinâmicos e motion graphics. 🎬',
    timestamp: '8h',
    ranking: 5,
    rating: 4.8
  },
  {
    id: 'p5',
    userId: 'u5',
    type: 'OPPORTUNITY',
    title: 'Copywriter para Lançamento',
    description: 'Procuro copywriter experiente em lançamentos digitais. Experiência com PLR é diferencial.',
    budget: 3000,
    category: ServiceCategory.COPYWRITER,
    location: 'Remoto',
    timestamp: '12h'
  },
  {
    id: 'p6',
    userId: 'u6',
    type: 'SERVICE',
    category: ServiceCategory.SOCIAL_MEDIA,
    yearsExperience: 5,
    priceMin: 1500,
    priceMax: 4000,
    instagramHandle: '@social_queen',
    location: 'Belo Horizonte, MG',
    description: 'Gestão completa de redes sociais. Planejamento, criação de conteúdo e análise de métricas. 📱',
    timestamp: '1d',
    ranking: 3,
    rating: 4.7
  }
];
