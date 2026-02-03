// Category Colors Mapping
export const CATEGORY_COLORS = {
    TECH: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-600',
        border: 'border-blue-500/20',
        icon: '💻'
    },
    DESIGN: {
        bg: 'bg-purple-500/10',
        text: 'text-purple-600',
        border: 'border-purple-500/20',
        icon: '🎨'
    },
    MARKETING: {
        bg: 'bg-pink-500/10',
        text: 'text-pink-600',
        border: 'border-pink-500/20',
        icon: '📱'
    },
    CONSULTING: {
        bg: 'bg-orange-500/10',
        text: 'text-orange-600',
        border: 'border-orange-500/20',
        icon: '💼'
    },
    EDUCATION: {
        bg: 'bg-green-500/10',
        text: 'text-green-600',
        border: 'border-green-500/20',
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

export const getCategoryColor = (category: string) => {
    return CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || CATEGORY_COLORS.OTHER;
};
