import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, PlusSquare, User, LogOut, Trophy, CreditCard, Settings, Star, Gift } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const DesktopSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, user, signOut } = useAuth();
  const isActive = (path: string) => location.pathname === path;

  // Check for admin access
  const isAdmin = (profile as any)?.is_admin === true || user?.email === 'contatonordesteviagens@gmail.com';

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    if (path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (path === '/') {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Feed Principal' },
    { path: '/create', icon: PlusSquare, label: 'Criar Publicação' },
    { path: '/challenges', icon: Trophy, label: 'Desafios & XP' },
    { path: '/ranking', icon: Star, label: 'Ranking Mensal' },
    { path: '/affiliate', icon: Gift, label: 'Indique e Ganhe' },
    { path: '/profile', icon: User, label: 'Meu Perfil' },
    { path: '/credits', icon: CreditCard, label: 'Comprar Créditos' },
    // Only show admin link if user is admin
    ...(isAdmin ? [{ path: '/admin', icon: User, label: 'PAINEL ADMINISTRATIVO' }] : []),
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 h-screen sticky top-0 bg-card border-r border-border">
      {/* Brand */}
      <div className="p-6">
        <h1 className="text-2xl font-black bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
          B2bico ⭐⭐
        </h1>
        <p className="text-xs text-muted-foreground font-medium tracking-widest mt-1">MARKETPLACE DIGITAL</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={(e) => handleNavClick(item.path, e)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive(item.path)
              ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 font-bold'
              : 'text-muted-foreground hover:bg-secondary hover:text-foreground hover:pl-5'
              }`}
          >
            <item.icon size={20} strokeWidth={isActive(item.path) ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}

        <div className="my-4 border-t border-border/50 mx-4" />

        <Link
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <Settings size={20} />
          <span className="text-sm">Configurações</span>
        </Link>
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-border">
        {/* Credits card */}
        <div className="mb-4 p-4 bg-secondary rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xs font-black uppercase text-muted-foreground">
              Seus créditos
            </span>
          </div>
          <span className="text-2xl font-black text-foreground">{profile?.credits || 0}</span>
        </div>

        {/* User info */}
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors">
          <div className="w-10 h-10 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center text-2xl">
            🧑‍💼
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <p className="text-sm font-bold truncate flex items-center gap-1">
              {profile?.name || 'Usuário'}
            </p>
            <div className="flex items-center gap-2">
              <p className="text-2xs text-muted-foreground truncate">
                @{profile?.username || 'user'}
              </p>
              {(profile as any)?.level && (
                <span className="text-[10px] bg-yellow-500/10 text-yellow-600 px-1.5 py-0.5 rounded font-black uppercase tracking-wider flex items-center gap-0.5">
                  ⭐ Nv.{(profile as any)?.level || 1}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
