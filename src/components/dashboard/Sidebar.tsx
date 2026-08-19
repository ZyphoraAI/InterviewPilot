import React from 'react';
import {
  LayoutDashboard,
  Play,
  History,
  FileText,
  Settings,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Crown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export type DashboardTab = 'dashboard' | 'practice' | 'history' | 'resume' | 'pricing' | 'profile' | 'settings';

interface SidebarProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onNavigateHome?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapsed,
  onNavigateHome
}) => {
  const { logout, user, isPro, usage, planLimits, openUpgradeModal } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'practice', label: 'Practice Session', icon: Play },
    { id: 'history', label: 'History & Feedback', icon: History },
    { id: 'resume', label: 'Resume Analyzer', icon: FileText },
    { id: 'pricing', label: 'Plans & Pricing', icon: Sparkles },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <aside
      className={`relative hidden lg:flex flex-col bg-white dark:bg-[#161b22] border-r border-[#e5e7eb] dark:border-[#30363d] transition-all duration-200 ${
        collapsed ? 'w-16' : 'w-60'
      } min-h-screen text-[#191c1d] dark:text-[#f0f6fc] select-none z-30`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#e5e7eb] dark:border-[#30363d]">
        {!collapsed ? (
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left hover:opacity-80 transition-opacity cursor-pointer"
            title="Go to Landing Page"
          >
            <div className="w-7 h-7 rounded-lg bg-[#3525cd] flex items-center justify-center font-bold text-white text-xs shadow-xs">
              IP
            </div>
            <span className="font-bold text-[#191c1d] dark:text-white text-[15px] tracking-tight">
              InterviewPilot
            </span>
          </button>
        ) : (
          <button
            onClick={onNavigateHome}
            className="w-7 h-7 mx-auto rounded-lg bg-[#3525cd] flex items-center justify-center font-bold text-white text-xs shadow-xs hover:opacity-80 transition-opacity cursor-pointer"
            title="Go to Landing Page"
          >
            IP
          </button>
        )}

        <button
          onClick={onToggleCollapsed}
          className="p-1 rounded-lg text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-4 px-2.5 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id as DashboardTab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] font-semibold'
                  : 'text-[#464555] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white hover:bg-[#f3f4f5] dark:hover:bg-[#21262d]'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#3525cd] dark:text-[#c3c0ff]' : 'text-[#596374] dark:text-[#8b949e]'}`} />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Pro Pilot Upgrade Card in Sidebar */}
      {!collapsed && (
        <div className="p-3.5 mx-2.5 mb-2.5 rounded-xl border border-[#c7c4d8] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] space-y-2.5">
          {isPro ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#3525cd] dark:text-[#c3c0ff]">
                <Crown className="w-4 h-4" />
                <span>Pro Pilot</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                Active
              </span>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#191c1d] dark:text-white">Free Tier</span>
                <span className="text-[11px] text-[#596374] dark:text-[#8b949e] font-semibold">
                  {usage.aiInterviewsUsed}/{planLimits.maxAiInterviewsPerMonth} sessions
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#edeeef] dark:bg-[#30363d] overflow-hidden">
                <div
                  className="h-full bg-[#3525cd] dark:bg-[#c3c0ff] rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (usage.aiInterviewsUsed / planLimits.maxAiInterviewsPerMonth) * 100)}%` }}
                />
              </div>
              <button
                onClick={() => openUpgradeModal({ featureName: 'Pro Pilot', reason: 'Upgrade for 100+ monthly AI sessions and company rubrics.' })}
                className="w-full py-2 px-2.5 rounded-lg bg-[#3525cd] hover:bg-[#2a1da6] text-white text-[12px] font-semibold transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Upgrade to Pro</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* User Footer Card */}
      <div className="p-3 border-t border-[#e5e7eb] dark:border-[#30363d]">
        {!collapsed ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#e2dfff] dark:bg-[#3525cd]/30 border border-[#c7c4d8] dark:border-[#30363d] flex items-center justify-center font-bold text-[#3525cd] dark:text-[#c3c0ff] text-xs shrink-0">
                {user?.name.charAt(0) || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#191c1d] dark:text-white truncate">{user?.name}</p>
                <p className="text-[11px] text-[#596374] dark:text-[#8b949e] truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="text-[#596374] dark:text-[#8b949e] hover:text-[#ba1a1a] dark:hover:text-[#f85149] p-1.5 rounded-lg hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="w-full py-1.5 flex items-center justify-center text-[#596374] dark:text-[#8b949e] hover:text-[#ba1a1a] dark:hover:text-[#f85149] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] rounded-lg transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
