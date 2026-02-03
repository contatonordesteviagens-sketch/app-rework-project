// Category Colors Mapping
// Each category has a theme group with colors and a default emoji
// User can override the emoji via their profile's category_emojis field

export interface CategoryColorDef {
  bg: string;
  text: string;
  border: string;
  icon: string; // default emoji
}

export const CATEGORY_COLORS: Record<string, CategoryColorDef> = {
  // VIDEO / TECH -> AZUL
  TECH: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-600',
    border: 'border-blue-500/20',
    icon: '🎥'
  },
  // MARKETING / TRAFFIC -> VERDE
  MARKETING: {
    bg: 'bg-green-500/10',
    text: 'text-green-600',
    border: 'border-green-500/20',
    icon: '📈'
  },
  // DESIGN -> ROXO
  DESIGN: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-600',
    border: 'border-purple-500/20',
    icon: '🎨'
  },
  // OTHERS
  CONSULTING: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-600',
    border: 'border-orange-500/20',
    icon: '💼'
  },
  EDUCATION: {
    bg: 'bg-yellow-500/10',
    text: 'text-yellow-600',
    border: 'border-yellow-500/20',
    icon: '📚'
  },
  HEALTH: {
    bg: 'bg-red-500/10',
    text: 'text-red-600',
    border: 'border-red-500/20',
    icon: '❤️'
  },
  LEGAL: {
    bg: 'bg-indigo-500/10',
    text: 'text-indigo-600',
    border: 'border-indigo-500/20',
    icon: '⚖️'
  },
  FINANCE: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-600',
    border: 'border-emerald-500/20',
    icon: '💰'
  },
  OTHER: {
    bg: 'bg-gray-500/10',
    text: 'text-gray-600',
    border: 'border-gray-500/20',
    icon: '📦'
  }
};

// Mapeamento de categorias do DB para grupos de cores
const CATEGORY_GROUP_MAP: Record<string, keyof typeof CATEGORY_COLORS> = {
  // Azul - Tech/Video
  'VIDEO_EDITOR': 'TECH',
  'APP_DEV': 'TECH',
  'SITES_LP': 'TECH',
  'AI_AUTOMATION': 'TECH',
  'DIGITAL_ANALYTICS': 'TECH',

  // Verde - Marketing/Tráfego
  'TRAFFIC_MANAGER': 'MARKETING',
  'EMAIL_MARKETING': 'MARKETING',
  'SOCIAL_MEDIA': 'MARKETING',
  'INFLUENCER': 'MARKETING',
  'UGC': 'MARKETING',
  'GOOGLE_ADS': 'MARKETING',

  // Roxo - Design
  'DESIGN_GRAPHIC': 'DESIGN',

  // Outros
  'COPYWRITER': 'CONSULTING',
  'WRITER': 'CONSULTING',
  'SAC_20': 'CONSULTING'
};

// Emojis padrão por categoria específica (fallback se não houver emoji customizado)
export const DEFAULT_CATEGORY_EMOJIS: Record<string, string> = {
  'VIDEO_EDITOR': '🎬',
  'TRAFFIC_MANAGER': '📊',
  'COPYWRITER': '✍️',
  'WRITER': '📝',
  'INFLUENCER': '⭐',
  'UGC': '📱',
  'AI_AUTOMATION': '🤖',
  'SOCIAL_MEDIA': '📲',
  'SAC_20': '💬',
  'GOOGLE_ADS': '🎯',
  'EMAIL_MARKETING': '📧',
  'DESIGN_GRAPHIC': '🎨',
  'SITES_LP': '🌐',
  'APP_DEV': '📱',
  'DIGITAL_ANALYTICS': '📈'
};

/**
 * Retorna cores e emoji padrão de uma categoria
 * @param category - Chave da categoria (ex: VIDEO_EDITOR)
 * @param customEmojiMap - Opcional: mapa de emojis customizados do perfil
 */
export const getCategoryColor = (
  category: string,
  customEmojiMap?: Record<string, string>
): CategoryColorDef => {
  // 1. Determina grupo de cores
  const group = CATEGORY_GROUP_MAP[category];
  const colorDef = group && CATEGORY_COLORS[group]
    ? { ...CATEGORY_COLORS[group] }
    : { ...CATEGORY_COLORS.OTHER };

  // 2. Define emoji: customizado > padrão específico > padrão do grupo
  if (customEmojiMap && customEmojiMap[category]) {
    colorDef.icon = customEmojiMap[category];
  } else if (DEFAULT_CATEGORY_EMOJIS[category]) {
    colorDef.icon = DEFAULT_CATEGORY_EMOJIS[category];
  }

  return colorDef;
};
