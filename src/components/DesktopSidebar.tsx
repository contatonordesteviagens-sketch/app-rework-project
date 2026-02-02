import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusSquare, User, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const DesktopSidebar: React.FC = () => {
  const location = useLocation();
  const { profile, signOut } = useAuth();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/create', icon: PlusSquare, label: 'Criar' },
    { path: '/messages', icon: MessageSquare, label: 'Mensagens' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 h-screen sticky top-0 bg-card border-r border-border">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link to="/" className="text-2xl font-black tracking-tighter italic brand-gradient-text">
          b2bico
        </Link>
        <p className="text-2xs text-muted-foreground font-medium mt-1">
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
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  isActive(path)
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
          <div className="w-10 h-10 rounded-full p-[2px] instagram-gradient">
            <img 
              src={profile?.avatar || `https://ui-avatars.com/api/?name=${profile?.name || 'U'}&background=8B5CF6&color=fff`}
              className="w-full h-full rounded-full border-2 border-card object-cover" 
              alt={profile?.name || 'User'} 
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate">{profile?.name || 'Usuário'}</p>
            <p className="text-2xs text-muted-foreground truncate">
              @{profile?.username || 'user'}
            </p>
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
