import React, { useState } from 'react';
import { Sidebar, DashboardTab } from './Sidebar';
import { TopHeader } from './TopHeader';
import { DashboardHome } from './DashboardHome';
import { PracticeModule } from './PracticeModule';
import { HistoryModule } from './HistoryModule';
import { ResumeModule } from './ResumeModule';
import { ProfileModule } from './ProfileModule';
import { SettingsModule } from './SettingsModule';
import { PricingPage } from '../pricing/PricingPage';
import { PricingModal } from '../pricing/PricingModal';
import { X, Sparkles, LayoutDashboard, Play, History, FileText, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

import { InterviewType, InterviewCoachMode } from '../../types';

interface DashboardLayoutProps {
  initialTab?: DashboardTab;
  onNavigateHome?: () => void;
  onSelectTabCallback?: (tab: DashboardTab) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  initialTab = 'dashboard',
  onNavigateHome,
  onSelectTabCallback
}) => {
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState<DashboardTab>(initialTab);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [practiceConfigState, setPracticeConfigState] = useState<{
    initialType?: InterviewType;
    initialRole?: string;
    initialWeakness?: string;
    initialCoachMode?: InterviewCoachMode;
  }>({});

  // Sync tab with props if initialTab changes
  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const handleSelectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    if (onSelectTabCallback) {
      onSelectTabCallback(tab);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPracticeWithConfig = (config?: {
    initialType?: InterviewType;
    initialRole?: string;
    initialWeakness?: string;
    initialCoachMode?: InterviewCoachMode;
  }) => {
    if (config) {
      setPracticeConfigState(config);
    }
    handleSelectTab('practice');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex transition-colors">
      {/* Desktop Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)}
        onNavigateHome={onNavigateHome}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <TopHeader
          onSelectTab={handleSelectTab}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Tab Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardHome
              onSelectTab={handleSelectTab}
              onStartPracticeWithConfig={handleStartPracticeWithConfig}
            />
          )}
          {activeTab === 'practice' && (
            <PracticeModule
              initialType={practiceConfigState.initialType}
              initialRole={practiceConfigState.initialRole}
              initialWeakness={practiceConfigState.initialWeakness}
              initialCoachMode={practiceConfigState.initialCoachMode}
            />
          )}
          {activeTab === 'history' && (
            <HistoryModule
              onStartPractice={() => handleSelectTab('practice')}
            />
          )}
          {activeTab === 'resume' && (
            <ResumeModule
              onStartInterviewWithResume={() => {
                handleStartPracticeWithConfig({ initialType: 'Resume Interview' });
              }}
            />
          )}
          {activeTab === 'profile' && <ProfileModule />}
          {activeTab === 'pricing' && <PricingPage />}
          {activeTab === 'settings' && <SettingsModule />}
        </main>
      </div>

      {/* Global Pro Upgrade & Checkout Modal */}
      <PricingModal />

      {/* Mobile Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="relative w-72 max-w-xs bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 min-h-screen flex flex-col z-10 p-5 space-y-6 border-r border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onNavigateHome) onNavigateHome();
                }}
                className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[#3525cd] flex items-center justify-center font-bold text-white text-xs">
                  IP
                </div>
                <span className="font-bold text-slate-900 dark:text-white text-base">InterviewPilot</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'practice', label: 'Practice Session', icon: Play },
                { id: 'history', label: 'History & Feedback', icon: History },
                { id: 'resume', label: 'Resume Analyzer', icon: FileText },
                { id: 'pricing', label: 'Plans & Pricing', icon: Sparkles },
                { id: 'profile', label: 'Candidate Profile', icon: User },
                { id: 'settings', label: 'Settings', icon: Settings }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id as DashboardTab)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                      isActive
                        ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 border-l-2 border-blue-600 dark:border-blue-500 rounded-l-none'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 font-semibold text-sm transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
