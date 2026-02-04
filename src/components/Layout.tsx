```javascript
import React from 'react';
import { Outlet, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, PlusSquare, User, Menu, X, LogOut, Settings, 
  CreditCard, LayoutDashboard, Gem, ChevronRight, Bell, Trophy 
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { useTheme } from '@/contexts/ThemeContext';
import DesktopSidebar from './DesktopSidebar';
import OnboardingTutorial from './OnboardingTutorial';
import TopProfessionals from './TopProfessionals';
import Footer from './Footer';
import AdminSeeder from './AdminSeeder';

const Layout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, isLoading, signOut } = useAuth();
  const { unreadCount } = useNotifications();
  const { theme, toggleTheme } = useTheme();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/create', icon: PlusSquare, label: 'Criar' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="flex min-h-screen bg-background w-full">
      {/* Desktop Sidebar - hidden on mobile */}
      <DesktopSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col max-w-full md:max-w-none">
        {/* Mobile Header - hidden on desktop */}
        <header className="md:hidden sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border px-4 py-3 flex justify-between items-center h-16 safe-top shadow-sm">
          <Link to="/" className="text-xl font-semibold tracking-tight text-foreground">
            B2bico
          </Link>
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-secondary rounded-full transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun size={20} className="text-yellow-500" />
              ) : (
                <Moon size={20} className="text-slate-700" />
              )}
            </button>

            {profile ? (
              <div className="flex flex-col items-end leading-none bg-secondary px-3 py-1.5 rounded-xl border border-border/50">
                <span className="text-2xs uppercase font-black text-muted-foreground/70">Créditos</span>
                <span className="text-xs font-black text-foreground">{profile.credits || 0}</span>
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-2 brand-gradient-bg text-white text-xs font-bold rounded-full shadow-lg hover:opacity-90 transition-all active:scale-95"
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
            {/* Theme Toggle - Desktop */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-secondary rounded-full transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun size={22} className="text-yellow-500" />
              ) : (
                <Moon size={22} className="text-slate-700" />
              )}
            </button>

            {profile ? (
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-xl border border-border">
                <span className="text-xs uppercase font-black text-muted-foreground">Créditos:</span>
                <span className="text-sm font-bold text-foreground">{profile.credits || 0}</span>
              </div>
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
        <main className="flex-1 pb-20 md:pb-6 w-full mx-auto px-0 md:px-6">
          <div className={`flex gap - 6 max - w - 7xl mx - auto ${ location.pathname === '/' ? 'md:grid md:grid-cols-[1fr_320px]' : '' } `}>
            {/* Primary content */}
            <div className="flex-1 min-w-0">
              <Outlet />
            </div>

            {/* Right Sidebar - only on home page, hidden on mobile */}
            {location.pathname === '/' && (
              <aside className="hidden md:block w-80 sticky top-24 self-start">
                <TopProfessionals />
              </aside>
            )}
          </div>
        </main>

        {/* Mobile Bottom Navigation - Instagram Style */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg safe-bottom">
          <div className="grid grid-cols-4 items-center h-14 px-2">
            {/* Home */}
            <NavLink
              to="/"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`flex flex - col items - center justify - center h - full transition - all ${
  isActive('/') ? 'text-foreground' : 'text-muted-foreground'
} `}
            >
              <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} fill={isActive('/') ? 'currentColor' : 'none'} />
            </NavLink>

            {/* Create */}
            <NavLink
              to="/create"
              className={`flex flex - col items - center justify - center h - full transition - all`}
            >
              <div className={`p - 2.5 rounded - xl transition - all ${
  isActive('/create')
    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105 shadow-lg'
    : 'bg-transparent text-muted-foreground'
} `}>
                <PlusSquare size={22} strokeWidth={2.5} />
              </div>
            </NavLink>

            {/* Challenges */}
            <NavLink
              to="/challenges"
              className={`flex flex - col items - center justify - center h - full transition - all ${
  isActive('/challenges') ? 'text-foreground' : 'text-muted-foreground'
} `}
            >
              <div className={`transition - all ${ isActive('/challenges') ? 'scale-110' : '' } `}>
                {isActive('/challenges') ? (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
                    <span className="text-lg">🏆</span>
                  </div>
                ) : (
                  <span className="text-2xl">🏆</span>
                )}
              </div>
            </NavLink>

            {/* Profile */}
            <NavLink
              to="/profile"
              className={`flex flex - col items - center justify - center h - full transition - all`}
            >
              <div className={`w - 8 h - 8 rounded - full flex items - center justify - center text - xl transition - all ${
  isActive('/profile')
    ? 'border-2 border-foreground scale-105'
    : 'border-2 border-transparent'
} `}>
                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  🧑‍💼
                </div>
              </div>
            </NavLink>
          </div>
        </nav>

        {/* Footer */}
        <Footer />
      </div>
      <OnboardingTutorial />
    </div>
  );
};

export default Layout;

