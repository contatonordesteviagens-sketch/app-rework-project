import React from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { Home, PlusSquare, MessageSquare, User, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import DesktopSidebar from './DesktopSidebar';

const Layout: React.FC = () => {
  const location = useLocation();
  const { profile, signOut } = useAuth();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/create', icon: PlusSquare, label: 'Criar' },
    { path: '/messages', icon: MessageSquare, label: 'Chat' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="flex min-h-screen bg-background w-full">
      {/* Desktop Sidebar - hidden on mobile */}
      <DesktopSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col max-w-full md:max-w-none">
        {/* Mobile Header - hidden on desktop */}
        <header className="md:hidden sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border px-4 py-3 flex justify-between items-center h-14 safe-top">
          <Link to="/" className="text-xl font-black tracking-tighter italic brand-gradient-text">
            b2bico 🚀
          </Link>
          <div className="flex items-center gap-3">
            {profile ? (
              <>
                <div className="flex flex-col items-end leading-none bg-secondary px-2 py-1 rounded-lg border border-border">
                  <span className="text-2xs uppercase font-black text-muted-foreground">Créditos</span>
                  <span className="text-xs font-bold text-foreground">{profile.credits || 0}</span>
                </div>
                <button
                  onClick={signOut}
                  className="text-2xs font-bold text-muted-foreground uppercase hover:text-foreground transition-colors"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="text-2xs font-bold brand-gradient-text uppercase hover:opacity-80 transition-opacity"
              >
                Entrar
              </Link>
            )}
          </div>
        </header>

        {/* Desktop Header - hidden on mobile */}
        <header className="hidden md:flex sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border px-6 py-4 justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-foreground">
              {location.pathname === '/' && 'Feed'}
              {location.pathname === '/profile' && 'Meu Perfil'}
              {location.pathname === '/create' && 'Nova Publicação'}
              {location.pathname === '/messages' && 'Mensagens'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {profile ? (
              <>
                <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-xl border border-border">
                  <span className="text-xs uppercase font-black text-muted-foreground">Créditos:</span>
                  <span className="text-sm font-bold text-foreground">{profile.credits || 0}</span>
                </div>
                <button
                  onClick={signOut}
                  className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors"
                >
                  <LogOut size={18} />
                  <span className="text-sm font-medium">Sair</span>
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-2 brand-gradient-bg text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
              >
                Entrar / Cadastrar
              </Link>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 pb-20 md:pb-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation - hidden on desktop */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border safe-bottom">
          <div className="grid grid-cols-4 items-center h-16">
            {navItems.map(({ path, icon: Icon, label }) => (
              <NavLink
                key={path}
                to={path}
                className={`flex flex-col items-center justify-center h-full transition-all ${isActive(path) ? 'text-foreground' : 'text-muted-foreground/50'
                  }`}
              >
                {path === '/profile' ? (
                  <div className={`w-7 h-7 rounded-full border-2 p-[1px] ${isActive(path) ? 'border-foreground' : 'border-transparent'
                    }`}>
                    <img
                      src={profile?.avatar || `https://ui-avatars.com/api/?name=${profile?.name || 'U'}&background=8B5CF6&color=fff`}
                      className="w-full h-full rounded-full object-cover"
                      alt="Profile"
                    />
                  </div>
                ) : path === '/create' ? (
                  <div className={`p-2 rounded-xl transition-all ${isActive(path)
                    ? 'brand-gradient-bg text-white shadow-lg scale-110'
                    : 'bg-secondary text-muted-foreground'
                    }`}>
                    <Icon size={20} strokeWidth={2.5} />
                  </div>
                ) : (
                  <Icon size={22} strokeWidth={isActive(path) ? 2.5 : 2} />
                )}
                {path !== '/create' && path !== '/profile' && (
                  <span className="text-2xs font-medium mt-0.5">{label}</span>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Layout;
