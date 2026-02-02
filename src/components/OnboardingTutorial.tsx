import React, { useState } from 'react';
import { CheckCircle2, Circle, PartyPopper, Share2, PenSquare, UserCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { XP_REWARDS } from '@/lib/gamification';

const OnboardingTutorial: React.FC = () => {
    const { profile } = useAuth();
    const [isOpen, setIsOpen] = useState(true);
    const [isMinimized, setIsMinimized] = useState(true); // Default to minimized on mobile

    if (!profile || profile.level > 1 || !isOpen) return null;

    // Basic checks
    const hasCompletedProfile = profile.bio && profile.profile_emoji !== '🧑‍💼';
    const hasPosted = profile.completed_projects > 0;
    const hasShared = false;

    const steps = [
        {
            id: 1,
            label: 'Complete seu Perfil',
            xp: XP_REWARDS.PROFILE_COMPLETED,
            icon: UserCheck,
            done: hasCompletedProfile,
            link: '/profile'
        },
        {
            id: 2,
            label: 'Crie sua 1ª Publicação',
            xp: XP_REWARDS.POST_CREATED,
            icon: PenSquare,
            done: hasPosted,
            link: '/create'
        },
        {
            id: 3,
            label: 'Compartilhe seu Perfil',
            xp: XP_REWARDS.PROFILE_SHARED,
            icon: Share2,
            done: hasShared,
            action: async () => {
                if (navigator.share) {
                    try {
                        await navigator.share({
                            title: 'b2bico',
                            text: `Confira meu perfil no b2bico: ${profile.name}`,
                            url: window.location.href
                        });
                    } catch (err) { console.log(err); }
                } else {
                    try {
                        await navigator.clipboard.writeText(window.location.href);
                        alert('Link copiado!');
                    } catch (err) { console.log(err); }
                }
            }
        }
    ];

    const completedCount = steps.filter(s => s.done).length;
    const totalSteps = steps.length;
    const progress = (completedCount / totalSteps) * 100;

    if (completedCount === totalSteps) return null;

    if (isMinimized) {
        return (
            <button
                onClick={() => setIsMinimized(false)}
                className="fixed bottom-20 right-4 z-40 bg-gradient-to-r from-accent to-purple-600 text-white p-3 rounded-full shadow-lg shadow-purple-500/30 hover:scale-110 transition-transform animate-in zoom-in duration-300"
            >
                <PartyPopper size={24} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            </button>
        );
    }

    return (
        <div className="fixed bottom-20 right-4 z-40 animate-in slide-in-from-bottom-5 fade-in duration-300">
            <div className="bg-card border border-accent/20 shadow-2xl rounded-2xl w-72 overflow-hidden ring-1 ring-black/5">
                {/* Header */}
                <div className="bg-gradient-to-r from-accent to-purple-600 p-4 text-white flex justify-between items-start">
                    <div>
                        <h3 className="font-black text-lg flex items-center gap-2">
                            <PartyPopper size={20} /> Comece Aqui!
                        </h3>
                        <p className="text-xs opacity-90 mt-1">Ganhe XP e destaque seu perfil</p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsMinimized(true)}
                            className="text-white/70 hover:text-white hover:bg-white/10 p-1 rounded transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/70 hover:text-white hover:bg-white/10 p-1 rounded transition-colors"
                        >
                            <X size={16} strokeWidth={3} />
                        </button>
                    </div>
                </div>

                {/* Progress */}
                <div className="h-1 w-full bg-secondary">
                    <div
                        className="h-full bg-accent transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Steps */}
                <div className="p-2 max-h-[60vh] overflow-y-auto">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${step.done ? 'opacity-50' : 'hover:bg-secondary'
                                }`}
                        >
                            {step.done ? (
                                <CheckCircle2 size={24} className="text-success min-w-[24px]" />
                            ) : (
                                <Circle size={24} className="text-muted-foreground min-w-[24px]" />
                            )}

                            <div className="flex-1 min-w-0">
                                {step.link ? (
                                    <Link
                                        to={step.link}
                                        className="block group"
                                        onClick={() => setIsMinimized(true)}
                                    >
                                        <p className={`font-bold text-sm truncate ${step.done ? 'line-through text-muted-foreground' : 'text-foreground group-hover:text-accent'}`}>
                                            {step.label}
                                        </p>
                                        {!step.done && (
                                            <span className="text-2xs font-bold text-warning flex items-center gap-1">
                                                +{step.xp} XP
                                            </span>
                                        )}
                                    </Link>
                                ) : (
                                    <button onClick={step.action} className="text-left w-full group">
                                        <p className={`font-bold text-sm truncate ${step.done ? 'line-through text-muted-foreground' : 'text-foreground group-hover:text-accent'}`}>
                                            {step.label}
                                        </p>
                                        {!step.done && (
                                            <span className="text-2xs font-bold text-warning flex items-center gap-1">
                                                +{step.xp} XP
                                            </span>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OnboardingTutorial;
