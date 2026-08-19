/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AuthModal } from './components/common/AuthModal';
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

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  if (isAuthenticated) {
    return <DashboardLayout />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white transition-colors">
      {/* Public Landing Navbar */}
      <Navbar
        onOpenAuth={handleOpenAuth}
        onNavigateToDashboard={() => {}}
      />

      {/* 1. Hero Section */}
      <Hero
        onStartFree={() => handleOpenAuth('register')}
        onWatchDemo={() => setDemoModalOpen(true)}
      />

      {/* 2. Social Proof & Credibility */}
      <SocialProof />

      {/* 3. Interactive Product Story Simulator */}
      <InteractiveProductShowcase
        onStartFree={() => handleOpenAuth('register')}
        onWatchDemo={() => setDemoModalOpen(true)}
      />

      {/* 4. Preparation Methodology (How It Works) */}
      <HowItWorks />

      {/* 5. Feature Practice Pillars */}
      <Features />

      {/* 6. Measurable Candidate Results & Comparison */}
      <Results />

      {/* 7. Verified Hiring Outcomes & Testimonials */}
      <Testimonials />

      {/* 8. Pricing Tiers */}
      <Pricing
        onSelectTier={() => handleOpenAuth('register')}
      />

      {/* 9. Frequently Asked Questions */}
      <FAQ />

      {/* 10. Final Editorial Closing CTA */}
      <FinalCTA
        onStartFree={() => handleOpenAuth('register')}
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
        onStartFree={() => handleOpenAuth('register')}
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

