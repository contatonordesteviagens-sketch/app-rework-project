import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface LoginFormProps {
  onSwitchToSignup: (mode?: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToSignup }) => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message === 'Invalid login credentials'
        ? 'Email ou senha incorretos'
        : error.message);
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
      {error && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
          {error}
        </div>
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-3 bg-secondary border border-border rounded-lg text-sm focus:border-accent outline-none transition-colors"
        required
        disabled={isLoading}
      />
      <div className="flex justify-end w-full">
        <button
          type="button"
          onClick={() => onSwitchToSignup('FORGOT_PASSWORD')}
          className="text-xs text-muted-foreground hover:text-accent font-medium mb-4"
        >
          Esqueci minha senha
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSwitchToSignup('MAGIC_LINK')}
        className="w-full bg-secondary text-foreground font-bold py-3 rounded-xl text-sm hover:bg-secondary/80 transition-opacity mb-2 flex items-center justify-center gap-2"
        disabled={isLoading}
      >
        ✨ Entrar sem senha
      </button>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full brand-gradient-bg text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Entrando...
          </>
        ) : (
          'Entrar'
        )}
      </button>

      <div className="flex items-center gap-4 my-4">
        <hr className="flex-1 border-border" />
        <span className="text-2xs text-muted-foreground font-bold uppercase">ou</span>
        <hr className="flex-1 border-border" />
      </div>

      <button
        type="button"
        onClick={onSwitchToSignup}
        className="w-full flex items-center justify-center gap-2 text-sm font-bold text-accent hover:underline"
      >
        Criar uma conta nova
      </button>
    </form>
  );
};

export default LoginForm;
