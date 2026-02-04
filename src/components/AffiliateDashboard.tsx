import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Copy, Share2, Users, Coins, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const AffiliateDashboard = () => {
    const { profile, refreshProfile } = useAuth();
    const { toast } = useToast();
    const [withdrawLoading, setWithdrawLoading] = useState(false);
    const [pixKey, setPixKey] = useState(profile?.pix_key || '');

    // Update local state if profile loads later
    useEffect(() => {
        if (profile?.pix_key) setPixKey(profile.pix_key);
    }, [profile?.pix_key]);

    if (!profile?.referral_code) return null;

    const referralLink = `${window.location.origin}/auth?ref=${profile.referral_code}`;
    const balance = profile.affiliate_balance || 0;
    const MIN_WITHDRAWAL = 50;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink);
        toast({
            title: "Link copiado!",
            description: "Compartilhe com seus amigos.",
        });
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Convite B2bico',
                    text: 'Use meu código para ganhar benefícios no B2bico!',
                    url: referralLink,
                });
            } catch (err) {
                console.error('Error sharing', err);
            }
        } else {
            copyToClipboard();
        }
    };

    const handleWithdraw = async () => {
        if (balance < MIN_WITHDRAWAL) {
            toast({
                title: "Saldo insuficiente",
                description: `O mínimo para saque é R$ ${MIN_WITHDRAWAL},00`,
                variant: "destructive"
            });
            return;
        }

        if (!pixKey || pixKey.length < 5) {
            toast({
                title: "Chave PIX necessária",
                description: "Por favor, insira uma chave PIX válida para receber.",
                variant: "destructive"
            });
            return;
        }

        setWithdrawLoading(true);

        try {
            // 1. Save PIX key if changed
            if (pixKey !== profile.pix_key) {
                const { error: updateError } = await supabase
                    .from('profiles')
                    .update({ pix_key: pixKey } as any)
                    .eq('user_id', profile.user_id);

                if (updateError) throw updateError;
            }

            // 2. Create Withdrawal Request
            const { error: withdrawError } = await supabase
                .from('withdrawals')
                .insert({
                    user_id: profile.user_id,
                    amount: balance,
                    pix_key: pixKey,
                    status: 'pending'
                });

            if (withdrawError) throw withdrawError;

            // 3. Compensate local balance immediately (Optimistic UI)
            const { error: deductError } = await supabase
                .from('profiles')
                .update({ affiliate_balance: 0 } as any)
                .eq('user_id', profile.user_id);

            if (deductError) throw deductError;

            await refreshProfile();

            toast({
                title: "Saque solicitado!",
                description: "Em breve você receberá o PIX na sua conta.",
            });

        } catch (error: any) {
            console.error('Error withdrawing:', error);
            toast({
                title: "Erro ao solicitar",
                description: error.message || "Tente novamente mais tarde.",
                variant: "destructive"
            });
        } finally {
            setWithdrawLoading(false);
        }
    };

    return (
        <div className="bg-card border border-border rounded-xl overflow-hidden mb-6 shadow-sm">
            {/* Header with Balance */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white text-center">
                <p className="text-purple-100 text-sm font-medium mb-1">Seu Saldo Disponível</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-4xl font-black">R$ {balance.toFixed(2)}</span>
                </div>

                <div className="flex flex-col gap-3 max-w-sm mx-auto">
                    <input
                        type="text"
                        placeholder="Sua Chave PIX"
                        value={pixKey}
                        onChange={(e) => setPixKey(e.target.value)}
                        className="w-full p-2 rounded-lg text-black text-sm text-center outline-none focus:ring-2 focus:ring-accent"
                    />
                    <button
                        onClick={handleWithdraw}
                        disabled={withdrawLoading || balance < MIN_WITHDRAWAL}
                        className="w-full bg-white text-purple-600 font-bold py-2 rounded-lg hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
                    >
                        {withdrawLoading ? 'Processando...' : (
                            <>
                                <Coins size={18} />
                                Solicitar Saque
                            </>
                        )}
                    </button>
                    {balance < MIN_WITHDRAWAL && (
                        <p className="text-[10px] text-purple-200">Mínimo para saque: R$ {MIN_WITHDRAWAL},00</p>
                    )}
                </div>
            </div>

            <div className="p-6 space-y-6">
                {/* Code Display */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Seu Código</label>
                    <div className="bg-secondary p-4 rounded-xl flex items-center justify-between border border-border">
                        <span className="text-2xl font-black tracking-widest text-foreground">
                            {profile.referral_code}
                        </span>
                        <button
                            onClick={copyToClipboard}
                            className="p-2 hover:bg-background rounded-lg transition-colors text-muted-foreground hover:text-accent"
                        >
                            <Copy size={20} />
                        </button>
                    </div>
                </div>

                {/* Link Share */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Link de Convite</label>
                    <div className="flex gap-2">
                        <input
                            readOnly
                            value={referralLink}
                            className="flex-1 bg-secondary text-xs p-3 rounded-lg border border-border text-muted-foreground select-all outline-none"
                        />
                        <button
                            onClick={handleShare}
                            className="px-4 bg-accent text-white rounded-lg flex items-center gap-2 font-bold text-xs hover:bg-accent/90 transition-colors"
                        >
                            <Share2 size={16} /> Compartilhar
                        </button>
                    </div>
                </div>

                {/* Benefit Info */}
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl border border-border/50">
                    <div className="p-2 bg-green-500/10 rounded-lg">
                        <ArrowRight size={20} className="text-green-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-foreground">Como funciona o Saque?</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                            Acumule R$ 50,00 ou mais indicando amigos. Solicite o saque e receba via PIX na conta informada acima.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AffiliateDashboard;
