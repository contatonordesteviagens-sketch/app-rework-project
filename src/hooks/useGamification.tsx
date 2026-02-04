import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface GamificationStats {
    streak_count: number;
    last_active_date: string | null;
    level: number;
    xp: number;
    next_level_xp: number;
}

export const useGamification = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<GamificationStats>({
        streak_count: 0,
        last_active_date: null,
        level: 1,
        xp: 0,
        next_level_xp: 100
    });
    const [isLoading, setIsLoading] = useState(true);

    const checkStreak = async () => {
        if (!user) return;

        try {
            // Call the database function to update streak logic securely
            const { error } = await supabase.rpc('check_daily_streak');
            if (error) console.error('Error checking streak:', error);

            // Fetch updated profile stats
            const { data, error: profileError } = await supabase
                .from('profiles')
                .select('streak_count, last_active_date, level, credits') // Assuming credits/xp logic exists or will exist
                .eq('user_id', user.id)
                .single();

            if (data) {
                setStats(prev => ({
                    ...prev,
                    streak_count: data.streak_count || 0,
                    last_active_date: data.last_active_date,
                    level: (data as any).level || 1, // Fallback if column missing
                    xp: (data as any).xp || 0
                }));
            }
        } catch (err) {
            console.error('Gamification Error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            checkStreak();
        }
    }, [user]);

    return {
        stats,
        isLoading,
        checkStreak
    };
};
