import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, Mail, ArrowLeft } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface MagicLinkFormProps {
    onBack: () => void;
}

const MagicLinkForm: React.FC<MagicLinkFormProps> = ({ onBack }) => {
    const { signInWithMagicLink } = useAuth();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const { error } = await signInWithMagicLink(email);

            if (error) {
                throw error;
            }

            setIsSent(true);
            toast({
                title: "Link enviado!",
                description: "Verifique seu email para acessar sua conta.",
            });
        } catch (error: any) {
            toast({
                title: "Erro ao enviar",
                description: error.message || "Tente novamente.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (isSent) {
        return (
            <div className="w-full flex flex-col items-center text-center gap-4 animate-in fade-in zoom-in">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                    <Mail size={32} />
                </div>
                <h3 className="text-xl font-bold">Verifique seu email</h3>
                <p className="text-muted-foreground text-sm">
                    Enviamos um link de acesso para <strong>{email}</strong>.
                    Clique no link para entrar na sua conta.
                </p>
                <button
                    onClick={onBack}
                    className="mt-4 text-sm font-bold text-muted-foreground hover:text-foreground"
                >
                    Voltar para o login
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 animate-in slide-in-from-right">
            <div className="text-center mb-2">
                <h3 className="font-bold text-lg">Entrar sem senha</h3>
                <p className="text-xs text-muted-foreground">Receba um link mágico no seu email</p>
            </div>

            <div className="relative">
                <Mail className="absolute left-3 top-3 text-muted-foreground" size={18} />
                <input
                    type="email"
                    placeholder="Seu melhor email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 pl-10 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
                    required
                    disabled={isLoading}
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full brand-gradient-bg text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
                {isLoading ? (
                    <>
                        <Loader2 size={16} className="animate-spin" />
                        Enviando...
                    </>
                ) : (
                    'Enviar Magic Link'
                )}
            </button>

            <button
                type="button"
                onClick={onBack}
                className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground mt-2"
            >
                <ArrowLeft size={14} /> Voltar
            </button>
        </form>
    );
};

export default MagicLinkForm;
