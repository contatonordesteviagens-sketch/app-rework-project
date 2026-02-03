import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Gift, Users, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';

interface ReferralModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ReferralModal: React.FC<ReferralModalProps> = ({ isOpen, onClose }) => {
    const { profile } = useAuth();
    const [copied, setCopied] = useState(false);
    const [referralCode, setReferralCode] = useState('');
    const [referralCount, setReferralCount] = useState(0);
    const [totalEarned, setTotalEarned] = useState(0);

    useEffect(() => {
        if (profile?.user_id) {
            generateOrGetReferralCode();
            fetchReferralStats();
        }
    }, [profile?.user_id]);

    const generateOrGetReferralCode = async () => {
        if (!profile?.user_id) return;

        // Check if user already has a referral code
        const { data: existingProfile } = await supabase
            .from('profiles')
            .select('referral_code')
            .eq('user_id', profile.user_id)
            .single();

        if (existingProfile?.referral_code) {
            setReferralCode(existingProfile.referral_code);
        } else {
            // Generate new code: first 3 letters of name + 4 random chars
            const namePrefix = (profile.name || 'USER').substring(0, 3).toUpperCase();
            const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
            const newCode = `${namePrefix}${randomSuffix}`;

            // Save to database
            await supabase
                .from('profiles')
                .update({ referral_code: newCode })
                .eq('user_id', profile.user_id);

            setReferralCode(newCode);
        }
    };

    const fetchReferralStats = async () => {
        if (!profile?.user_id) return;

        // Count users who used this referral code
        const { data: referrals } = await supabase
            .from('profiles')
            .select('user_id, credits')
            .eq('referred_by', profile.user_id);

        if (referrals) {
            setReferralCount(referrals.length);
            // Each referral = 50 credits minimum
            setTotalEarned(referrals.length * 50);
        }
    };

    const copyToClipboard = async (text: string) => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareWhatsApp = () => {
        const message = `🎁 Ganhe 50 créditos grátis no B2bico!\n\nUse meu código de indicação: ${referralCode}\n\n✨ Marketplace para serviços digitais\n🔗 ${window.location.origin}/auth?ref=${referralCode}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    };

    const shareInstagram = () => {
        const text = `🎁 Use o código ${referralCode} no B2bico e ganhe 50 créditos grátis! 🚀`;
        copyToClipboard(text);
        alert('💜 Texto copiado! Cole nas suas Stories do Instagram!');
    };

    if (!isOpen) return null;

    const referralLink = `${window.location.origin}/auth?ref=${referralCode}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-card rounded-2xl max-w-md w-full shadow-2xl border border-border animate-in">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-2xl">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-black text-white mb-1">Indique e Ganhe! 🎁</h2>
                            <p className="text-white/90 text-sm">Convide amigos e ganhe créditos</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X size={20} className="text-white" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl text-white">
                            <Users size={24} className="mb-2" />
                            <p className="text-2xl font-black">{referralCount}</p>
                            <p className="text-xs text-white/80">Amigos indicados</p>
                        </div>
                        <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl text-white">
                            <Zap size={24} className="mb-2" />
                            <p className="text-2xl font-black">{totalEarned}</p>
                            <p className="text-xs text-white/80">Créditos ganhos</p>
                        </div>
                    </div>

                    {/* Referral Code */}
                    <div>
                        <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">
                            Seu Código Exclusivo
                        </label>
                        <div className="flex gap-2">
                            <div className="flex-1 bg-secondary border-2 border-purple-500/30 rounded-xl p-4 text-center">
                                <p className="text-3xl font-black tracking-wider text-foreground">
                                    {referralCode || 'Carregando...'}
                                </p>
                            </div>
                            <button
                                onClick={() => copyToClipboard(referralCode)}
                                className="px-4 bg-secondary hover:bg-border rounded-xl transition-colors"
                            >
                                {copied ? (
                                    <Check size={20} className="text-green-500" />
                                ) : (
                                    <Copy size={20} className="text-muted-foreground" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Referral Link */}
                    <div>
                        <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">
                            Link de Indicação
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={referralLink}
                                readOnly
                                className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground"
                            />
                            <button
                                onClick={() => copyToClipboard(referralLink)}
                                className="px-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-colors"
                            >
                                {copied ? <Check size={18} /> : <Copy size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* How it works */}
                    <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-4">
                        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                            <Gift size={16} className="text-purple-600" />
                            Como Funciona
                        </h3>
                        <ul className="space-y-2 text-xs text-muted-foreground">
                            <li className="flex items-start gap-2">
                                <span className="text-purple-600 font-bold">1.</span>
                                <span>Compartilhe seu código com amigos</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-purple-600 font-bold">2.</span>
                                <span>Quando se cadastrarem, <strong className="text-foreground">ambos ganham 50 créditos!</strong></span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-purple-600 font-bold">3.</span>
                                <span>Se comprarem créditos, você ganha <strong className="text-foreground">+100 créditos bônus!</strong></span>
                            </li>
                        </ul>
                    </div>

                    {/* Share Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={shareWhatsApp}
                            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl font-bold transition-colors"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp
                        </button>
                        <button
                            onClick={shareInstagram}
                            className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white px-4 py-3 rounded-xl font-bold transition-opacity"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            Instagram
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReferralModal;
