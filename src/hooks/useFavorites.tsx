import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface Favorite {
  id: string;
  user_id: string;
  post_id: string;
  created_at: string;
}

export function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchFavorites = useCallback(async () => {
    if (!user) return;

    setIsLoading(true);
    const { data, error } = await supabase
      .from('favorites')
      .select('post_id')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching favorites:', error);
    } else {
      setFavorites(data.map((f: { post_id: string }) => f.post_id));
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user, fetchFavorites]);

  const toggleFavorite = async (postId: string) => {
    if (!user) return { error: new Error('Not authenticated') };

    const isFavorited = favorites.includes(postId);

    if (isFavorited) {
      // Remove favorite
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('post_id', postId);

      if (!error) {
        setFavorites(prev => prev.filter(id => id !== postId));
      }
      return { error };
    } else {
      // Add favorite
      const { error } = await supabase
        .from('favorites')
        .insert({ user_id: user.id, post_id: postId });

      if (!error) {
        setFavorites(prev => [...prev, postId]);
      }
      return { error };
    }
  };

  const isFavorited = (postId: string) => favorites.includes(postId);

  return {
    favorites,
    isLoading,
    fetchFavorites,
    toggleFavorite,
    isFavorited
  };
}
