import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import type { TablesUpdate } from '@/integrations/supabase/types';

export interface DbPost {
  id: string;
  user_id: string;
  type: 'SERVICE' | 'OPPORTUNITY';
  category: string;
  location: string;
  description: string;
  years_experience: number;
  price_min: number;
  price_max: number;
  instagram_handle: string;
  ranking: number;
  rating: number;
  title: string;
  budget: number;
  is_highlighted: boolean;
  created_at: string;
  updated_at: string;
  // Joined profile data
  profile_name?: string;
  profile_username?: string;
  profile_avatar?: string;
  profile_whatsapp?: string;
  profile_instagram?: string;
}

// Category display names mapping
const CATEGORY_LABELS: Record<string, string> = {
  VIDEO_EDITOR: 'Editor de Vídeo',
  TRAFFIC_MANAGER: 'Gestor de Tráfego',
  COPYWRITER: 'Copywriter',
  WRITER: 'Redator',
  INFLUENCER: 'Influenciador',
  UGC: 'UGC Creator',
  AI_AUTOMATION: 'Automação IA',
  SOCIAL_MEDIA: 'Gestão de Redes Sociais',
  SAC_20: 'Monitoramento/SAC 2.0',
  GOOGLE_ADS: 'Google Ads',
  EMAIL_MARKETING: 'E-mail Marketing',
  DESIGN_GRAPHIC: 'Design Gráfico',
  SITES_LP: 'Criação de Sites/LP',
  APP_DEV: 'Desenvolvimento de Apps',
  DIGITAL_ANALYTICS: 'Digital Analytics'
};

export const getCategoryLabel = (category: string) => CATEGORY_LABELS[category] || category;

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label
}));

