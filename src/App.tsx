/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AuthModal } from './components/common/AuthModal';
import { OnboardingModal } from './components/common/OnboardingModal';
import { Hero } from './components/landing/Hero';
import { SocialProof } from './components/landing/SocialProof';
import { InteractiveProductShowcase } from './components/landing/InteractiveProductShowcase';
import { HowItWorks } from './components/landing/HowItWorks';
import { Features } from './components/landing/Features';
import { Results } from './components/landing/Results';
import { Testimonials } from './components/landing/Testimonials';
import { Pricing } from './components/landing/Pricing';
import { FAQ } from './components/landing/FAQ';
import { FinalCTA } from './components/landing/FinalCTA';
import { DemoModal } from './components/landing/DemoModal';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardTab } from './components/dashboard/Sidebar';
import { InterviewType } from './types';

// App Routes definition
type AppRoute = 'landing' | 'dashboard' | 'practice' | 'history' | 'resume' | 'pricing' | 'profile' | 'settings';

function getRouteFromPath(): { route: AppRoute; isAuthPrompt?: 'login' | 'signup' } {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase().replace('#', '');

  if (path === '/login' || hash === 'login') return { route: 'landing', isAuthPrompt: 'login' };
  if (path === '/signup' || path === '/register' || hash === 'signup' || hash === 'register') return { route: 'landing', isAuthPrompt: 'signup' };
  
  if (path === '/dashboard' || hash === 'dashboard') return { route: 'dashboard' };
  if (path === '/practice' || path === '/interview' || hash === 'practice' || hash === 'interview') return { route: 'practice' };
  if (path === '/history' || path === '/results' || hash === 'history' || hash === 'results') return { route: 'history' };
  if (path === '/resume' || hash === 'resume') return { route: 'resume' };
  if (path === '/pricing' || hash === 'pricing') return { route: 'pricing' };
  if (path === '/profile' || hash === 'profile') return { route: 'profile' };
  if (path === '/settings' || hash === 'settings') return { route: 'settings' };

  return { route: 'landing' };
}

