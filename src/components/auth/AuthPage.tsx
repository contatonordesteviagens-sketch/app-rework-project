import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import ResetPasswordForm from './ResetPasswordForm';
import MagicLinkForm from './MagicLinkForm';

type AuthState = 'LOGIN' | 'SIGNUP' | 'FORGOT_PASSWORD' | 'MAGIC_LINK';

const AuthPage: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>('LOGIN');

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto flex flex-col items-center justify-center p-8 border-x border-border">
      {/* Logo */}
      <h1 className="text-4xl font-black tracking-tighter italic brand-gradient-text mb-10">
        b2bico 🚀 ⭐
      </h1>

      {authState === 'LOGIN' && (
        <LoginForm onSwitchToSignup={(mode) => {
          if (mode === 'FORGOT_PASSWORD') setAuthState('FORGOT_PASSWORD');
          else if (mode === 'MAGIC_LINK') setAuthState('MAGIC_LINK');
          else setAuthState('SIGNUP');
        }} />
      )}

      {authState === 'SIGNUP' && (
        <SignupForm onSwitchToLogin={() => setAuthState('LOGIN')} />
      )}

      {authState === 'FORGOT_PASSWORD' && (
        <ResetPasswordForm onBack={() => setAuthState('LOGIN')} />
      )}

      {authState === 'MAGIC_LINK' && (
        <MagicLinkForm onBack={() => setAuthState('LOGIN')} />
      )}

      {/* Footer */}
      <div className="absolute bottom-10 text-2xs text-muted-foreground uppercase font-bold tracking-widest text-center">
        Marketplace de Serviços Digitais<br />© 2024 b2bico
      </div>
    </div>
  );
};

export default AuthPage;
