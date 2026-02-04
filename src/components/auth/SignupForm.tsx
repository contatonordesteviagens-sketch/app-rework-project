import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, ArrowLeft } from 'lucide-react';

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ onSwitchToLogin }) => {
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
    type: 'PROFESSIONAL' as 'PROFESSIONAL' | 'CLIENT'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      setFormData(prev => ({ ...prev, referralCode: ref.toUpperCase() }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    if (formData.username.length < 3) {
      setError('O nome de usuário deve ter no mínimo 3 caracteres');
      return;
    }

    setIsLoading(true);

    const { error } = await signUp(formData.email, formData.password, {
      name: formData.name,
      username: formData.username.toLowerCase().replace(/\s/g, '_'),
      type: formData.type,
      // @ts-ignore - Adding referral code to metadata
      referral_code: formData.referralCode || undefined
    });

    if (error) {
      if (error.message.includes('already registered')) {
        setError('Este email já está cadastrado');
      } else {
        setError(error.message);
      }
    } else {
      setSuccess(true);
    }

    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="w-full text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center">
          <span className="text-3xl">✉️</span>
        </div>
        <h3 className="text-lg font-bold text-foreground">Verifique seu email</h3>
        <p className="text-sm text-muted-foreground">
          Enviamos um link de confirmação para <strong>{formData.email}</strong>.
          Clique no link para ativar sua conta.
        </p>
        <button
          onClick={onSwitchToLogin}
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
        onClick={onSwitchToLogin}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
      >
        <ArrowLeft size={16} />
        Voltar
      </button>

      {error && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Seu nome completo"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />

      <input
        type="text"
        placeholder="Nome de usuário (ex: joao_digital)"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />

      <input
        type="password"
        placeholder="Senha (mínimo 6 caracteres)"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />

      <input
        type="password"
        placeholder="Confirmar senha"
        value={formData.confirmPassword}
        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />

      {/* User type selection */}
      <div className="flex items-center gap-4 py-2">
        <span className="text-xs font-bold text-muted-foreground uppercase">Eu sou:</span>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            checked={formData.type === 'PROFESSIONAL'}
            onChange={() => setFormData({ ...formData, type: 'PROFESSIONAL' })}
            className="w-4 h-4 accent-accent"
            disabled={isLoading}
          />
          <span className="text-xs font-medium">Profissional</span>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            checked={formData.type === 'CLIENT'}
            onChange={() => setFormData({ ...formData, type: 'CLIENT' })}
            className="w-4 h-4 accent-accent"
            disabled={isLoading}
          />
          <span className="text-xs font-medium">Contratante</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full brand-gradient-bg text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Criando conta...
          </>
        ) : (
          'Criar Conta'
        )}
      </button>
    </form>
  );
};

export default SignupForm;
