import React, { useEffect, useState } from 'react';
import { Trophy, Target, Flame, TrendingUp, Award, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

interface Challenge {
    id: string;
    title: string;
    description: string;
    progress: number;
    goal: number;
    reward: number;
    icon: string;
}

type LeaderboardUser = {
    name: string;
    username: string;
    level: number | null;
    xp: number | null;
    avatar: string | null;
};

const GamificationPanel: React.FC = () => {
    const { profile } = useAuth();
    const [dailyChallenges, setDailyChallenges] = useState<Challenge[]>([]);
    const [streak, setStreak] = useState(0);
    const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);

    useEffect(() => {
        if (profile?.user_id) {
            loadDailyChallenges();
            loadStreak();
            loadLeaderboard();
        }
    }, [profile?.user_id]);

    const loadDailyChallenges = async () => {
        // Mock challenges - replace with actual database logic
        const challenges: Challenge[] = [
            {
                id: '1',
                title: 'Poste 3 serviços hoje',
                description: 'Publique 3 ofertas diferentes',
                progress: 1,
                goal: 3,
                reward: 50,
                icon: '📝'
            },
            {
                id: '2',
                title: 'Complete seu perfil',
                description: 'Adicione bio, Instagram e WhatsApp',
                progress: profile?.bio ? 1 : 0,
                goal: 1,
                reward: 30,
                icon: '👤'
            },
            {
                id: '3',
                title: 'Ganhe 10 visualizações',
                description: 'Seu perfil precisa ser visto 10 vezes',
                progress: profile?.profile_views || 0,
                goal: 10,
                reward: 25,
                icon: '👁️'
            }
        ];
        setDailyChallenges(challenges);
    };

    const loadStreak = async () => {
        // Streak is calculated based on consecutive days of activity
        // For now, we'll use a simple mock - this can be enhanced later
        // by adding streak_days and last_active_date columns to profiles
        setStreak(1); // Default streak
    };

    const loadLeaderboard = async () => {
        const { data } = await supabase
            .from('profiles')
            // NOTE: profile_emoji is not part of the current profiles schema/types.
            .select('name, username, level, xp, avatar')
            .order('xp', { ascending: false })
            .limit(10);

        if (data) {
            setLeaderboard(data as LeaderboardUser[]);
        }
    };

    if (!profile) return null;

    const userRank = leaderboard.findIndex(u => u.username === profile.username) + 1;

    return (
        <div className="space-y-4">
            {/* Streak Card */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-full">
                            <Flame size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-black">{streak} dias</p>
                            <p className="text-xs text-white/80">Sequência ativa 🔥</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold">+{streak * 5} XP</p>
                        <p className="text-xs text-white/80">Bonus diário</p>
                    </div>
                </div>
            </div>

            {/* Daily Challenges */}
            <div className="bg-card rounded-xl border border-border p-4">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-black text-sm flex items-center gap-2">
                        <Target size={18} className="text-purple-600" />
                        Desafios Diários
                    </h3>
                    <span className="text-xs text-muted-foreground">Reseta em 24h</span>
                </div>

                <div className="space-y-3">
                    {dailyChallenges.map(challenge => {
                        const percentage = (challenge.progress / challenge.goal) * 100;
                        const isCompleted = challenge.progress >= challenge.goal;

                        return (
                            <div key={challenge.id} className="space-y-2">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-lg">{challenge.icon}</span>
                                            <span className={`text-sm font-bold ${isCompleted ? 'text-green-600' : 'text-foreground'}`}>
                                                {challenge.title}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground">{challenge.description}</p>
                                    </div>
                                    <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-full">
                                        <Zap size={12} className="text-yellow-600" />
                                        <span className="text-xs font-bold text-yellow-600">+{challenge.reward}</span>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 bg-secondary rounded-full h-2 overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-500 ${isCompleted
                                                    ? 'bg-gradient-to-r from-green-500 to-green-600'
                                                    : 'bg-gradient-to-r from-purple-500 to-pink-500'
                                                }`}
                                            style={{ width: `${Math.min(percentage, 100)}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-muted-foreground min-w-[45px] text-right">
                                        {challenge.progress}/{challenge.goal}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-card rounded-xl border border-border p-4">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-black text-sm flex items-center gap-2">
                        <Trophy size={18} className="text-yellow-600" />
                        Top 10 Este Mês
                    </h3>
                    {userRank > 0 && (
                        <span className="text-xs font-bold text-purple-600">
                            Você está em #{userRank}
                        </span>
                    )}
                </div>

                <div className="space-y-2">
                    {leaderboard.slice(0, 5).map((user, index) => (
                        <div
                            key={user.username}
                            className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${user.username === profile.username ? 'bg-purple-500/10 border border-purple-500/30' : 'hover:bg-secondary'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${index === 0 ? 'bg-yellow-500 text-white' :
                                    index === 1 ? 'bg-gray-400 text-white' :
                                        index === 2 ? 'bg-orange-600 text-white' :
                                            'bg-secondary text-muted-foreground'
                                }`}>
                                {index < 3 ? '🏆' : index + 1}
                            </div>

                            <div className="flex items-center gap-2 flex-1">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={`Avatar de ${user.name}`}
                                        className="w-9 h-9 rounded-full object-cover border border-border"
                                        loading="lazy"
                                    />
                                ) : (
                                    <span className="text-2xl">🧑‍💼</span>
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold truncate">{user.name}</p>
                                    <p className="text-xs text-muted-foreground">Nível {user.level || 1}</p>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="text-sm font-black text-purple-600">{user.xp || 0}</p>
                                <p className="text-2xs text-muted-foreground">XP</p>
                            </div>
                        </div>
                    ))}
                </div>

                {leaderboard.length > 5 && (
                    <button className="w-full mt-3 text-xs font-bold text-purple-600 hover:text-purple-700 py-2">
                        Ver Top 10 completo →
                    </button>
                )}
            </div>

            {/* Achievement Preview */}
            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-4">
                <div className="flex items-center gap-3">
                    <Award size={32} className="text-purple-600" />
                    <div className="flex-1">
                        <h3 className="font-bold text-sm">Conquistas Desbloqueadas</h3>
                        <p className="text-xs text-muted-foreground">3 de 20 badges ganhos</p>
                    </div>
                    <button className="text-xs font-bold text-purple-600 hover:text-purple-700">
                        Ver todos
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GamificationPanel;
