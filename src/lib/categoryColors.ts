// Category Colors Mapping
// User Request:
// - Editor de vídeo: Azul
// - Gestor de tráfego: Verde
// - Design Gráfico: Roxo

export const CATEGORY_COLORS = {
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

// Mapeamento de categorias específicas do app para os grupos de cores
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

export const getCategoryColor = (category: string) => {
    // 1. Tenta encontrar pelo mapeamento específico
    const group = CATEGORY_GROUP_MAP[category];
    if (group && CATEGORY_COLORS[group]) {
        return CATEGORY_COLORS[group];
    }

    // 2. Tenta encontrar pelo nome direto (fallback)
    if (CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS]) {
        return CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS];
    }

    // 3. Retorna padrão
    return CATEGORY_COLORS.OTHER;
};
