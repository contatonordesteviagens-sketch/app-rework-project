import React from 'react';
import { Trophy, Star, Zap } from 'lucide-react';
import { calculateLevel, getProgressToNextLevel, getNextLevelThreshold } from '@/lib/gamification';

interface LevelBadgeProps {
    level: number;
    xp: number;
    credits: number;
    size?: 'sm' | 'md' | 'lg';
}

const LevelBadge: React.FC<LevelBadgeProps> = ({ level, xp, credits, size = 'md' }) => {
    const progress = getProgressToNextLevel(xp, level);
    const nextThreshold = getNextLevelThreshold(level);

    const sizeClasses = {
        sm: 'text-xs p-1',
        md: 'text-sm p-2',
        lg: 'text-base p-3'
    };

    return (
        <div className="flex flex-col gap-2 w-full max-w-xs animate-in">
            {/* Level Info */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-warning/20 p-1.5 rounded-lg border border-warning/50">
                        <Trophy size={size === 'sm' ? 14 : 18} className="text-warning" />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-2xs font-bold text-muted-foreground uppercase">Nível</span>
                        <span className={`font-black text-foreground ${size === 'lg' ? 'text-xl' : 'text-lg'}`}>
                            {level}
                        </span>
                    </div>
                </div>

                {/* Credits Badge */}
                <div className="flex items-center gap-1.5 bg-accent/10 px-2 py-1 rounded-lg border border-accent/20">
                    <Zap size={14} className="text-accent fill-accent" />
                    <span className="text-xs font-bold text-accent">{credits} Créditos</span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
                <div className="flex justify-between text-2xs font-medium text-muted-foreground">
                    <span>XP: {xp}</span>
                    <span>Próximo: {nextThreshold} XP</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden border border-border">
                    <div
                        className="h-full bg-warning transition-all duration-1000 ease-out relative overflow-hidden"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LevelBadge;
