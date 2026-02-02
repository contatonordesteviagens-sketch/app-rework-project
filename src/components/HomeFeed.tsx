import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, MessageCircle, Send, Bookmark, Star, Search, 
  SlidersHorizontal, X, ChevronRight, Zap, RefreshCw, Loader2 
} from 'lucide-react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import { usePosts, getCategoryLabel, CATEGORY_OPTIONS, DbPost } from '@/hooks/usePosts';
import { useFavorites } from '@/hooks/useFavorites';
import { useChat } from '@/hooks/useChat';
import { useAuth } from '@/hooks/useAuth';
import ContactButtons from './ContactButtons';

interface FilterState {
  search: string;
  category: string;
  type: 'ALL' | 'SERVICE' | 'OPPORTUNITY';
  maxPrice: number;
}

const HomeFeed: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { posts, isLoading, fetchPosts, highlightPost } = usePosts();
  const { isFavorited, toggleFavorite } = useFavorites();
  const { startConversation } = useChat();

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    type: 'ALL',
    maxPrice: 20000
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
    const COST = 10;
    if (!profile || profile.credits < COST) {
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
    const { error } = await toggleFavorite(postId);
    if (!error && !isFavorited(postId)) {
      showToast("✓ Post salvo nos seus favoritos!");
    }
  };

  const handleStartChat = async (userId: string) => {
    const { conversationId, error } = await startConversation(userId);
    if (!error && conversationId) {
      navigate('/messages');
    }
  };

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchSearch = post.description.toLowerCase().includes(filters.search.toLowerCase()) || 
                          (post.type === 'OPPORTUNITY' && post.title?.toLowerCase().includes(filters.search.toLowerCase()));
      const matchCat = !filters.category || post.category === filters.category;
      const matchType = filters.type === 'ALL' || post.type === filters.type;
      
      const price = post.type === 'SERVICE' ? post.price_min : post.budget;
      const matchPrice = price <= filters.maxPrice;

      return matchSearch && matchCat && matchType && matchPrice;
    });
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
      <div className="bg-card px-4 md:px-6 pt-3 pb-4 sticky top-14 md:top-[73px] z-40 border-b border-border shadow-sm">
        <div className="flex gap-2 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <input 
              type="text" 
              placeholder="O que você procura hoje?"
              className="w-full pl-9 pr-4 py-2 bg-secondary rounded-xl text-xs input-focus"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-xl transition-all ${
              showFilters 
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
                  onClick={() => setFilters({...filters, maxPrice: 20000})} 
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
                onChange={(e) => setFilters({...filters, maxPrice: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-2xs font-bold text-muted-foreground">
                <span>R$ 0</span>
                <span>R$ 20.000+</span>
              </div>
              
              {/* Type filter buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={() => setFilters({...filters, type: 'SERVICE'})}
                  className={`flex-1 py-2 rounded-lg text-2xs font-bold uppercase transition-all ${
                    filters.type === 'SERVICE' 
                      ? 'bg-foreground text-background' 
                      : 'bg-card border border-border text-muted-foreground'
                  }`}
                >
                  Serviços
                </button>
                <button 
                  onClick={() => setFilters({...filters, type: 'OPPORTUNITY'})}
                  className={`flex-1 py-2 rounded-lg text-2xs font-bold uppercase transition-all ${
                    filters.type === 'OPPORTUNITY' 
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
            onClick={() => setFilters({...filters, category: '', type: 'ALL'})}
            className={`category-pill ${!filters.category ? 'bg-foreground text-background border-foreground' : 'category-pill-inactive'}`}
          >
            Tudo
          </button>
          {CATEGORY_OPTIONS.map(({ value, label }) => (
            <button 
              key={value}
              onClick={() => setFilters({...filters, category: value})}
              className={`category-pill ${filters.category === value ? 'category-pill-active' : 'category-pill-inactive'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Feed Grid - responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-4 md:p-6">
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            isFavorited={isFavorited(post.id)}
            onBookmark={() => handleBookmark(post.id)}
            onHighlight={() => handleHighlight(post.id)}
            onStartChat={() => handleStartChat(post.user_id)}
          />
        ))}

        {/* Empty state */}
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

// Separate PostCard component for better organization
interface PostCardProps {
  post: DbPost;
  isFavorited: boolean;
  onBookmark: () => void;
  onHighlight: () => void;
  onStartChat: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, isFavorited, onBookmark, onHighlight, onStartChat }) => {
  return (
    <div className={`post-card ${post.is_highlighted ? 'post-card-highlighted' : ''}`}>
      {/* Post Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full p-[2px] instagram-gradient">
            <div className="w-full h-full rounded-full bg-card p-[1px]">
              <img 
                src={post.profile_avatar || `https://ui-avatars.com/api/?name=${post.profile_name || 'User'}&background=8B5CF6&color=fff`}
                className="w-full h-full rounded-full object-cover" 
                alt="User" 
              />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold leading-none">{post.profile_name || 'Usuário'}</span>
            <span className="text-2xs text-muted-foreground font-medium">
              {post.location} • {new Date(post.created_at).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>
        <button 
          onClick={onBookmark} 
          className="p-2 transition-transform active:scale-125"
        >
          <Bookmark 
            size={20} 
            className={`transition-colors ${
              isFavorited 
                ? 'text-foreground fill-foreground' 
                : 'text-muted-foreground/30'
            }`} 
          />
        </button>
      </div>

      {/* Post Body */}
      <div className="px-5 py-6 bg-gradient-to-b from-card to-secondary/30 relative border-y border-border/50">
        {/* Highlight badge */}
        {post.is_highlighted && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1 brand-gradient-bg text-white rounded-full text-2xs font-black uppercase tracking-tighter shadow-lg">
            <Zap size={10} fill="white" /> Destaque b2bico
          </div>
        )}
        
        {/* Type badge */}
        <div className={`absolute top-4 right-4 px-2.5 py-1 rounded-lg text-2xs font-black uppercase tracking-widest ${
          post.type === 'SERVICE' 
            ? 'bg-accent/10 text-accent' 
            : 'bg-success-light text-success'
        }`}>
          {post.type === 'SERVICE' ? 'Expert' : 'Vaga'}
        </div>

        <div className="mb-4">
          <span className="text-2xs font-black text-accent uppercase tracking-widest block mb-1">
            {getCategoryLabel(post.category)}
          </span>
          <h3 className="text-lg font-black text-foreground leading-tight">
            {post.type === 'SERVICE' 
              ? `Especialista em ${getCategoryLabel(post.category)}` 
              : post.title}
          </h3>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-3 mb-6 leading-relaxed">
          {post.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xs text-muted-foreground font-black uppercase">Valor Médio</span>
            <span className="text-lg font-black text-foreground">
              R$ {(post.type === 'SERVICE' ? post.price_min : post.budget).toLocaleString()}
            </span>
          </div>
          
          {post.type === 'SERVICE' && (
            <div className="flex items-center gap-2">
              {!post.is_highlighted && (
                <button 
                  onClick={onHighlight}
                  className="flex items-center gap-1 px-3 py-2 bg-accent/10 text-accent rounded-xl text-2xs font-black uppercase hover:bg-accent/20 transition-all border border-accent/20 shadow-sm"
                >
                  <Zap size={10} fill="currentColor" /> Destacar
                </button>
              )}
              <div className="flex items-center gap-1 bg-warning-light px-2 py-1 rounded-lg border border-warning/20">
                <Star size={10} className="text-warning fill-warning" />
                <span className="text-2xs font-black text-warning-foreground">
                  {post.rating}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Post Footer Actions */}
      <div className="px-4 py-4 bg-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-4 text-foreground">
            <Heart size={22} className="cursor-pointer hover:text-destructive transition-colors" />
            <MessageCircle 
              size={22} 
              className="cursor-pointer hover:text-accent transition-colors" 
              onClick={onStartChat}
            />
            <Send size={22} className="cursor-pointer hover:text-accent transition-colors" />
          </div>
          <ContactButtons
            whatsapp={post.profile_whatsapp}
            instagram={post.profile_instagram || post.instagram_handle}
            onChat={onStartChat}
            compact
          />
        </div>
        <button 
          onClick={onStartChat}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-2xl text-xs font-black hover:opacity-90 transition-all active:scale-95 shadow-md"
        >
          Contatar <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default HomeFeed;
