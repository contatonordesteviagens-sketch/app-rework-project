import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Settings, Grid, Tag, Bookmark, Share2, Star } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { usePosts, getCategoryLabel, DbPost } from '@/hooks/usePosts';
import { useToast } from '@/hooks/use-toast';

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
    const [activeTab, setActiveTab] = useState<'posts'>('posts');

    useEffect(() => {
        async function fetchProfile() {
            if (!username) return;

            setIsLoading(true);

            // Fetch profile by username (assuming username is unique or we handle it)
            // Ideally we'd query by username, but our schema might not enforce uniqueness on username yet
            // For now let's query profiles where username matches
            const { data: profiles, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('username', username) // Assumes username is unique enough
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
                // Map to DbPost type manually or reuse usePosts if it allowed filtering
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
                    title: `Perfil de ${profile?.name} no b2bico`,
                    text: `Confira os serviços de ${profile?.name}`,
                    url
                });
            } catch (err) {
                console.error("Error sharing", err);
            }
        } else {
            await navigator.clipboard.writeText(url);
            toast({ title: "Link copiado!", description: "Link do perfil copiado para a área de transferência." });
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full spin" />
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="flex flex-col animate-in pb-20">
            {/* Header */}
            <div className="px-5 py-6 md:px-8 md:py-8">
                <div className="flex flex-col md:flex-row md:items-start md:gap-12">
                    {/* Avatar */}
                    <div className="flex items-center justify-center mb-6 md:mb-0">
                        <div className="w-24 h-24 rounded-full bg-secondary border-2 border-accent flex items-center justify-center text-6xl shadow-lg">
                            {profile.profile_emoji || '🧑‍💼'}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="font-bold text-2xl text-foreground mb-1 flex items-center justify-center md:justify-start gap-2">
                            {profile.name}
                            {profile.type === 'PROFESSIONAL' && <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">PRO</span>}
                        </h1>
                        <p className="text-sm text-muted-foreground mb-3">@{profile.username}</p>
                        <p className="text-base text-foreground mb-4 max-w-md mx-auto md:mx-0">{profile.bio || 'Sem bio.'}</p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-3 text-sm font-medium text-foreground/80 mb-6">
                            {profile.location && <span>📍 {profile.location}</span>}
                            <span className="flex items-center gap-1 text-yellow-500">
                                <Star size={16} fill="currentColor" />
                                5.0 (Novo)
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 justify-center md:justify-start">
                            <button onClick={handleShare} className="flex items-center gap-2 px-6 py-2 bg-accent text-white rounded-xl font-bold hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-accent/20">
                                <Share2 size={18} />
                                Compartilhar
                            </button>
                            {/* Future: Rate User button */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Tabs */}
            <div className="flex border-t border-border mt-4">
                <div className="flex-1 py-3 flex items-center justify-center gap-2 border-b-2 border-foreground">
                    <Grid size={20} className="text-foreground" />
                    <span className="text-sm font-medium text-foreground">Publicações ({posts.length})</span>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[1px] bg-border">
                {posts.map((post) => (
                    <div key={post.id} className="aspect-square bg-card flex items-center justify-center p-2 group relative cursor-pointer hover:opacity-90">
                        <div className="w-full h-full bg-secondary border border-border rounded flex flex-col items-center justify-center text-2xs text-muted-foreground font-bold text-center p-2">
                            <span className={`text-3xs uppercase font-black mb-1 ${post.type === 'SERVICE' ? 'text-accent' : 'text-success'}`}>
                                {post.type === 'SERVICE' ? 'Serviço' : 'Vaga'}
                            </span>
                            <span className="line-clamp-2">{getCategoryLabel(post.category)}</span>
                        </div>
                    </div>
                ))}
                {posts.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        <Grid size={40} className="mx-auto mb-2 opacity-30" />
                        <p>Nenhuma publicação pública.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicProfile;
