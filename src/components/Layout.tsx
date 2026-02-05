import React from 'react';
import { Outlet, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Home, PlusSquare, User, Menu, X, LogOut, Settings as SettingsIcon,
  CreditCard, LayoutDashboard, Gem, ChevronRight, Bell, Trophy, Sun, Moon, Star, Gift
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { useTheme } from '@/contexts/ThemeContext';
import DesktopSidebar from './DesktopSidebar';
import OnboardingTutorial from './OnboardingTutorial';
import Footer from './Footer';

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
        {/* Mobile Header - hidden on desktop */}
        <header className="md:hidden sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border px-4 py-3 flex justify-between items-center h-16 safe-top shadow-sm">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="p-2 -ml-2 hover:bg-secondary rounded-full">
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[80%] sm:w-[350px] p-0">
                <div className="flex flex-col h-full bg-card">
                  <div className="p-6 border-b border-border/50">
                    <h2 className="text-xl font-black bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent flex items-center gap-2">B2bico ⭐⭐</h2>
                    <p className="text-xs text-muted-foreground font-medium tracking-widest mt-1">MENU PRINCIPAL</p>
                  </div>
                  <nav className="flex-1 p-4 overflow-y-auto">
                    <ul className="space-y-2">
                      <li>
                        <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition-colors">
                          <Home size={20} /> <span className="font-semibold">Início</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/challenges" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition-colors">
                          <Trophy size={20} /> <span className="font-semibold">Desafios</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/ranking" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition-colors">
                          <Star size={20} /> <span className="font-semibold">Ranking Mensal</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/affiliate" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition-colors">
                          <Gift size={20} /> <span className="font-semibold">Indique e Ganhe</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition-colors">
                          <SettingsIcon size={20} /> <span className="font-semibold">Configurações</span>
                        </Link>
                      </li>
                    </ul>
                  </nav>
                  <div className="p-4 border-t border-border">
                    <div className="bg-secondary/50 p-4 rounded-xl mb-4">
                      <p className="text-xs uppercase font-bold text-muted-foreground mb-1">Seus Créditos</p>
                      <p className="text-2xl font-black">{profile?.credits || 0}</p>
                    </div>
                    {profile ? (
                      <button onClick={signOut} className="w-full flex items-center justify-center gap-2 p-3 text-red-500 hover:bg-red-500/10 rounded-xl font-bold transition-colors">
                        <LogOut size={20} /> Sair
                      </button>
                    ) : (
                      <Link to="/auth" className="block w-full text-center p-3 brand-gradient-bg text-white rounded-xl font-bold">
                        Entrar
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Link to="/" className="text-xl font-semibold tracking-tight text-foreground">
              B2bico
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle & Credits */}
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
            {profile && (
              <div className="flex flex-col items-end leading-none bg-secondary px-3 py-1.5 rounded-xl border border-border/50">
                <span className="text-2xs uppercase font-black text-muted-foreground/70">Créditos</span>
                <span className="text-xs font-black text-foreground">{profile.credits || 0}</span>
              </div>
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
          <div className={`flex gap-6 max-w-7xl mx-auto ${location.pathname === '/' ? 'md:grid md:grid-cols-[1fr_320px]' : ''}`}>
            {/* Primary content */}
            <div className="flex-1 min-w-0">
              <Outlet />
            </div>

            {/* Right Sidebar - only on home page, hidden on mobile */}
            {/* Right Sidebar - only on home page, hidden on mobile */}
            {location.pathname === '/' && (
              <div className="hidden md:block w-80 sticky top-24 self-start space-y-4">
                <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
                  <h3 className="font-bold text-sm mb-2">Anúncios & Vagas</h3>
                  <p className="text-xs text-muted-foreground">Encontre as melhores oportunidades aqui.</p>
                </div>
              </div>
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
              className={`flex flex-col items-center justify-center h-full transition-all ${isActive('/') ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} fill={isActive('/') ? 'currentColor' : 'none'} />
            </NavLink>

            {/* Create */}
            <NavLink
              to="/create"
              className="flex flex-col items-center justify-center h-full transition-all"
            >
              <div className={`p-2.5 rounded-xl transition-all ${isActive('/create') ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105 shadow-lg' : 'bg-transparent text-muted-foreground'}`}>
                <PlusSquare size={22} strokeWidth={2.5} />
              </div>
            </NavLink>

            {/* Challenges */}
            <NavLink
              to="/challenges"
              className={`flex flex-col items-center justify-center h-full transition-all ${isActive('/challenges') ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              <div className={`transition-all ${isActive('/challenges') ? 'scale-110' : ''}`}>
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
              className="flex flex-col items-center justify-center h-full transition-all"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xl transition-all ${isActive('/profile') ? 'border-2 border-foreground scale-105' : 'border-2 border-transparent'}`}>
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
