import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ResetPasswordFormProps {
    onBack: () => void;
}

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({ onBack }) => {
    const { resetPassword } = useAuth();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        const { error } = await resetPassword(email);

        if (error) {
            setError(error.message);
        } else {
            setSuccess(true);
        }

        setIsLoading(false);
    };

    if (success) {
        return (
            <div className="w-full text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Verifique seu email</h3>
                <p className="text-sm text-muted-foreground">
                    Enviamos um link de redefinição de senha para <strong>{email}</strong>.
                </p>
                <button
                    onClick={onBack}
                    className="text-sm font-bold text-accent hover:underline"
                >
                    Voltar para login
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
            >
                <ArrowLeft size={16} />
                Voltar
            </button>

            <div className="text-center mb-4">
                <h3 className="text-lg font-bold">Recuperar Senha</h3>
                <p className="text-sm text-muted-foreground">
                    Digite seu email para receber o link de redefinição.
                </p>
            </div>

            {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                    {error}
                </div>
            )}

            <input
                type="email"
                placeholder="Email cadastrado"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
                required
                disabled={isLoading}
            />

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
                    'Enviar Link'
                )}
            </button>
        </form>
    );
};

export default ResetPasswordForm;
