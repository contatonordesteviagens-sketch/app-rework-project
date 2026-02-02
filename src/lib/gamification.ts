export const LEVEL_THRESHOLDS: Record<number, number> = {
    1: 0,
    2: 100,
    3: 300,
    4: 600,
    5: 1000,
    6: 2000,
    7: 5000,
    8: 10000,
    9: 25000,
    10: 50000
};

export const XP_REWARDS = {
    CLICK_RECEIVED: 5,
    POST_CREATED: 50,
    PROFILE_SHARED: 10,
    PROFILE_COMPLETED: 20
};

export const calculateLevel = (xp: number): number => {
    let level = 1;
    for (const [lvl, threshold] of Object.entries(LEVEL_THRESHOLDS)) {
        if (xp >= threshold) {
            level = Math.max(level, parseInt(lvl));
        }
    }
    return level;
};

export const getNextLevelThreshold = (currentLevel: number): number => {
    return LEVEL_THRESHOLDS[currentLevel + 1] || LEVEL_THRESHOLDS[currentLevel] * 2;
};

export const getProgressToNextLevel = (xp: number, currentLevel: number) => {
    const currentThreshold = LEVEL_THRESHOLDS[currentLevel];
    const nextThreshold = getNextLevelThreshold(currentLevel);

    const progress = ((xp - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
    return Math.min(Math.max(progress, 0), 100);
};
