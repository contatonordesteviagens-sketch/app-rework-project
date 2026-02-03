import React from 'react';
import { TrendingUp, Eye, MousePointerClick, Award, Target } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    trend?: string;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, trend, color }) => (
    <div className={`bg-gradient-to-br ${color} p-4 rounded-xl shadow-lg`}>
        <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {icon}
            </div>
            {trend && (
                <span className="text-xs font-bold text-white/90 bg-white/20 px-2 py-1 rounded-full">
                    {trend}
                </span>
            )}
        </div>
        <p className="text-2xl font-black text-white mb-1">{value}</p>
        <p className="text-xs font-semibold text-white/80">{label}</p>
    </div>
);

const ProfileStats: React.FC = () => {
    const { profile } = useAuth();

    if (!profile) return null;

    // Mock data - replace with real analytics later
    const stats = {
        views: profile.profile_views || 0,
        clicks: profile.whatsapp_clicks || 0,
        level: profile.level || 1,
        xp: profile.xp || 0,
        nextLevelXp: (profile.level || 1) * 100,
    };

    const xpPercentage = ((stats.xp % 100) / stats.nextLevelXp) * 100;

    return (
        <div className="space-y-4 mb-6">
            {/* Level Progress */}
            <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <Award className="text-yellow-500" size={20} />
                        <span className="font-bold text-sm">Nível {stats.level}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {stats.xp % 100}/{stats.nextLevelXp} XP
                    </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                    <div
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-full transition-all duration-500"
                        style={{ width: `${xpPercentage}%` }}
                    />
                </div>
            </div>

            {/* Performance Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
                <StatCard
                    icon={<Eye size={20} className="text-white" />}
                    label="Visualizações"
                    value={stats.views}
                    trend="+12%"
                    color="from-blue-500 to-blue-600"
                />
                <StatCard
                    icon={<MousePointerClick size={20} className="text-white" />}
                    label="Cliques"
                    value={stats.clicks}
                    trend="+8%"
                    color="from-green-500 to-green-600"
                />
                <StatCard
                    icon={<Target size={20} className="text-white" />}
                    label="Conversão"
                    value={stats.clicks > 0 ? `${Math.round((stats.clicks / stats.views) * 100)}%` : '0%'}
                    color="from-orange-500 to-orange-600"
                />
                <StatCard
                    icon={<TrendingUp size={20} className="text-white" />}
                    label="Ranking"
                    value={`#${Math.max(1, 100 - stats.level * 10)}`}
                    color="from-purple-500 to-purple-600"
                />
            </div>

            {/* Upgrade CTA */}
            {stats.level < 5 && (
                <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-yellow-500/20 rounded-lg">
                            <Award className="text-yellow-600" size={20} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-sm mb-1">Aumente seu alcance! 🚀</h3>
                            <p className="text-xs text-muted-foreground mb-3">
                                Impulsione seus posts para aparecer para +1000 pessoas
                            </p>
                            <a
                                href="/buy-credits"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full hover:opacity-90 transition-opacity"
                            >
                                <Zap size={14} />
                                Comprar Créditos
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfileStats;

function Zap(arg0: { size: number; }): React.ReactNode {
    throw new Error('Function not implemented.');
}
