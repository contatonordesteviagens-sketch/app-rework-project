import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, PlusSquare, User, LogOut } from 'lucide-react';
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
    { path: '/', icon: Home, label: 'Início' },
    { path: '/create', icon: PlusSquare, label: 'Criar' },
    { path: '/profile', icon: User, label: 'Perfil' },
    // Only show admin link if user is admin
    ...(isAdmin ? [{ path: '/admin', icon: User, label: 'PAINEL ADMINISTRATIVO' }] : []),
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 h-screen sticky top-0 bg-card border-r border-border">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <Link to="/" className="text-4xl font-black tracking-tighter italic brand-gradient-text drop-shadow-sm block mb-1">
          b2bico 🚀
        </Link>
        <p className="text-xs text-muted-foreground font-bold tracking-wide uppercase">
          Marketplace Digital
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map(({ path, icon: Icon, label }) => (
            <li key={path}>
              <Link
                to={path}
                onClick={(e) => handleNavClick(path, e)}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${isActive(path)
                  ? 'bg-secondary text-foreground font-bold'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                  }`}
              >
                <Icon
                  size={24}
                  strokeWidth={isActive(path) ? 2.5 : 2}
                  className={isActive(path) ? 'text-accent' : ''}
                />
                <span className="text-sm">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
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
            {profile?.profile_emoji || '🧑‍💼'}
          </div>
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-bold truncate flex items-center gap-1">
              {profile?.name || 'Usuário'}
            </p>
            <div className="flex items-center gap-2">
              <p className="text-2xs text-muted-foreground truncate">
                @{profile?.username || 'user'}
              </p>
              {/* Level Badge */}
              {(profile as any)?.level && (
                <span className="text-[10px] bg-yellow-500/10 text-yellow-600 px-1.5 py-0.5 rounded font-black uppercase tracking-wider flex items-center gap-0.5">
                  ⭐ Nv.{(profile as any)?.level || 1}
                </span>
              )}
              {profile?.type === 'PROFESSIONAL' ? (
                <span className="text-[10px] bg-accent/10 text-accent px-1.5 py-0.5 rounded font-black uppercase tracking-wider">
                  PRO ⭐
                </span>
              ) : (
                <span className="text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded font-black uppercase tracking-wider">
                  FREE
                </span>
              )}
            </div>
          </div>
          <button
            onClick={signOut}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
            title="Sair"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
