import React, { useState } from 'react';
import { Heart, Send, Star, Zap } from 'lucide-react';
import { DbPost, getCategoryLabel } from '@/hooks/usePosts';
import ContactButtons from './ContactButtons';
import { getCategoryColor } from '@/lib/categoryColors';

interface PostCardProps {
    post: DbPost;
    isFavorited: boolean;
    onBookmark: () => void;
    onHighlight: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, isFavorited, onBookmark, onHighlight }) => {
    const [expanded, setExpanded] = useState(false);
    const descriptionLength = post.description?.length || 0;
    const shouldTruncate = descriptionLength > 100;
    const categoryColor = getCategoryColor(post.category);

    // OLX-inspired Green
    const brandGreen = "text-[#00A859]";

    return (
        <div className={`bg-card rounded-lg border shadow-sm transition-all hover:shadow-md mb-5 ${post.is_highlighted ? 'border-[#00A859] ring-1 ring-[#00A859]/20' : 'border-border'}`}>
            {/* Highlight badge - positioned at top, properly spaced to avoid clipping */}
            {post.is_highlighted && (
                <div className="flex items-center justify-center gap-1 px-3 py-2 bg-[#00A859] text-white text-xs font-black uppercase tracking-tight w-full">
                    <Zap size={12} fill="white" /> Destaque b2bico
                </div>
            )}

            {/* Post Body - increased padding to prevent clipping */}
            <div className="p-5">

                {/* Header: Category + Tag */}
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex flex-col">
                        <span className={`text-[10px] font-black uppercase tracking-wider mb-1 px-2 py-1 rounded ${categoryColor.bg} ${categoryColor.text} inline-flex items-center gap-1 w-fit`}>
                            {categoryColor.icon} {getCategoryLabel(post.category)}
                        </span>
                        <h3 className="text-base md:text-lg font-black text-foreground leading-tight line-clamp-2 mt-2">
                            {post.type === 'SERVICE'
                                ? `Especialista em ${getCategoryLabel(post.category)}`
                                : post.title}
                        </h3>
                    </div>

                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase whitespace-nowrap ${post.type === 'SERVICE'
                        ? 'bg-[#00A859]/10 text-[#00A859]'
                        : 'bg-blue-500/10 text-blue-600'
                        }`}>
                        {post.type === 'SERVICE' ? 'Profissional' : 'Vaga'}
                    </span>
                </div>

                {/* Description - expandable */}
                <div className="mb-4">
                    <p className={`text-sm text-gray-600 dark:text-gray-300 leading-relaxed ${expanded ? '' : 'line-clamp-3'}`}>
                        {post.description}
                    </p>
                    {shouldTruncate && (
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-xs font-bold text-[#00A859] hover:underline mt-2 flex items-center gap-1 transition-colors"
                        >
                            {expanded ? '▲ Ver menos' : '▼ Ver detalhes'}
                        </button>
                    )}
                </div>

                {/* Price and Metadata */}
                <div className="flex items-center justify-between py-3 border-t border-b border-border/50 mb-4">
                    <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Valor Estimado</p>
                        <p className={`text-xl font-black ${brandGreen}`}>
                            R$ {((post.type === 'SERVICE' ? post.price_min : post.budget) || 0).toLocaleString()}
                        </p>
                    </div>

                    {post.type === 'SERVICE' && (
                        <div className="flex items-center gap-1 bg-yellow-400/20 px-2 py-1 rounded-lg">
                            <Star size={14} className="text-yellow-600 fill-yellow-600" />
                            <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500">
                                {post.rating || 'New'}
                            </span>
                        </div>
                    )}
                </div>

                {/* Actions Row - OLX Style Buttons */}
                <div className="flex flex-col gap-3">
                    <ContactButtons
                        whatsapp={post.profile_whatsapp}
                        instagram={post.profile_instagram || post.instagram_handle}
                        compact={false} // Full width buttons
                    />

                    <div className="flex items-center justify-between gap-3 mt-1">
                        <button
                            onClick={onBookmark}
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border hover:bg-secondary transition-colors text-xs font-bold text-muted-foreground"
                        >
                            <Heart
                                size={16}
                                className={isFavorited ? 'text-red-500 fill-red-500' : ''}
                            />
                            Salvar
                        </button>

                        {post.type === 'SERVICE' && !post.is_highlighted && (
                            <button
                                onClick={onHighlight}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-yellow-500/30 bg-yellow-500/5 hover:bg-yellow-500/10 text-yellow-600 text-xs font-bold transition-colors"
                            >
                                <Zap size={14} /> Impulsionar
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PostCard;
