import React from 'react';
import { Target, Zap, TrendingUp, Award, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import GamificationPanel from '@/components/GamificationPanel';

const ChallengesPage: React.FC = () => {
    const { profile } = useAuth();

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 md:p-8 text-white">
                <h1 className="text-2xl md:text-3xl font-black mb-2">🎯 Desafios</h1>
                <p className="text-sm md:text-base opacity-90">
                    Complete missões, ganhe XP e suba no ranking!
                </p>
            </div>

            {/* User Stats Card */}
            <div className="px-4 md:px-8 -mt-8 mb-6">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                            <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                {(profile as any)?.level || 1}
                            </div>
                            <div className="text-xs text-muted-foreground font-bold uppercase">Nível</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-black text-yellow-600">
                                {(profile as any)?.xp || 0}
                            </div>
                            <div className="text-xs text-muted-foreground font-bold uppercase">XP Total</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-black text-green-600">
                                {profile?.credits || 0}
                            </div>
                            <div className="text-xs text-muted-foreground font-bold uppercase">Créditos</div>
                        </div>
                    </div>

                    {/* Buy Credits CTA */}
                    <Link
                        to="/credits"
                        className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-black rounded-xl hover:opacity-90 transition-opacity shadow-lg"
                    >
                        <Zap size={20} />
                        Comprar Créditos
                    </Link>
                </div>
            </div>

            {/* Gamification Panel */}
            <div className="px-4 md:px-8">
                <GamificationPanel />
            </div>

            {/* Premium Features Card */}
            <div className="px-4 md:px-8 mt-6">
                <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-black mb-2">💎 Destaque sua publicação</h3>
                    <p className="text-sm opacity-90 mb-4">
                        Impulsione seus serviços e apareça para +1000 pessoas diariamente!
                    </p>
                    <Link
                        to="/credits"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-900 font-black rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        <TrendingUp size={18} />
                        Impulsionar Agora
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ChallengesPage;
