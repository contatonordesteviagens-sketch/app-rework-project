```javascript
import React, { useEffect, useState } from 'react';
import { Trophy, Star, Target, CheckCircle, Zap, LayoutDashboard, Share2, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useGamification } from '@/hooks/useGamification';
import { useNavigate } from 'react-router-dom'; // Added useNavigate import

const Challenges = () => {
    const { stats, isLoading: isGamificationLoading } = useGamification();
    const { profile, isLoading: isAuthLoading } = useAuth();
    const navigate = useNavigate(); // Added navigate hook

    // Temporary calculate XP progress based on stats (mock logic for now until DB has XP)
    const currentXp = stats?.xp || 0;
    const nextLevelXp = (stats?.level || 1) * 1000;
    const xpProgress = (currentXp % 1000) / 10; // 0-100% for current level progress

    // Mock daily challenges - these would ideally come from a DB table
    const challenges = [
        {
            id: 1,
            icon: <Share2 className="text-blue-500" size={24} />,
            title: 'Poste 3 serviços hoje',
            description: 'Publique 3 ofertas diferentes',
            progress: 1,
            total: 3,
            reward: 50,
            completed: false
        },
        {
            id: 2,
            icon: <User className="text-purple-500" size={24} />,
            title: 'Complete seu perfil',
            description: 'Adicione bio, Instagram e WhatsApp',
            progress: 0,
            total: 1,
            reward: 30,
            completed: !!(profile?.bio && profile?.whatsapp),
        },
        {
            id: 3,
            icon: <Zap className="text-yellow-500" size={24} />,
            title: 'Ganhe 10 visualizações',
            description: 'Seu perfil precisa ser visto 10 vezes',
            progress: 4,
            total: 10,
            reward: 25,
            completed: false
        }
    ];

    useEffect(() => {
        if (profile) {
            // Next level calculation (mock: each level is 1000 XP * level)
            const nextLevelXp = (profile.level || 1) * 1000;
            const currentLevelXp = profile.xp || 0;
            // Simplified progress bar
            const percent = (currentLevelXp % 1000) / 10; // 0-100%
            setXpProgress(Math.min(percent, 100));
        }
    }, [profile]);

    if (isLoading) {
        return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div></div>;
    }

    return (
        <div className="animate-in fade-in duration-500 pb-20">
            {/* Header / Stats */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 md:p-10 text-white rounded-b-3xl md:rounded-3xl md:m-4 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-black mb-1">Central de Desafios</h1>
                        <p className="opacity-90 text-sm">Complete missões e suba de nível!</p>
                    </div>
                    <Trophy size={48} className="opacity-80 md:hidden" />
                    <div className="hidden md:block bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-2">
                            <span className="text-4xl font-black text-white">{stats.streak_count}</span>
                            <span className="text-xl font-bold text-white/90">dias</span>
                        </div>
                        <p className="text-white/80 font-medium">Sequência ativa</p>
                    </div>
                </div>

                {/* Level Progress */}
                <div className="bg-black/20 p-4 rounded-2xl backdrop-blur-md">
                    <div className="flex justify-between text-sm font-bold mb-2">
                        <span>XP: {profile?.xp || 0}</span>
                        <span>Próximo Nível: {(profile?.level || 1) * 1000} XP</span>
                    </div>
                    <div className="h-3 bg-black/30 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-1000 ease-out"
                            style={{ width: `${ xpProgress }% ` }}
                        />
                    </div>
                </div>
            </div>

            {/* Daily Streak Section */}
            <div className="px-4 md:px-8 mt-6">
                <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center justify-between bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full">
                            <Zap className="text-orange-500 fill-orange-500" size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-foreground">Sequência Diária</h3>
                            <p className="text-sm text-muted-foreground">Volte amanhã para manter o fogo!</p>
                        </div>
                    </div>
                    <div className="text-center">
                        <span className="block text-2xl font-black text-orange-600 dark:text-orange-400">1</span>
                        <span className="text-xs font-bold text-orange-600/70 dark:text-orange-400/70 uppercase">Dias</span>
                    </div>
                </div>
            </div>

            {/* Challenges List */}
            <div className="px-4 md:px-8 mt-8 space-y-4">
                <h2 className="text-xl font-black flex items-center gap-2">
                    <Target className="text-primary" />
                    Missões de Hoje
                </h2>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {challenges.map((challenge) => (
                        <div
                            key={challenge.id}
                            className={`bg - card border - none shadow - lg rounded - 2xl p - 5 relative overflow - hidden transition - all hover: scale - [1.02] ${ challenge.completed ? 'opacity-75' : '' } `}
                        >
                            {/* Progress Bar Background */}
                            <div
                                className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full"
                            >
                                <div
                                    className="h-full bg-primary transition-all rounded-r-full"
                                    style={{ width: `${ (challenge.progress / challenge.total) * 100 }% ` }}
                                />
                            </div>

                            <div className="flex justify-between items-start mb-3">
                                <div className="p-2 bg-secondary rounded-xl">
                                    {challenge.icon}
                                </div>
                                <div className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-lg flex items-center gap-1">
                                    +{challenge.reward} XP
                                </div>
                            </div>

                            <h3 className="font-bold text-lg mb-1">{challenge.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs font-bold bg-secondary px-2 py-1 rounded-md text-muted-foreground">
                                    {challenge.progress} / {challenge.total}
                                </span>
                                {challenge.completed ? (
                                    <button disabled className="px-4 py-2 bg-green-500 text-white rounded-xl font-bold text-sm flex items-center gap-1">
                                        <CheckCircle size={16} /> Feito
                                    </button>
                                ) : (
                                    <button
                                        className="px-4 py-2 bg-foreground text-background rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
                                        onClick={() => navigate('/create')} // Example action
                                    >
                                        Ir
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Rewards Store Teaser */}
            <div className="px-4 md:px-8 mt-8 pb-10">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white text-center">
                    <h2 className="text-2xl font-black mb-2">Loja de Recompensas</h2>
                    <p className="opacity-90 mb-6">Use seu XP e Créditos para comprar destaques e badges exclusivos.</p>
                    <button
                        onClick={() => navigate('/credits')}
                        className="px-6 py-3 bg-white text-purple-600 font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
                    >
                        Ver Loja
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Challenges;
