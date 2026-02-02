import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto flex flex-col items-center justify-center p-8 border-x border-border">
      {/* Logo */}
      <h1 className="text-4xl font-black tracking-tighter italic brand-gradient-text mb-10">
        b2bico
      </h1>
      
      {isLogin ? (
        <LoginForm onSwitchToSignup={() => setIsLogin(false)} />
      ) : (
        <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
      )}

      {/* Footer */}
      <div className="absolute bottom-10 text-2xs text-muted-foreground uppercase font-bold tracking-widest text-center">
        Marketplace de Serviços Digitais<br/>© 2024 b2bico
      </div>
    </div>
  );
};

export default AuthPage;