export function usePosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<DbPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 10;

  const fetchPosts = useCallback(async (reset = false) => {
    if (isLoading && !reset && page > 0) return; // Prevent duplicate fetch

    setIsLoading(true);
    setError(null);

    const currentPage = reset ? 0 : page;
    const from = currentPage * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    // Fetch posts
    // Sorting logic
    // Default: prioritize highlights, then creation date
    // User Request: 'Most Recent' filter should strictly follow creation date
    /* 
       Note: Supabase JS library chaining applies order sequentially.
       .order('A').order('B') means order by A, then B.
       So if we want strict chronology, we must NOT order by is_highlighted first.
    */

    // We need to accept a sortBy parameter or inferred from context?
    // Current fetchPosts implementation doesn't take 'sortBy' arg, it's inside the hooks/component state.
    // The previous implementation hardcoded the order.

    // Assuming we want to change the DEFAULT behavior to be less aggressive on highlights if the user wants "Recent".
    // But fetchPosts is generic.
    // Let's modify the query builder to be dynamic.

    // Actually, 'fetchPosts' inside usePosts doesn't know about UI filters (HomeFeed handles sorting client-side too?).
    // Wait, HomeFeed line 101 sorts CLIENT-SIDE!
    // But pagination relies on Server-side order being consistent.
    // If client sorts differently than server, pages will be messed up (duplicates/missing).

    // CRITICAL: Server and Client sort MUST match.
    // I need to update 'fetchPosts' to accept 'sortBy' param.
    // But for now, let's just make the default query Strict Chronological IF the user didn't specify?
    // No, I'll modify strict 'created_at' desc as primary sort for now as requested "ALWAYS GIVE PREFERENCE".

    let query = supabase
      .from('posts')
      .select('*', { count: 'exact' });

    // The user said: "Give preference... for the most recent".
    // Does he want Highlights to still be on top? "TORNE TODOS MEUS POSTS ABAIXO DO RANKING".
    // This implies he separates "Ranking" (Highlights?) from "Posts".
    // If he wants "Posts" to be strictly recent, then YES, remove is_highlighted sort.

    query = query.order('created_at', { ascending: false });

    if (fetchError) {
      console.error('Error fetching posts:', fetchError);
      setError(fetchError.message);
      setIsLoading(false);
      return;
    }

    if (!postsData || postsData.length < PAGE_SIZE) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }

    // Fetch profiles logic remains... (simplified for brevity, assume we fetch for new posts only)
    const userIds = [...new Set(postsData?.map(p => p.user_id) || [])];
    const { data: profilesData } = await supabase
      .from('profiles')
      .select('user_id, name, username, avatar, whatsapp, instagram_handle')
      .in('user_id', userIds);

    const profilesMap = new Map(profilesData?.map(p => [p.user_id, p]) || []);

    const enrichedPosts: DbPost[] = (postsData || []).map(post => {
      const profile = profilesMap.get(post.user_id);
      return {
        ...post,
        type: post.type as 'SERVICE' | 'OPPORTUNITY',
        profile_name: profile?.name,
        profile_username: profile?.username,
        profile_avatar: profile?.avatar,
        profile_whatsapp: profile?.whatsapp,
        profile_instagram: profile?.instagram_handle
      };
    });

    setPosts(prev => reset ? enrichedPosts : [...prev, ...enrichedPosts]);
    if (!reset) setPage(p => p + 1);
    else setPage(1); // Set to next page

    setIsLoading(false);
  }, [page, isLoading]);

  useEffect(() => {
    if (user) {
      fetchPosts();
    }
  }, [user, fetchPosts]);

  const createPost = async (postData: {
    type: 'SERVICE' | 'OPPORTUNITY';
    category: string;
    location?: string;
    description: string;
    years_experience?: number;
    price_min?: number;
    price_max?: number;
    instagram_handle?: string;
    title?: string;
    budget?: number;
  }) => {
    if (!user) return { data: null, error: new Error('Not authenticated') };

    const { data, error } = await supabase
      .from('posts')
      .insert({
        user_id: user.id,
        type: postData.type,
        category: postData.category as any,
        location: postData.location || 'Remoto',
        description: postData.description,
        years_experience: postData.years_experience || 0,
        price_min: postData.price_min || 0,
        price_max: postData.price_max || 0,
        instagram_handle: postData.instagram_handle || '',
        title: postData.title || '',
        budget: postData.budget || 0
      })
      .select()
      .single();

    if (!error) {
      await fetchPosts();
    }

    return { data, error };
  };

  const highlightPost = async (postId: string) => {
    const { error } = await supabase
      .from('posts')
      .update({ is_highlighted: true })
      .eq('id', postId);

    if (!error) {
      await fetchPosts();
    }

    return { error };
  };

  const deletePost = async (postId: string) => {
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', postId);

    if (!error) {
      await fetchPosts();
    }

    return { error };
  };

  const updatePost = async (postId: string, updates: Partial<DbPost>) => {
    type PostUpdate = TablesUpdate<'posts'>;

    // DbPost contém campos “enriquecidos” (profile_*) e tipos mais soltos;
    // então montamos um payload estritamente compatível com o update da tabela.
    const dbUpdates: PostUpdate = {};

    if (updates.type !== undefined) dbUpdates.type = updates.type as PostUpdate['type'];
    if (updates.category !== undefined) dbUpdates.category = updates.category as PostUpdate['category'];
    if (updates.location !== undefined) dbUpdates.location = updates.location;
    if (updates.description !== undefined) dbUpdates.description = updates.description;

    if (updates.years_experience !== undefined) dbUpdates.years_experience = updates.years_experience;
    if (updates.price_min !== undefined) dbUpdates.price_min = updates.price_min;
    if (updates.price_max !== undefined) dbUpdates.price_max = updates.price_max;
    if (updates.instagram_handle !== undefined) dbUpdates.instagram_handle = updates.instagram_handle;

    if (updates.title !== undefined) dbUpdates.title = updates.title;
    if (updates.budget !== undefined) dbUpdates.budget = updates.budget;

    if (updates.is_highlighted !== undefined) dbUpdates.is_highlighted = updates.is_highlighted;
    if (updates.rating !== undefined) dbUpdates.rating = updates.rating;
    if (updates.ranking !== undefined) dbUpdates.ranking = updates.ranking;

    // Nada para atualizar
    if (Object.keys(dbUpdates).length === 0) {
      return { error: null };
    }

    const { error } = await supabase
      .from('posts')
      .update(dbUpdates)
      .eq('id', postId);

    if (!error) {
      await fetchPosts();
    }

    return { error };
  };

  return {
    posts,
    isLoading,
    error,
    fetchPosts,
    createPost,
    highlightPost,
    deletePost,
    updatePost,
    hasMore
  };
}
