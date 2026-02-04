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
  const { user, profile } = useAuth();
  const [stats, setStats] = useState<GamificationStats>({
    streak_count: 0,
    last_active_date: null,
    level: 1,
    xp: 0,
    next_level_xp: 100
  });
  const [isLoading, setIsLoading] = useState(true);

  const checkStreak = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    try {
      // Use profile data directly since streak_count doesn't exist in DB yet
      // We'll use profile's level and xp if available
      if (profile) {
        setStats({
          streak_count: 1, // Placeholder - streak tracking not in DB yet
          last_active_date: new Date().toISOString(),
          level: profile.level || 1,
          xp: profile.xp || 0,
          next_level_xp: ((profile.level || 1) + 1) * 100
        });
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
    } else {
      setIsLoading(false);
    }
  }, [user, profile]);

  return {
    stats,
    isLoading,
    checkStreak
  };
};
