export enum ServiceCategory {
  VIDEO_EDITOR = 'Editor de Vídeo',
  TRAFFIC_MANAGER = 'Gestor de Tráfego',
  COPYWRITER = 'Copywriter',
  WRITER = 'Redator',
  INFLUENCER = 'Influenciador',
  UGC = 'UGC Creator',
  AI_AUTOMATION = 'Automação IA',
  SOCIAL_MEDIA = 'Gestão de Redes Sociais',
  SAC_20 = 'Monitoramento/SAC 2.0',
  GOOGLE_ADS = 'Google Ads',
  EMAIL_MARKETING = 'E-mail Marketing',
  DESIGN_GRAPHIC = 'Design Gráfico',
  SITES_LP = 'Criação de Sites/LP',
  APP_DEV = 'Desenvolvimento de Apps',
  DIGITAL_ANALYTICS = 'Digital Analytics'
}

export type UserType = 'PROFESSIONAL' | 'CLIENT';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  type: UserType;
  credits: number;
  location: string;
  bio: string;
  verified?: boolean;
  rating?: number;
  completedProjects?: number;
}

export interface BasePost {
  id: string;
  userId: string;
  category: ServiceCategory;
  location: string;
  timestamp: string;
  description: string;
  type: 'SERVICE' | 'OPPORTUNITY';
  isHighlighted?: boolean;
}

export interface ServicePost extends BasePost {
  type: 'SERVICE';
  yearsExperience: number;
  priceMin: number;
  priceMax: number;
  instagramHandle: string;
  ranking: number;
  rating: number;
}

export interface OpportunityPost extends BasePost {
  type: 'OPPORTUNITY';
  title: string;
  budget: number;
}

export type Post = ServicePost | OpportunityPost;

export interface FilterState {
  search: string;
  category: string;
  location: string;
  type: 'ALL' | 'SERVICE' | 'OPPORTUNITY';
  minPrice: number;
  maxPrice: number;
}
