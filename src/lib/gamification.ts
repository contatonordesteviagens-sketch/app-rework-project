// Gamification utility functions for XP and leveling

/**
 * Calculate level from XP using sqrt formula
 * Level = floor(sqrt(XP / 100)) + 1
 */
export function calculateLevel(xp: number): number {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
}

/**
 * Get XP threshold for a given level
 */
export function getLevelThreshold(level: number): number {
    return Math.pow(level - 1, 2) * 100;
}

/**
 * Get XP needed for next level
 */
export function getNextLevelThreshold(currentLevel: number): number {
    return getLevelThreshold(currentLevel + 1);
}

/**
 * Get progress percentage to next level (0-100)
 */
export function getProgressToNextLevel(currentXp: number, currentLevel: number): number {
    const currentThreshold = getLevelThreshold(currentLevel);
    const nextThreshold = getNextLevelThreshold(currentLevel);
    const xpInCurrentLevel = currentXp - currentThreshold;
    const xpNeededForNextLevel = nextThreshold - currentThreshold;

    const progress = (xpInCurrentLevel / xpNeededForNextLevel) * 100;
    return Math.min(Math.max(progress, 0), 100); // Clamp between 0-100
}

/**
 * Get level tier (Bronze, Silver, Gold, Diamond)
 */
export function getLevelTier(level: number): {
    name: string;
    color: string;
    emoji: string;
} {
    if (level >= 10) return { name: 'Diamante', color: '#60A5FA', emoji: '💎' };
    if (level >= 7) return { name: 'Ouro', color: '#FBBF24', emoji: '🥇' };
    if (level >= 4) return { name: 'Prata', color: '#9CA3AF', emoji: '🥈' };
    return { name: 'Bronze', color: '#CD7F32', emoji: '🥉' };
}

/**
 * XP rewards for different actions
 */
export const XP_REWARDS = {
    POST_CREATED: 10,
    CREDIT_PURCHASED: 5,
    PROFILE_VIEWED: 2,
    WHATSAPP_CLICKED: 15,
    POST_HIGHLIGHTED: 20,
    PROFILE_COMPLETED: 25,
    PROFILE_SHARED: 15,
} as const;
