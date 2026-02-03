import React, { useEffect, useState } from 'react';
import { Trophy, Star, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

interface TopProfessional {
    user_id: string;
    name: string;
    username: string;
    profile_emoji: string;
    level: number;
    verified: boolean;
    score: number;
}

const TopProfessionals: React.FC = () => {
    const [professionals, setProfessionals] = useState<TopProfessional[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTopProfessionals();
    }, []);

    const fetchTopProfessionals = async () => {
        setIsLoading(true);
        const { data, error } = await (supabase.rpc as any)('get_top_professionals', { limit_count: 10 });

        if (!error && data) {
            setProfessionals(data);
        }
        setIsLoading(false);
    };

    const getMedalEmoji = (index: number) => {
        if (index === 0) return '🥇';
        if (index === 1) return '🥈';
        if (index === 2) return '🥉';
        return `${index + 1}.`;
    };

    if (isLoading) {
        return (
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-pulse">
                <div className="h-6 bg-secondary rounded w-3/4 mb-4"></div>
                <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-12 bg-secondary rounded"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 flex items-center gap-2">
                <Trophy size={24} className="text-white" />
                <h2 className="text-lg font-black text-white">Top 10 Profissionais do Mês</h2>
            </div>

            {/* List */}
            <div className="divide-y divide-border">
                {professionals.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground text-sm">
                        Nenhum profissional ranqueado ainda este mês.
                    </div>
                ) : (
                    professionals.map((pro, index) => (
                        <div
                            key={pro.user_id}
                            onClick={() => navigate(`/profile/${pro.username}`)}
                            className="p-4 hover:bg-secondary/30 transition-colors cursor-pointer flex items-center gap-3"
                        >
                            {/* Rank */}
                            <div className="text-xl font-black w-8 text-center">
                                {getMedalEmoji(index)}
                            </div>

                            {/* Emoji Avatar */}
                            <div className="text-3xl">{pro.profile_emoji || '👤'}</div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="font-bold text-sm truncate">{pro.name}</p>
                                    {pro.verified && (
                                        <CheckCircle size={14} className="text-blue-500 fill-blue-500 shrink-0" />
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">@{pro.username}</p>
                            </div>

                            {/* Level & Score */}
                            <div className="text-right shrink-0">
                                <div className="flex items-center gap-1 justify-end mb-1">
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <span className="text-xs font-bold">Nível {pro.level}</span>
                                </div>
                                <p className="text-[10px] text-muted-foreground">{Math.floor(pro.score)} pts</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-secondary/50 text-center">
                <p className="text-xs text-muted-foreground">
                    Ranking atualizado mensalmente baseado em atividade
                </p>
            </div>
        </div>
    );
};

export default TopProfessionals;