const AppContent: React.FC = () => {
  const { isAuthenticated, user, isNewUser } = useAuth();
  
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => getRouteFromPath().route);
  const [authModalOpen, setAuthModalOpen] = useState(() => !!getRouteFromPath().isAuthPrompt);
  const [authMode, setAuthMode] = useState<'login' | 'register'>(() => 
    getRouteFromPath().isAuthPrompt === 'signup' ? 'register' : 'login'
  );
  const [authRedirectTarget, setAuthRedirectTarget] = useState<AppRoute | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  // Sync with browser URL & history
  useEffect(() => {
    const handlePopState = () => {
      const parsed = getRouteFromPath();
      if (parsed.route !== 'landing' && !isAuthenticated) {
        setAuthRedirectTarget(parsed.route);
        setAuthMode('login');
        setAuthModalOpen(true);
        setCurrentRoute('landing');
      } else {
        setCurrentRoute(parsed.route);
      }
      if (parsed.isAuthPrompt) {
        setAuthMode(parsed.isAuthPrompt === 'signup' ? 'register' : 'login');
        setAuthModalOpen(true);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAuthenticated]);

  // Handle Protected Routes on Initial Load
  useEffect(() => {
    const parsed = getRouteFromPath();
    if (parsed.route !== 'landing' && !isAuthenticated) {
      setAuthRedirectTarget(parsed.route);
      setAuthMode('login');
      setAuthModalOpen(true);
      setCurrentRoute('landing');
    }
  }, [isAuthenticated]);

  // Navigate helper with history management
  const navigate = (toRoute: AppRoute, updateUrl = true) => {
    // Auth guard for protected routes
    const isProtected = ['dashboard', 'practice', 'history', 'resume', 'profile', 'settings'].includes(toRoute);
    if (isProtected && !isAuthenticated) {
      setAuthRedirectTarget(toRoute);
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }

    setCurrentRoute(toRoute);

    if (updateUrl) {
      const url = toRoute === 'landing' ? '/' : `/${toRoute}`;
      window.history.pushState({ route: toRoute }, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register' = 'login', targetRoute?: AppRoute) => {
    setAuthMode(mode);
    setAuthRedirectTarget(targetRoute || 'dashboard');
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = () => {
    setAuthModalOpen(false);
    const target = authRedirectTarget || 'dashboard';
    setAuthRedirectTarget(null);
    navigate(target);
  };

  // If inside authenticated app views
  if (currentRoute !== 'landing' && isAuthenticated) {
    const dashboardTab: DashboardTab = 
      currentRoute === 'practice' ? 'practice' :
      currentRoute === 'history' ? 'history' :
      currentRoute === 'resume' ? 'resume' :
      currentRoute === 'pricing' ? 'pricing' :
      currentRoute === 'profile' ? 'profile' :
      currentRoute === 'settings' ? 'settings' : 'dashboard';

    return (
      <>
        <DashboardLayout
          initialTab={dashboardTab}
          onNavigateHome={() => navigate('landing')}
          onSelectTabCallback={(tab) => {
            const nextRoute: AppRoute = 
              tab === 'practice' ? 'practice' :
              tab === 'history' ? 'history' :
              tab === 'resume' ? 'resume' :
              tab === 'pricing' ? 'pricing' :
              tab === 'profile' ? 'profile' :
              tab === 'settings' ? 'settings' : 'dashboard';
            navigate(nextRoute);
          }}
        />

        {/* Optional Onboarding Modal for New Candidates */}
        <OnboardingModal
          isOpen={onboardingOpen}
          onClose={() => setOnboardingOpen(false)}
          onStartFirstInterview={(config) => {
            setOnboardingOpen(false);
            navigate('practice');
          }}
        />
      </>
    );
  }

  // Public Landing Page (Default '/')
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white transition-colors">
      {/* Public Landing Navbar */}
      <Navbar
        onOpenAuth={(mode) => handleOpenAuth(mode, 'dashboard')}
        onNavigateToDashboard={() => navigate('dashboard')}
      />

      {/* 1. Hero Section */}
      <Hero
        onStartFree={() => {
          if (isAuthenticated) {
            navigate('dashboard');
          } else {
            handleOpenAuth('register', 'dashboard');
          }
        }}
        onWatchDemo={() => setDemoModalOpen(true)}
      />

      {/* 2. Social Proof & Calibrated Criteria */}
      <SocialProof />

      {/* 3. Interactive Product Story Simulator */}
      <InteractiveProductShowcase
        onStartFree={() => {
          if (isAuthenticated) {
            navigate('practice');
          } else {
            handleOpenAuth('register', 'practice');
          }
        }}
        onWatchDemo={() => setDemoModalOpen(true)}
      />

      {/* 4. Preparation Methodology (How It Works) */}
      <HowItWorks />

      {/* 5. Feature Practice Pillars */}
      <Features />

      {/* 6. Measurable Candidate Results & Comparison */}
      <Results />

      {/* 7. The InterviewPilot Standard & Methodology */}
      <Testimonials />

      {/* 8. Pricing Tiers */}
      <Pricing
        onSelectTier={() => {
          if (isAuthenticated) {
            navigate('pricing');
          } else {
            handleOpenAuth('register', 'dashboard');
          }
        }}
      />

      {/* 9. Frequently Asked Questions */}
      <FAQ />

      {/* 10. Final Editorial Closing CTA */}
      <FinalCTA
        onStartFree={() => {
          if (isAuthenticated) {
            navigate('dashboard');
          } else {
            handleOpenAuth('register', 'dashboard');
          }
        }}
        onWatchDemo={() => setDemoModalOpen(true)}
      />

      {/* Footer */}
      <Footer />

      {/* Auth Modal Dialog */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />

      {/* Watch Demo Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        onStartFree={() => {
          setDemoModalOpen(false);
          handleOpenAuth('register', 'dashboard');
        }}
      />

      {/* Candidate Onboarding Modal */}
      <OnboardingModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        onStartFirstInterview={(config) => {
          setOnboardingOpen(false);
          navigate('practice');
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
