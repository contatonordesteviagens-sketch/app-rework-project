import React, { useEffect, useState } from 'react';
import { Trash2, Ban, Shield, User, FileText, DollarSign } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard: React.FC = () => {
    const { toast } = useToast();
    const [stats, setStats] = useState({ users: 0, posts: 0, revenue: 0 });
    const [recentUsers, setRecentUsers] = useState<any[]>([]);
    const [recentPosts, setRecentPosts] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'users' | 'posts'>('users');
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        setIsLoading(true);
        // Stats
        const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
        const { count: postsCount } = await supabase.from('posts').select('*', { count: 'exact', head: true });

        // Revenue (Simulated based on verified profiles or manual logic for now)
        // In a real scenario, we'd query the 'transactions' table.
        // For MVP demo, lets assumes $10 per "Professional" user as a metric
        const { count: proCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('type', 'PROFESSIONAL');

        setStats({
            users: usersCount || 0,
            posts: postsCount || 0,
            revenue: (proCount || 0) * 29.90 // Simulated value of R$ 29,90 per pro
        });

        // Users
        const { data: users } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(20);
        setRecentUsers(users || []);

        // Posts
        const { data: posts } = await supabase.from('posts').select('*').order('created_at', { ascending: false }).limit(20);
        setRecentPosts(posts || []);

        setIsLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDeletePost = async (postId: string) => {
        if (!confirm('Tem certeza que deseja apagar este post?')) return;

        const { error } = await supabase.from('posts').delete().eq('id', postId);
        if (error) {
            toast({ title: "Erro ao apagar", variant: "destructive" });
        } else {
            toast({ title: "Post apagado!", className: "bg-green-500 text-white" });
            fetchData();
        }
    };

    const handleBanUser = async (userId: string) => {
        if (!confirm('BANIR usuário? Ele perderá acesso.')) return;

        // Logical ban or delete. Let's start with delete for "Rats".
        const { error } = await supabase.from('profiles').delete().eq('user_id', userId);
        if (error) {
            toast({ title: "Erro ao banir", description: "Pode haver vínculos no banco.", variant: "destructive" });
        } else {
            toast({ title: "Usuário Banido/Removido!", className: "bg-destructive text-white" });
            fetchData();
        }
    };

    const [selectedUser, setSelectedUser] = useState<any>(null);

    const handleVerifyUser = async (user: any) => {
        const newStatus = !user.verified;
        const { error } = await supabase.from('profiles').update({ verified: newStatus }).eq('id', user.id);

        if (error) {
            toast({ title: "Erro ao atualizar", variant: "destructive" });
        } else {
            toast({ title: newStatus ? "Usuário Verificado! ✅" : "Verificação Removida", className: "bg-green-500 text-white" });
            setRecentUsers(recentUsers.map(u => u.id === user.id ? { ...u, verified: newStatus } : u));
            if (selectedUser?.id === user.id) setSelectedUser({ ...selectedUser, verified: newStatus });
        }
    };

    return (
        <div className="min-h-screen bg-background p-6 animate-in fade-in">
            <h1 className="text-3xl font-black text-foreground mb-8 flex items-center gap-2">
                <Shield size={32} className="text-destructive" /> Painel Administrativo
            </h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
                    <p className="text-muted-foreground font-bold uppercase text-xs">Total Usuários</p>
                    <p className="text-4xl font-black text-foreground mt-2">{stats.users}</p>
                </div>
                <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
                    <p className="text-muted-foreground font-bold uppercase text-xs">Total Posts</p>
                    <p className="text-4xl font-black text-accent mt-2">{stats.posts}</p>
                </div>
                <div className="bg-card border border-border p-6 rounded-xl shadow-sm relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                        <DollarSign size={64} />
                    </div>
                    <p className="text-muted-foreground font-bold uppercase text-xs">Receita Estimada</p>
                    <p className="text-4xl font-black text-green-500 mt-2">
                        R$ {((stats as any).revenue || 0).toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-border mb-6">
                <button
                    onClick={() => setActiveTab('users')}
                    className={`pb-3 px-2 text-sm font-bold flex items-center gap-2 ${activeTab === 'users' ? 'border-b-2 border-foreground text-foreground' : 'text-muted-foreground'}`}
                >
                    <User size={18} /> Usuários Recentes
                </button>
                <button
                    onClick={() => setActiveTab('posts')}
                    className={`pb-3 px-2 text-sm font-bold flex items-center gap-2 ${activeTab === 'posts' ? 'border-b-2 border-foreground text-foreground' : 'text-muted-foreground'}`}
                >
                    <FileText size={18} /> Posts Recentes
                </button>
            </div>

            {/* Content */}
            {isLoading ? (
                <div className="py-10 text-center text-muted-foreground">Carregando dados...</div>
            ) : (
                <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                    {activeTab === 'users' && (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-secondary text-muted-foreground font-bold uppercase text-xs">
                                <tr>
                                    <th className="p-4">Nome</th>
                                    <th className="p-4">Tipo</th>
                                    <th className="p-4">Email/Contato</th>
                                    <th className="p-4 text-right">Ação</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {recentUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-secondary/30 transition-colors">
                                        <td className="p-4 font-bold flex items-center gap-2 cursor-pointer" onClick={() => setSelectedUser(user)}>
                                            <span className="text-xl">{user.profile_emoji}</span> {user.name}
                                            {user.verified && <span className="text-accent">✓</span>}
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-2xs font-black uppercase ${user.type === 'PROFESSIONAL' ? 'bg-accent/10 text-accent' : 'bg-green-500/10 text-green-600'}`}>
                                                {user.type === 'PROFESSIONAL' ? 'Pro' : 'Cliente'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-muted-foreground">
                                            {user.username} <br />
                                            <span className="text-xs opacity-70">{user.whatsapp || 'Sem zap'}</span>
                                        </td>
                                        <td className="p-4 text-right flex justify-end gap-2">
                                            <button
                                                onClick={() => setSelectedUser(user)}
                                                className="p-2 text-foreground hover:bg-secondary rounded"
                                                title="Ver Detalhes"
                                            >
                                                <FileText size={18} />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleBanUser(user.user_id); }}
                                                className="p-2 text-destructive hover:bg-destructive/10 rounded"
                                                title="Banir/Excluir"
                                            >
                                                <Ban size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                    {activeTab === 'posts' && (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-secondary text-muted-foreground font-bold uppercase text-xs">
                                <tr>
                                    <th className="p-4">Título</th>
                                    <th className="p-4">Categoria</th>
                                    <th className="p-4">Conteúdo</th>
                                    <th className="p-4 text-right">Ação</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {recentPosts.map(post => (
                                    <tr key={post.id} className="hover:bg-secondary/30 transition-colors">
                                        <td className="p-4 font-bold">{post.title || 'Sem título'}</td>
                                        <td className="p-4">
                                            <span className="bg-secondary px-2 py-1 rounded text-2xs font-bold uppercase">
                                                {post.category}
                                            </span>
                                        </td>
                                        <td className="p-4 text-muted-foreground max-w-xs truncate">
                                            {post.description}
                                        </td>
                                        <td className="p-4 text-right">
                                            <button
                                                onClick={() => handleDeletePost(post.id)}
                                                className="p-2 text-destructive hover:bg-destructive/10 rounded"
                                                title="Apagar Post"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* User Details Modal */}
            {selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
                    <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-border flex justify-between items-center">
                            <h2 className="text-xl font-black flex items-center gap-2">
                                <span className="text-2xl">{selectedUser.profile_emoji}</span>
                                {selectedUser.name}
                            </h2>
                            <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-secondary rounded-full">
                                <span className="font-bold">✕</span>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-secondary rounded-xl">
                                    <p className="text-2xs font-bold uppercase text-muted-foreground">Username</p>
                                    <p className="font-bold">@{selectedUser.username}</p>
                                </div>
                                <div className="p-3 bg-secondary rounded-xl">
                                    <p className="text-2xs font-bold uppercase text-muted-foreground">Tipo</p>
                                    <p className="font-bold">{selectedUser.type}</p>
                                </div>
                                <div className="p-3 bg-secondary rounded-xl">
                                    <p className="text-2xs font-bold uppercase text-muted-foreground">Créditos</p>
                                    <p className="font-bold text-accent">{selectedUser.credits}</p>
                                </div>
                                <div className="p-3 bg-secondary rounded-xl">
                                    <p className="text-2xs font-bold uppercase text-muted-foreground">Location</p>
                                    <p className="font-bold">{selectedUser.location || 'N/A'}</p>
                                </div>
                            </div>

                            <div className="p-4 border border-border rounded-xl">
                                <p className="text-2xs font-bold uppercase text-muted-foreground mb-1">Bio</p>
                                <p className="text-sm italic text-muted-foreground">"{selectedUser.bio || 'Sem bio'}"</p>
                            </div>

                            <button
                                onClick={() => handleVerifyUser(selectedUser)}
                                className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${selectedUser.verified ? 'bg-secondary text-foreground hover:bg-destructive/10 hover:text-destructive' : 'bg-green-500 text-white hover:bg-green-600'}`}
                            >
                                {selectedUser.verified ? 'Remover Verificado ❌' : 'Verificar Usuário ✅'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
