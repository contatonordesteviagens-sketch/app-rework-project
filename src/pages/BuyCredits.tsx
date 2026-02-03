import React from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const BuyCredits: React.FC = () => {
    const navigate = useNavigate();
    const { profile } = useAuth();

    const handleCopyPix = () => {
        // This is a placeholder Pix key or instruction
        navigator.clipboard.writeText("00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913B2Bico LTDA6008Brasilia62070503***6304ABCD");
        alert("Código Pix copiado! (Simulação)");
    };

    return (
        <div className="min-h-screen bg-background flex flex-col animate-in fade-in">
            {/* Header */}
            <div className="p-4 flex items-center gap-4 border-b border-border">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-secondary rounded-full">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="font-bold text-xl">Carteira e Créditos</h1>
            </div>

            <div className="p-6 max-w-md mx-auto w-full">
                {/* Current Balance */}
                <div className="bg-gradient-to-r from-accent to-purple-600 rounded-2xl p-6 text-white mb-8 shadow-lg relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="opacity-90 text-sm font-medium mb-1">Seu Saldo Atual</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-black">{profile?.credits || 0}</span>
                            <span className="text-lg opacity-80">créditos</span>
                        </div>
                    </div>
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-4 -translate-y-4">
                        <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05 1.18 1.91 2.53 1.91 1.29 0 2.13-.72 2.13-1.55 0-1.35-1.91-1.94-3.55-2.82-1.94-1.05-3.04-2.34-3.04-4.21 0-1.87 1.34-3.2 3.24-3.57V2.5h2.67v1.9c1.76.35 2.95 1.48 3.03 3.14h-1.9c-.11-.84-.96-1.52-2.14-1.52-1.23 0-2.07.67-2.07 1.46 0 1.23 2.05 1.87 3.76 2.87 1.84 1.05 2.86 2.45 2.86 4.31 0 1.99-1.39 3.52-3.4 3.93z" /></svg>
                    </div>
                </div>

                <h2 className="font-bold text-lg mb-4">Adicionar Créditos</h2>

                {/* Package Card */}
                <div className="border border-border rounded-xl p-5 hover:border-accent transition-colors bg-card relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                        OFERTA ESPECIAL
                    </div>

                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg">Pacote Acelerador 🚀</h3>
                            <p className="text-muted-foreground text-sm">100 Créditos (Upgrade)</p>
                        </div>
                        <div className="text-right">
                            <span className="block font-black text-xl text-green-600">R$ 10,00</span>
                        </div>
                    </div>

                    <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Destaque 10 posts diferentes</li>
                        <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Acesso imediato ao Painel Pro</li>
                        <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> 100 Créditos na conta</li>
                    </ul>

                    <a
                        href={profile?.user_id
                            ? `https://buy.stripe.com/aFafZi2PE5MAgPh24s8so06?client_reference_id=${profile.user_id}`
                            : "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center bg-green-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity"
                        onClick={(e) => {
                            if (!profile?.user_id) {
                                e.preventDefault();
                                alert('❌ Erro: Usuário não identificado. Tente fazer logout e login novamente.');
                            }
                        }}
                    >
                        Pagar R$ 10,00
                    </a>
                    <p className="text-xs text-center text-muted-foreground mt-3 flex items-center justify-center gap-1">
                        🔒 Pagamento processado via Stripe
                    </p>
                </div>

                {/* Benefits Info */}
                <div className="mt-8 bg-secondary/50 rounded-xl p-4">
                    <h3 className="font-bold text-sm mb-2">Para que servem os créditos?</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Os créditos permitem que você use a função <strong>"Impulsionar"</strong> nas suas publicações.
                        Isso faz com que seu serviço ou vaga apareça para mais pessoas, aumentando suas chances de fechar negócio.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BuyCredits;
