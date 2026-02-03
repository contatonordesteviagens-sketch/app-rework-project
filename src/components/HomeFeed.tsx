import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart, Send, Bookmark, Star, Search,
  SlidersHorizontal, X, Zap, RefreshCw, Loader2
} from 'lucide-react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import { usePosts, getCategoryLabel, CATEGORY_OPTIONS, DbPost } from '@/hooks/usePosts';
import { useFavorites } from '@/hooks/useFavorites';
import { useAuth } from '@/hooks/useAuth';
import ContactButtons from './ContactButtons';
import PostCard from './PostCard';

interface FilterState {
  search: string;
  category: string;
  type: 'ALL' | 'SERVICE' | 'OPPORTUNITY';
  maxPrice: number;
  sortBy: 'recent' | 'priceAsc' | 'priceDesc' | 'recommended';
}

const HomeFeed: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { posts, isLoading, fetchPosts, highlightPost } = usePosts();
  const { isFavorited, toggleFavorite } = useFavorites();

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    type: 'ALL',
    maxPrice: 20000,
    sortBy: 'recent'
  });

  const [notification, setNotification] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Pull to refresh
  const handleRefresh = useCallback(async () => {
    await fetchPosts();
    showToast('✓ Feed atualizado!');
  }, [fetchPosts]);

  const { isRefreshing, pullDistance, containerRef } = usePullToRefresh({
    onRefresh: handleRefresh,
    threshold: 80
  });

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleHighlight = async (postId: string) => {
    if (!profile) {
      navigate('/auth');
      return;
    }

    const COST = 10;
    if (profile.credits < COST) {
      showToast('❌ Créditos insuficientes para destacar!');
      return;
    }

    const { error } = await highlightPost(postId);
    if (!error) {
      await updateProfile({ credits: profile.credits - COST });
      showToast(`⚡ Sucesso! Post destacado por ${COST} créditos.`);
    }
  };

  const handleBookmark = async (postId: string) => {
    if (!profile) {
      navigate('/auth');
      return;
    }

    const { error } = await toggleFavorite(postId);
    if (!error && !isFavorited(postId)) {
      showToast("✓ Post salvo nos seus favoritos!");
    }
  };

  const filteredPosts = useMemo(() => {
    let result = posts.filter(post => {
      const matchSearch = post.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        (post.type === 'OPPORTUNITY' && post.title?.toLowerCase().includes(filters.search.toLowerCase()));
      const matchCat = !filters.category || post.category === filters.category;
      const matchType = filters.type === 'ALL' || post.type === filters.type;

      const price = post.type === 'SERVICE' ? post.price_min : post.budget;
      const matchPrice = price <= filters.maxPrice;

      return matchSearch && matchCat && matchType && matchPrice;
    });

    // Apply sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'recent':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();

        case 'priceAsc': {
          const priceA = a.type === 'SERVICE' ? (a.price_min || 0) : (a.budget || 0);
          const priceB = b.type === 'SERVICE' ? (b.price_min || 0) : (b.budget || 0);
          return priceA - priceB;
        }

        case 'priceDesc': {
          const priceA = a.type === 'SERVICE' ? (a.price_min || 0) : (a.budget || 0);
          const priceB = b.type === 'SERVICE' ? (b.price_min || 0) : (b.budget || 0);
          return priceB - priceA;
        }

        case 'recommended': {
          // Score based on: profile views + whatsapp clicks + level
          const scoreA = ((a.profiles as any)?.profile_views || 0) +
            ((a.profiles as any)?.whatsapp_clicks || 0) * 2 +
            ((a.profiles as any)?.level || 1) * 10;
          const scoreB = ((b.profiles as any)?.profile_views || 0) +
            ((b.profiles as any)?.whatsapp_clicks || 0) * 2 +
            ((b.profiles as any)?.level || 1) * 10;
          return scoreB - scoreA;
        }

        default:
          return 0;
      }
    });

    return result;
  }, [filters, posts]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={32} className="animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex flex-col animate-in relative min-h-screen overflow-y-auto"
    >
      {/* Pull to Refresh Indicator */}
      <div
        className="absolute left-0 right-0 flex justify-center pointer-events-none z-50 md:hidden"
        style={{
          top: -40,
          transform: `translateY(${Math.min(pullDistance, 80)}px)`,
          opacity: pullDistance > 20 ? 1 : 0,
          transition: isRefreshing ? 'none' : 'transform 0.2s, opacity 0.2s'
        }}
      >
        <div className={`p-2 bg-card rounded-full shadow-lg border border-border ${isRefreshing ? 'spin' : ''}`}>
          <RefreshCw size={20} className="text-accent" />
        </div>
      </div>

      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-xs bg-foreground/90 backdrop-blur-md text-background px-5 py-3 rounded-2xl shadow-2xl flex items-center justify-between slide-in-from-top">
          <span className="text-xs font-bold">{notification}</span>
          <button onClick={() => setNotification(null)} className="p-1 hover:opacity-70">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-card px-4 md:px-6 pt-3 pb-4 sticky top-16 md:top-[73px] z-40 border-b border-border shadow-sm">
        <div className="flex gap-2 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <input
              type="text"
              placeholder="O que você procura hoje?"
              className="w-full pl-9 pr-4 py-2 bg-secondary rounded-xl text-xs input-focus"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-xl transition-all ${showFilters
              ? 'bg-foreground text-background'
              : 'bg-secondary text-muted-foreground'
              }`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mb-4 p-4 bg-secondary rounded-2xl border border-border animate-in">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <label className="text-2xs font-black uppercase text-muted-foreground">
                  Preço Máximo: <span className="text-foreground">R$ {filters.maxPrice.toLocaleString()}</span>
                </label>
                <button
                  onClick={() => setFilters({ ...filters, maxPrice: 20000 })}
                  className="text-2xs font-bold text-accent underline"
                >
                  Limpar
                </button>
              </div>
              <input
                type="range"
                min="0"
                max="20000"
                step="500"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-2xs font-bold text-muted-foreground">
                <span>R$ 0</span>
                <span>R$ 20.000+</span>
              </div>

              {/* Type filter buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => setFilters({ ...filters, type: 'SERVICE' })}
                  className={`flex-1 py-2 rounded-lg text-2xs font-bold uppercase transition-all ${filters.type === 'SERVICE'
                    ? 'bg-foreground text-background'
                    : 'bg-card border border-border text-muted-foreground'
                    }`}
                >
                  Serviços
                </button>
                <button
                  onClick={() => setFilters({ ...filters, type: 'OPPORTUNITY' })}
                  className={`flex-1 py-2 rounded-lg text-2xs font-bold uppercase transition-all ${filters.type === 'OPPORTUNITY'
                    ? 'bg-foreground text-background'
                    : 'bg-card border border-border text-muted-foreground'
                    }`}
                >
                  Vagas
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setFilters({ ...filters, category: '', type: 'ALL' })}
            className={`category-pill ${!filters.category ? 'bg-foreground text-background border-foreground' : 'category-pill-inactive'}`}
          >
            Tudo
          </button>
          {CATEGORY_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilters({ ...filters, category: value })}
              className={`category-pill ${filters.category === value ? 'category-pill-active' : 'category-pill-inactive'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="mt-3">
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
            className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-secondary border border-border hover:bg-border transition-colors"
          >
            <option value="recent">📅 Mais Recentes</option>
            <option value="priceAsc">💰 Menor Preço</option>
            <option value="priceDesc">💎 Maior Preço</option>
            <option value="recommended">⭐ Recomendados</option>
          </select>
        </div>
      </div>


      {/* Feed Sections */}
      <div className="p-4 md:p-6 space-y-8">
        {/* Highlighted Posts */}
        {filteredPosts.filter(p => p.is_highlighted).length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
              <Zap className="text-yellow-500" size={20} />
              🏆 Em Destaque
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPosts.filter(p => p.is_highlighted).map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isFavorited={isFavorited(post.id)}
                  onBookmark={() => handleBookmark(post.id)}
                  onHighlight={() => handleHighlight(post.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Services */}
        {filteredPosts.filter(p => p.type === 'SERVICE' && !p.is_highlighted).length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
              💼 Serviços Disponíveis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPosts.filter(p => p.type === 'SERVICE' && !p.is_highlighted).map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isFavorited={isFavorited(post.id)}
                  onBookmark={() => handleBookmark(post.id)}
                  onHighlight={() => handleHighlight(post.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Opportunities */}
        {filteredPosts.filter(p => p.type === 'OPPORTUNITY' && !p.is_highlighted).length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
              📢 Vagas e Oportunidades
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPosts.filter(p => p.type === 'OPPORTUNITY' && !p.is_highlighted).map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isFavorited={isFavorited(post.id)}
                  onBookmark={() => handleBookmark(post.id)}
                  onHighlight={() => handleHighlight(post.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="col-span-full py-24 text-center flex flex-col items-center gap-4 text-muted-foreground">
            <div className="p-6 bg-secondary rounded-full">
              <Search size={40} strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-black text-muted-foreground">
                {posts.length === 0 ? 'Nenhum post ainda' : 'Nenhum resultado'}
              </p>
              <p className="text-xs text-muted-foreground">
                {posts.length === 0
                  ? 'Seja o primeiro a publicar!'
                  : 'Tente ajustar seus filtros de preço ou categoria.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import PostCard from './PostCard';

// Removed internal PostCard definition
export default HomeFeed;
