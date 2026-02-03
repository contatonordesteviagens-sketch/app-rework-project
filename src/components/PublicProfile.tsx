import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Settings, Grid, Tag, Bookmark, Share2, Star, MessageCircle, MapPin } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { usePosts, getCategoryLabel, DbPost } from '@/hooks/usePosts';
import { useToast } from '@/hooks/use-toast';
import { getCategoryColor } from '@/lib/categoryColors';
import { Skeleton } from '@/components/ui/skeleton';

interface PublicProfile {
    user_id: string;
    username: string;
    name: string;
    bio: string;
    location: string;
    instagram_handle: string;
    whatsapp: string;
    profile_emoji: string;
    type: 'PROFESSIONAL' | 'CONTRACTOR';
    completed_projects: number;
}

const PublicProfile: React.FC = () => {
    const { username } = useParams<{ username: string }>();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState<PublicProfile | null>(null);
    const [posts, setPosts] = useState<DbPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchProfile() {
            if (!username) return;

            setIsLoading(true);

            // Fetch profile by username
            const { data: profiles, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('username', username)
                .limit(1);

            if (error || !profiles || profiles.length === 0) {
                toast({
                    title: "Perfil não encontrado",
                    description: "Não conseguimos encontrar este usuário.",
                    variant: "destructive"
                });
                navigate('/');
                return;
            }

            const foundProfile = profiles[0] as unknown as PublicProfile;
            setProfile(foundProfile);

            // Fetch posts for this user
            const { data: userPosts } = await supabase
                .from('posts')
                .select('*')
                .eq('user_id', foundProfile.user_id)
                .order('created_at', { ascending: false });

            if (userPosts) {
                setPosts(userPosts as DbPost[]);
            }

            setIsLoading(false);
        }

        fetchProfile();
    }, [username, navigate, toast]);

    const handleShare = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Conheça ${profile?.name} no B2bico`,
                    text: `Veja o perfil profissional de ${profile?.name}`,
                    url
                });
                toast({ title: "Compartilhado!", description: "Perfil compartilhado com sucesso." });
            } catch (err) {
                console.error("Error sharing", err);
            }
        } else {
            await navigator.clipboard.writeText(url);
            toast({ title: "Link copiado!", description: "Link do perfil copiado para a área de transferência." });
        }
    };

    const handleWhatsApp = () => {
        if (profile?.whatsapp) {
            const number = profile.whatsapp.replace(/\D/g, '');
            window.open(`https://wa.me/${number}?text=Olá, vi seu perfil no B2bico!`, '_blank');
        } else {
            toast({ title: "Sem WhatsApp", description: "Este usuário não cadastrou um WhatsApp." });
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center pt-20 px-6 gap-6">
                <Skeleton className="w-32 h-32 rounded-full" />
                <div className="space-y-3 w-full max-w-md flex flex-col items-center">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-16 w-full" />
                    <div className="flex gap-4 w-full justify-center">
                        <Skeleton className="h-12 w-32 rounded-xl" />
                        <Skeleton className="h-12 w-32 rounded-xl" />
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl mt-8">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <Skeleton key={i} className="aspect-square rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-background pb-20 animate-in fade-in duration-700">
            {/* Cover / Background decoration */}
            <div className="h-48 brand-gradient-bg w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                    {/* Unique Profile Avatar Design */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-purple-600 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-1000 animate-pulse" />
                        <div className="w-32 h-32 rounded-full bg-card border-4 border-background relative z-10 flex items-center justify-center text-7xl shadow-2xl">
                            {profile.profile_emoji || '👋'}
                        </div>
                        {profile.type === 'PROFESSIONAL' && (
                            <div className="absolute bottom-2 right-0 bg-accent text-white p-1.5 rounded-full border-4 border-background z-20 shadow-lg" title="Usuário PRO">
                                <Star size={16} fill="white" />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Profile Content */}
            <div className="pt-20 px-6 flex flex-col items-center text-center max-w-2xl mx-auto">
                <h1 className="text-3xl font-black text-foreground mb-1 tracking-tight">
                    {profile.name}
                </h1>
                <a
                    href={`https://instagram.com/${profile.instagram_handle}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-muted-foreground hover:text-accent transition-colors mb-4 flex items-center gap-1"
                >
                    @{profile.username}
                </a>

                {profile.bio ? (
                    <p className="text-base text-foreground/80 leading-relaxed max-w-md mb-6 bg-secondary/30 p-4 rounded-2xl border border-border/50 backdrop-blur-sm">
                        "{profile.bio}"
                    </p>
                ) : (
                    <div className="mb-6 h-4" />
                )}

                <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold text-muted-foreground mb-8">
                    {profile.location && (
                        <div className="flex items-center gap-1.5 bg-secondary px-3 py-1 rounded-full">
                            <MapPin size={14} /> {profile.location}
                        </div>
                    )}
                    <div className="flex items-center gap-1.5 bg-yellow-400/10 text-yellow-600 px-3 py-1 rounded-full border border-yellow-400/20">
                        <Star size={14} fill="currentColor" /> 5.0
                    </div>
                </div>

                {/* Primary Actions - Linktree Style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-sm mb-12">
                    <button
                        onClick={handleWhatsApp}
                        className="flex items-center justify-center gap-2 py-3.5 px-6 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-bold shadow-lg shadow-green-500/20 transition-all active:scale-[0.98] w-full"
                    >
                        <MessageCircle size={20} />
                        Chamar no WhatsApp
                    </button>
                    <button
                        onClick={handleShare}
                        className="flex items-center justify-center gap-2 py-3.5 px-6 bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-xl font-bold transition-all active:scale-[0.98] w-full"
                    >
                        <Share2 size={20} />
                        Compartilhar Perfil
                    </button>
                </div>
            </div>

            {/* Services Grid */}
            <div className="max-w-5xl mx-auto px-4">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-1 w-8 bg-accent rounded-full" />
                    <h2 className="text-xl font-black text-foreground uppercase tracking-wider">Portfólio & Serviços</h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                    {posts.map((post) => {
                        const catColor = getCategoryColor(post.category);
                        return (
                            <div key={post.id} className="group relative aspect-square bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer">
                                <div className={`absolute top-3 right-3 z-10 px-2 py-1 rounded-md text-[10px] font-black uppercase ${post.type === 'SERVICE' ? 'bg-primary text-white' : 'bg-purple-600 text-white'}`}>
                                    {post.type === 'SERVICE' ? 'Serviço' : 'Vaga'}
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <span className={`inline-block mb-1 text-[10px] font-bold px-1.5 py-0.5 rounded text-white/90 bg-white/20 backdrop-blur-md`}>
                                        {catColor.icon} {getCategoryLabel(post.category)}
                                    </span>
                                    <p className="text-white font-bold text-sm line-clamp-2 leading-tight">
                                        {post.description}
                                    </p>
                                    <div className="mt-2 text-accent font-black text-lg">
                                        R$ {((post.type === 'SERVICE' ? post.price_min : post.budget) || 0).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {posts.length === 0 && (
                    <div className="py-16 text-center bg-secondary/30 rounded-3xl border border-dashed border-border">
                        <Grid size={48} className="mx-auto mb-4 text-muted-foreground/30 animate-pulse" />
                        <p className="text-muted-foreground font-medium">Nenhuma publicação encontrada.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicProfile;
