import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import SignupModal from './components/SignupModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';

// Lazy-loaded Route Pages (Code Splitting)
const StartupPage = lazy(() => import('./pages/StartupPage'));
const InvestorPage = lazy(() => import('./pages/InvestorPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const CFOModelPage = lazy(() => import('./pages/CFOModelPage'));
const CustomEventsPage = lazy(() => import('./pages/CustomEventsPage'));
const KnowledgeHubPage = lazy(() => import('./pages/KnowledgeHubPage'));
const StartupIntakePage = lazy(() => import('./pages/StartupIntakePage'));
const MembershipPlansPage = lazy(() => import('./pages/MembershipPlansPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const ProgramApplyPage = lazy(() => import('./pages/ProgramApplyPage'));
const RunwayPage = lazy(() => import('./pages/RunwayPage'));
const WorkshopsPage = lazy(() => import('./pages/WorkshopsPage'));

// Auth Pages
const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const ResetPasswordPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.ResetPasswordPage })));
const UpdatePasswordPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.UpdatePasswordPage })));

// Dashboard Pages
const DashboardOverview = lazy(() => import('./pages/DashboardPages').then((m) => ({ default: m.DashboardOverview })));
const DashboardResources = lazy(() => import('./pages/DashboardPages').then((m) => ({ default: m.DashboardResources })));
const DashboardGetFeatured = lazy(() => import('./pages/DashboardPages').then((m) => ({ default: m.DashboardGetFeatured })));
const DashboardAdvisory = lazy(() => import('./pages/DashboardPages').then((m) => ({ default: m.DashboardAdvisory })));
const DashboardEvents = lazy(() => import('./pages/DashboardPages').then((m) => ({ default: m.DashboardEvents })));

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#A3A3B0',
        fontSize: 14,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '2.5px solid rgba(139, 92, 246, 0.25)',
          borderTopColor: '#8B5CF6',
          animation: 'spin 0.75s linear infinite',
        }}
      />
    </div>
  );
}

export function App() {
  const location = useLocation();

  // Auto-open Sign Up Modal when the site loads
  const [isSignupOpen, setIsSignupOpen] = useState(true);

  useEffect(() => {
    // If user explicitly navigates to /signup, let the full page handle it or open modal
    const handleOpenModal = () => setIsSignupOpen(true);
    window.addEventListener('openSignupModal', handleOpenModal);
    return () => window.removeEventListener('openSignupModal', handleOpenModal);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-canvas)' }}>
      <ScrollToTop />
      <Navbar onOpenSignup={() => setIsSignupOpen(true)} />

      {/* Auto-Open Sign Up Intake Modal (suppressed on /admin) */}
      <SignupModal isOpen={isSignupOpen && !location.pathname.startsWith('/admin')} onClose={() => setIsSignupOpen(false)} />

      <div style={{ flex: 1 }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
          {/* Main Nav Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/what-we-do" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/solutions" element={<ProductsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/training" element={<WorkshopsPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/blog" element={<KnowledgeHubPage defaultTab="blog" />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/podcast" element={<KnowledgeHubPage defaultTab="podcast" />} />
          <Route path="/faqs" element={<Navigate to="/#faqs" replace />} />
          <Route path="/contact" element={<FaqsPage />} />

          {/* Sub-pages */}
          <Route path="/startup" element={<StartupPage />} />
          <Route path="/investor" element={<InvestorPage />} />
          <Route path="/i-am-a-startup" element={<StartupPage />} />
          <Route path="/i-am-an-investor" element={<InvestorPage />} />
          <Route path="/the-5-minute-cfo-model" element={<CFOModelPage />} />
          <Route path="/cfo-model" element={<CFOModelPage />} />
          <Route path="/5-minute-cfo-model" element={<CFOModelPage />} />
          <Route path="/custom-events" element={<CustomEventsPage />} />
          <Route path="/the-founder-knowledge-hub" element={<KnowledgeHubPage />} />
          <Route path="/insights" element={<KnowledgeHubPage />} />
          <Route path="/startup-intake" element={<StartupIntakePage />} />
          <Route path="/runway" element={<RunwayPage />} />
          <Route path="/revenue-first-ai-accelerator" element={<RunwayPage />} />
          <Route path="/apply" element={<ProgramApplyPage />} />
          <Route path="/apply-program" element={<ProgramApplyPage />} />
          <Route path="/program-application" element={<ProgramApplyPage />} />
          <Route path="/membership-plans" element={<MembershipPlansPage />} />

          {/* Auth & Signup Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/update-password" element={<UpdatePasswordPage />} />

          {/* Admin Management Portal */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/portal" element={<AdminPage />} />

          {/* Member Portal */}
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/dashboard/resources" element={<DashboardResources />} />
          <Route path="/dashboard/get-featured" element={<DashboardGetFeatured />} />
          <Route path="/dashboard/advisory" element={<DashboardAdvisory />} />
          <Route path="/dashboard/events" element={<DashboardEvents />} />
          <Route path="/dashboard-resources" element={<DashboardResources />} />
          <Route path="/dashboard-get-featured" element={<DashboardGetFeatured />} />
          <Route path="/dashboard-advisory" element={<DashboardAdvisory />} />
          <Route path="/dashboard-events" element={<DashboardEvents />} />
        </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
