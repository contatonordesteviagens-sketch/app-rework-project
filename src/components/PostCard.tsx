import React, { useState } from 'react';
import { Heart, Star, Zap, MoreHorizontal, Pencil, MessageCircle, Instagram, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DbPost, getCategoryLabel } from '@/hooks/usePosts';
import { useAuth } from '@/hooks/useAuth';
import ContactButtons from './ContactButtons';
import { getCategoryColor } from '@/lib/categoryColors';

interface PostCardProps {
  post: DbPost;
  isFavorited: boolean;
  onBookmark: () => void;
  onHighlight: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, isFavorited, onBookmark, onHighlight }) => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const descriptionLength = post.description?.length || 0;
  const shouldTruncate = descriptionLength > 100;

  // Usa emojis customizados do usuário logado se for dono do post
  const isOwner = profile?.user_id === post.user_id;
  const categoryColor = getCategoryColor(
    post.category,
    isOwner ? profile?.category_emojis : undefined
  );

  return (
    <div className={`
      bg-card rounded-xl border transition-all hover:shadow-lg hover:border-accent/30 animate-in slide-in-from-bottom duration-500 mb-5 relative overflow-hidden group
      ${post.is_highlighted ? 'border-accent shadow-accent/10 ring-1 ring-accent/20' : 'border-border'}
    `}>
      {/* Highlight badge */}
      {post.is_highlighted && (
        <div className="flex items-center justify-center gap-1 px-3 py-1.5 brand-gradient-bg text-white text-[10px] font-black uppercase tracking-widest w-full">
          <Zap size={12} fill="white" /> Destaque Premium
        </div>
      )}

      {/* Post Body */}
      <div className="p-5">
        {/* Header: Category + Tag + Actions */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-col">
            <span className={`
              text-[10px] font-black uppercase tracking-wider mb-2 px-2 py-1 rounded-md w-fit flex items-center gap-1.5
              ${categoryColor.bg} ${categoryColor.text}
            `}>
              {categoryColor.icon} {getCategoryLabel(post.category)}
            </span>
            <h3 className="text-base md:text-lg font-black text-foreground leading-tight line-clamp-2">
              {post.type === 'SERVICE'
                ? `Especialista em ${getCategoryLabel(post.category)}`
                : post.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase whitespace-nowrap shadow-sm ${post.type === 'SERVICE'
              ? 'bg-primary/10 text-primary'
              : 'bg-purple-500/10 text-purple-600'
              }`}>
              {post.type === 'SERVICE' ? 'Profissional' : 'Vaga'}
            </span>

            {/* Botão Editar para dono do post */}
            {isOwner && (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                >
                  <MoreHorizontal size={18} className="text-muted-foreground" />
                </button>

                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-50 py-1 min-w-[120px]">
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          navigate(`/create?edit=${post.id}`);
                        }}
                        className="w-full px-3 py-2 text-left text-sm font-medium hover:bg-secondary flex items-center gap-2"
                      >
                        <Pencil size={14} /> Editar
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="mb-4 relative">
          <p className={`text-sm text-muted-foreground leading-relaxed transition-all duration-300 ${expanded ? '' : 'line-clamp-3'}`}>
            {post.description}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs font-bold text-accent hover:text-accent/80 hover:underline mt-2 flex items-center gap-1 transition-colors"
            >
              {expanded ? '▲ Ver menos' : '▼ Ver detalhes'}
            </button>
          )}
        </div>

        {/* Price and Metadata */}
        <div className="flex items-center justify-between py-3 border-t border-b border-border/50 mb-4 bg-secondary/20 -mx-5 px-5">
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">Valor Estimado</p>
            <p className="text-xl font-black text-primary">
              R$ {((post.type === 'SERVICE' ? post.price_min : post.budget) || 0).toLocaleString()}
            </p>
          </div>

          {post.type === 'SERVICE' && (
            <div className="flex items-center gap-1.5 bg-yellow-500/10 px-2.5 py-1.5 rounded-lg border border-yellow-500/20">
              <Star size={14} className="text-yellow-600 fill-yellow-600" />
              <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500">
                {post.rating || 'Novo'}
              </span>
            </div>
          )}
        </div>

        {/* Contact Buttons - Explicit Implementation */}
        <div className="flex gap-2 w-full">
          {/* WhatsApp Button */}
          <button
            onClick={() => {
              if (!post.profile_whatsapp) {
                // Try fallback or show error
                // toast({ title: "Indisponível", description: "WhatsApp não informado." });
                // Actually, let's assume it exists or disable?
                return;
              }
              window.open(`https://wa.me/${post.profile_whatsapp.replace(/\D/g, '')}?text=Olá, vi seu post "${post.title || 'no B2bico'}"`, '_blank');
            }}
            disabled={!post.profile_whatsapp}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-3 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-xs transition-colors shadow-sm"
          >
            <MessageCircle size={18} /> {post.profile_whatsapp ? 'WhatsApp' : 'Sem WhatsApp'}
          </button>

          {/* Instagram Button */}
          {(post.profile_instagram || post.instagram_handle) && (
            <button
              onClick={() => {
                let handle = (post.profile_instagram || post.instagram_handle || '').replace('@', '').trim();
                if (handle.startsWith('http')) window.open(handle, '_blank');
                else window.open(`https://instagram.com/${handle}`, '_blank');
              }}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-xl font-bold text-xs transition-colors shadow-sm"
              title="Instagram"
            >
              <Instagram size={18} /> Instagram
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 mt-1">
          <button
            onClick={onBookmark}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border hover:bg-secondary transition-all text-xs font-bold group ${isFavorited ? 'border-red-200 bg-red-50 text-red-600' : 'border-border text-muted-foreground'
              }`}
          >
            <Heart
              size={16}
              className={`transition-transform group-hover:scale-110 ${isFavorited ? 'text-red-500 fill-red-500' : ''}`}
            />
            {isFavorited ? 'Salvo' : 'Salvar'}
          </button>

          {post.type === 'SERVICE' && !post.is_highlighted && (
            <button
              onClick={onHighlight}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-accent/30 bg-accent/5 hover:bg-accent/10 text-accent-foreground text-xs font-bold transition-all group"
            >
              <Zap size={14} className="group-hover:text-amber-500 transition-colors" /> Impulsionar
            </button>
          )}
        </div>
      </div>
    </div>
    </div >
  );
};

export default PostCard;
