import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart, Send, Bookmark, Star, Search,
  SlidersHorizontal, X, Zap, RefreshCw, Loader2, Filter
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
          // Sort by rating and highlighted status as proxy for "recommended"
          const scoreA = (a.rating || 0) + (a.is_highlighted ? 10 : 0);
          const scoreB = (b.rating || 0) + (b.is_highlighted ? 10 : 0);
          return scoreB - scoreA;
        }

        default:
          return 0;
      }
    });

    return result;
  }, [filters, posts]);

  import { FeedSkeleton } from './FeedSkeleton';
  // ...
  if (isLoading) {
    return <FeedSkeleton />;
  }

  return (
    <div
      ref={containerRef}
      className="flex flex-col animate-in fade-in duration-500 relative min-h-screen overflow-y-auto pb-20"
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
          <RefreshCw size={20} className="text-primary" />
        </div>
      </div>

      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-xs bg-foreground/90 backdrop-blur-md text-background px-5 py-3 rounded-2xl shadow-2xl flex items-center justify-between slide-in-from-top animate-in">
          <span className="text-xs font-bold">{notification}</span>
          <button onClick={() => setNotification(null)} className="p-1 hover:opacity-70">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Filters and Search - Sticky Header */}
      <div className="bg-card/95 backdrop-blur-md px-4 md:px-6 pt-3 pb-4 sticky top-16 md:top-0 z-40 border-b border-border shadow-sm transition-all">
        <div className="flex gap-2 mb-3">
          <div className="flex-1 relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-foreground transition-colors" size={16} />
            <input
              type="text"
              placeholder="O que você procura hoje?"
              className="w-full pl-9 pr-4 py-2.5 bg-secondary border border-transparent focus:border-input rounded-xl text-sm transition-all outline-none"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl transition-all border ${showFilters
              ? 'bg-foreground text-background border-foreground'
              : 'bg-secondary text-foreground border-transparent hover:bg-border'
              }`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Expanded Filters Panel */}
        {showFilters && (
          <div className="mb-4 p-5 bg-card rounded-2xl border border-border animate-in slide-in-from-top-2 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Filter size={14} /> Filtros Avançados
              </h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-1 hover:bg-secondary rounded-full"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-muted-foreground">
                  Preço Máximo: <span className="text-foreground text-sm ml-1">R$ {filters.maxPrice.toLocaleString()}</span>
                </label>
                <button
                  onClick={() => setFilters({ ...filters, maxPrice: 20000 })}
                  className="text-xs font-bold text-accent hover:underline"
                >
                  Resetar
                </button>
              </div>

              <div className="relative h-6 flex items-center">
                <input
                  type="range"
                  min="0"
                  max="20000"
                  step="500"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                  className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Type filter buttons */}
              <div className="flex gap-2 p-1 bg-secondary rounded-xl">
                <button
                  onClick={() => setFilters({ ...filters, type: 'ALL' })}
                  className={`flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all ${filters.type === 'ALL'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFilters({ ...filters, type: 'SERVICE' })}
                  className={`flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all ${filters.type === 'SERVICE'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  Serviços
                </button>
                <button
                  onClick={() => setFilters({ ...filters, type: 'OPPORTUNITY' })}
                  className={`flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all ${filters.type === 'OPPORTUNITY'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  Vagas
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category Pills - Smooth Scroll */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          <button
            onClick={() => setFilters({ ...filters, category: '', type: 'ALL' })}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${!filters.category
              ? 'bg-foreground text-background border-foreground'
              : 'bg-background text-muted-foreground border-border hover:border-foreground/50'}`}
          >
            Tudo
          </button>
          {CATEGORY_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilters({ ...filters, category: value })}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${filters.category === value
                ? 'bg-foreground text-background border-foreground'
                : 'bg-background text-muted-foreground border-border hover:border-foreground/50'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="mt-3 flex items-center justify-end">
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-transparent border-none text-muted-foreground hover:text-foreground focus:ring-0 cursor-pointer text-right"
          >
            <option value="recent">📅 Mais Recentes</option>
            <option value="priceAsc">💰 Menor Preço</option>
            <option value="priceDesc">💎 Maior Preço</option>
            <option value="recommended">⭐ Recomendados</option>
          </select>
        </div>
      </div>

      {/* Feed Layout */}
      <div className="p-4 md:p-6 space-y-8 max-w-7xl mx-auto w-full">
        {/* Highlighted Posts Section */}
        {filteredPosts.filter(p => p.is_highlighted).length > 0 && (
          <section className="animate-in slide-in-from-bottom duration-500">
            <h2 className="text-lg font-black mb-4 flex items-center gap-2 text-foreground">
              <Zap className="text-amber-500 fill-amber-500" size={20} />
              Destaques Premium
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

        {/* Main Feed Grid - Mixed for discovery or Sectioned */}
        {/* We keep sections as requested but improve grid */}

        {/* Services */}
        {filteredPosts.filter(p => p.type === 'SERVICE' && !p.is_highlighted).length > 0 && (
          <section className="animate-in slide-in-from-bottom duration-700">
            <h2 className="text-lg font-black mb-4 flex items-center gap-2 text-foreground">
              <Star className="text-primary" size={20} />
              Profissionais Disponíveis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
          <section className="animate-in slide-in-from-bottom duration-1000">
            <h2 className="text-lg font-black mb-4 flex items-center gap-2 text-foreground">
              <Send className="text-accent" size={20} />
              Vagas Recentes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
          <div className="col-span-full py-24 text-center flex flex-col items-center gap-4 text-muted-foreground animate-in fade-in zoom-in">
            <div className="p-8 bg-secondary rounded-full">
              <Search size={48} strokeWidth={1} />
            </div>
            <div>
              <p className="text-lg font-black text-foreground mb-1">
                {posts.length === 0 ? 'Ainda não há publicações' : 'Nenhum resultado encontrado'}
              </p>
              <p className="text-sm text-muted-foreground">
                {posts.length === 0
                  ? 'O feed será populado automaticamente em instantes.'
                  : 'Tente ajustar seus filtros para ver mais resultados.'}
              </p>
            </div>
            {posts.length === 0 && (
              <button
                onClick={() => navigate('/create')}
                className="mt-4 px-6 py-3 brand-gradient-bg text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity"
              >
                Criar primeira publicação
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeFeed;
