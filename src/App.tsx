import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from './contexts/ThemeContext'; // Added ThemeProvider import
import Layout from "@/components/Layout";
import HomeFeed from "@/components/HomeFeed";
import ProfileView from "@/components/ProfileView";
import PublicProfile from "@/components/PublicProfile";
import CreatePost from "@/components/CreatePost";
import AuthPage from "@/components/auth/AuthPage";
import UpdatePassword from "@/pages/UpdatePassword";
import BuyCredits from "./pages/BuyCredits";
import ChallengesPage from "./pages/Challenges";
import Payment from "./pages/Payment";
import TopProfessionalsPage from "./pages/TopProfessionalsPage";
import Settings from "./pages/Settings";
import AdminSeeder from "@/components/AdminSeeder";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminGuard from "@/components/AdminGuard";
import Terms from "@/pages/Terms";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import AffiliatePage from "@/pages/AffiliatePage";

const queryClient = new QueryClient();

function AppRoutes() {
  const { user, profile, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full spin" />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Public routes - accessible without login */}
        <Route index element={<HomeFeed />} />
        <Route path="u/:username" element={<PublicProfile />} />

        {/* Auth routes - redirect to login if not authenticated */}
        <Route path="auth" element={user ? <Navigate to="/" replace /> : <AuthPage />} />
        <Route path="auth/update-password" element={<UpdatePassword />} />

        {/* Protected routes - require login */}
        <Route
          path="profile"
          element={user ? <ProfileView /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="create"
          element={user ? <CreatePost /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="credits"
          element={user ? <BuyCredits /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="challenges"
          element={user ? <ChallengesPage /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="affiliate"
          element={user ? <AffiliatePage /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="settings"
          element={user ? <Settings /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="ranking"
          element={user ? <TopProfessionalsPage /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="seeder"
          element={user ? <AdminSeeder /> : <Navigate to="/auth" replace />}
        />

        <Route
          path="admin"
          element={user ? <AdminGuard><AdminDashboard /></AdminGuard> : <Navigate to="/auth" replace />}
        />

        {/* Legal pages - public access */}
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
        <Route path="/buy-credits" element={<BuyCredits />} />
        <Route path="/challenges" element={<ChallengesPage />} />
        <Route path="/payment" element={<Payment />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <AuthProvider>
              <BrowserRouter>
                <AppRoutes />
                <Toaster />
                <Sonner />
              </BrowserRouter>
            </AuthProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export default App;
