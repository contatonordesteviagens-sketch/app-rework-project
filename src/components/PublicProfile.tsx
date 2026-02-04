import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Share2, Star, MessageCircle, MapPin, Grid as GridIcon, Instagram, List, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { usePosts, DbPost } from '@/hooks/usePosts';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import PostCard from './PostCard';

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
}

const PublicProfile: React.FC = () => {
    const { username } = useParams<{ username: string }>();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState<PublicProfile | null>(null);
    const [posts, setPosts] = useState<DbPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed');

    useEffect(() => {
        async function fetchProfile() {
            if (!username) return;

            setIsLoading(true);

            // Fetch profile by username
            const { data: profiles, error } = await supabase
                .from('public_profiles' as any)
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
                    url
                });
            } catch (err) {
                console.error("Error sharing", err);
            }
        } else {
            await navigator.clipboard.writeText(url);
            toast({ title: "Link copiado!", description: "Link do perfil copiado." });
        }
    };

    const handleWhatsApp = () => {
        if (profile?.whatsapp) {
            const number = profile.whatsapp.replace(/\D/g, '');
            window.open(`https://wa.me/${number}?text=Olá ${profile.name}, vi seu perfil no B2bico!`, '_blank');
        } else {
            toast({ title: "Sem WhatsApp", description: "Usuário não informou WhatsApp." });
        }
    };

    const handleInstagram = () => {
        if (profile?.instagram_handle) {
            let handle = profile.instagram_handle.replace('@', '').trim();
            // Check if it's already a full URL
            if (handle.startsWith('http://') || handle.startsWith('https://')) {
                window.open(handle, '_blank');
            } else if (handle.startsWith('instagram.com')) {
                window.open(`https://${handle}`, '_blank');
            } else {
                window.open(`https://instagram.com/${handle}`, '_blank');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center pt-20 px-6 gap-6">
                <Skeleton className="w-32 h-32 rounded-full" />
                <div className="space-y-3 w-full max-w-md flex flex-col items-center">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-32" />
                </div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-background pb-20 animate-in fade-in duration-500">
            {/* Minimalist Header */}
            <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-secondary rounded-full">
                    <ArrowLeft size={20} />
                </button>
                <span className="font-bold text-sm">{profile.username}</span>
                <button onClick={handleShare}>
                    <Share2 size={20} />
                </button>
            </div>

            <div className="pt-8 px-6 flex flex-col items-center text-center max-w-2xl mx-auto">
                {/* Avatar with Glow */}
                <div className="relative mb-4">
                    <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl transform scale-110" />
                    <div className="w-28 h-28 rounded-full bg-card border-4 border-background relative z-10 flex items-center justify-center text-6xl shadow-xl">
                        {profile.profile_emoji || '👋'}
                    </div>
                    {profile.type === 'PROFESSIONAL' && (
                        <div className="absolute bottom-0 right-0 bg-accent text-white p-1 rounded-full border-2 border-background z-20" title="PRO">
                            <Star size={12} fill="white" />
                        </div>
                    )}
                </div>

                <h1 className="text-2xl font-bold text-foreground mb-1">
                    {profile.name}
                </h1>

                {profile.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-6">
                        {profile.bio}
                    </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-muted-foreground mb-6">
                    {profile.location && (
                        <div className="flex items-center gap-1 bg-secondary px-3 py-1 rounded-full">
                            <MapPin size={12} /> {profile.location}
                        </div>
                    )}
                </div>

                {/* Minimalist Action Bar */}
                <div className="flex flex-col gap-3 w-full max-w-sm mb-10 px-4">
                    <div className="flex gap-3 w-full">
                        {/* WhatsApp Button - Main Action */}
                        <button
                            onClick={handleWhatsApp}
                            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-green-500 text-white hover:bg-green-600 rounded-xl font-bold text-sm transition-all shadow-lg shadow-green-500/20 active:scale-95"
                        >
                            <MessageCircle size={20} />
                            WhatsApp
                        </button>

                        {/* Save Button */}
                        <button
                            onClick={() => toast({ title: "Salvo", description: "Perfil salvo nos favoritos." })}
                            className="p-3 bg-secondary text-foreground hover:bg-secondary/80 rounded-xl border border-border transition-all active:scale-95"
                            title="Salvar Perfil"
                        >
                            <Bookmark size={20} />
                        </button>
                    </div>

                    {/* Instagram Button - Secondary but Prominent */}
                    {profile.instagram_handle && (
                        <button
                            onClick={handleInstagram}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-pink-500/20 active:scale-95"
                        >
                            <Instagram size={20} />
                            Ver no Instagram
                        </button>
                    )}
                </div>
            </div>

            {/* Feed Toggle */}
            <div className="max-w-xl mx-auto border-t border-border">
                <div className="flex">
                    <button
                        onClick={() => setViewMode('feed')}
                        className={`flex-1 py-3 flex justify-center border-b-2 transition-colors ${viewMode === 'feed' ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground'}`}
                    >
                        <List size={20} />
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`flex-1 py-3 flex justify-center border-b-2 transition-colors ${viewMode === 'grid' ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground'}`}
                    >
                        <GridIcon size={20} />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-xl mx-auto min-h-[50vh] bg-secondary/30">
                {viewMode === 'feed' ? (
                    <div className="flex flex-col gap-4 py-4 px-2 md:px-0">
                        {posts.length > 0 ? (
                            posts.map(post => (
                                <PostCard
                                    key={post.id}
                                    post={{
                                        ...post,
                                        profile_name: profile.name,
                                        profile_username: profile.username,
                                        profile_avatar: undefined
                                    }}
                                    isFavorited={false}
                                    onBookmark={() => { }}
                                    onHighlight={() => { }}
                                />
                            ))
                        ) : (
                            <div className="text-center py-20 text-muted-foreground">
                                <p>Nenhuma publicação ainda.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-0.5">
                        {posts.map((post) => (
                            <div key={post.id} className="aspect-square bg-card relative group cursor-pointer border border-border/50">
                                <div className="absolute inset-0 flex items-center justify-center text-center p-1">
                                    <span className="text-[10px] font-bold text-muted-foreground line-clamp-3">
                                        {post.description}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// Start of Bookmark Icon fix (it was missing in import)
import { Bookmark } from 'lucide-react';

export default PublicProfile;
