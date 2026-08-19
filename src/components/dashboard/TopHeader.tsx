import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Laptop,
  Menu,
  CheckCircle,
  User,
  Settings,
  LogOut,
  ToggleLeft,
  ToggleRight,
  Sparkles,
  Trash2,
  Check,
  CreditCard,
  Crown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { DashboardTab } from './Sidebar';
import { ThemeMode } from '../../types';

interface TopHeaderProps {
  onSelectTab: (tab: DashboardTab) => void;
  onOpenMobileMenu: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onSelectTab, onOpenMobileMenu }) => {
  const {
    user,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    logout,
    isNewUser,
    toggleNewUserState,
    subscription,
    usage,
    planLimits,
    isPro,
    openUpgradeModal
  } = useAuth();
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const themeMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setShowThemeMenu(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target as Node)) {
        setShowNotifMenu(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-16 border-b border-[#e5e7eb] dark:border-[#30363d] bg-white/95 dark:bg-[#161b22]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 transition-colors">
      {/* Left: Mobile Menu Trigger + Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="w-4 h-4 text-[#596374] dark:text-[#8b949e] absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sessions, topics, or skills (e.g. System Design, Google)..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-[#191c1d] dark:text-white text-xs focus:outline-none focus:border-[#3525cd] focus:ring-2 focus:ring-[#3525cd]/20 transition-all placeholder:text-[#596374] dark:placeholder:text-[#8b949e]"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Pro / Free Plan Badge & Upgrade CTA */}
        {isPro ? (
          <button
            onClick={() => onSelectTab('settings')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e2dfff] dark:bg-[#3525cd]/20 text-[#3525cd] dark:text-[#c3c0ff] text-xs font-semibold border border-[#c7c4d8] dark:border-[#3525cd]/40 hover:bg-[#e2dfff]/80 transition-colors cursor-pointer"
            title="Active Pro Pilot Plan - Click to manage subscription"
          >
            <Crown className="w-3.5 h-3.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            <span>Pro Pilot</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => openUpgradeModal({ featureName: 'Pro Pilot', reason: 'Upgrade to get 100+ monthly AI mock sessions.' })}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#edeeef] dark:hover:bg-[#30363d] text-[#464555] dark:text-[#8b949e] text-xs font-medium border border-[#e5e7eb] dark:border-[#30363d] transition-colors cursor-pointer"
              title="Click to view full plan details"
            >
              <span>Free • {usage.aiInterviewsUsed}/{planLimits.maxAiInterviewsPerMonth} sessions</span>
            </button>
            <button
              onClick={() => openUpgradeModal()}
              className="btn-stitch-primary px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Upgrade</span>
            </button>
          </div>
        )}

        {/* Toggle Empty State vs Active Data State */}
        <button
          onClick={toggleNewUserState}
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#21262d] text-xs font-medium text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#30363d] transition-colors cursor-pointer"
          title="Switch between active candidate data and empty user state"
        >
          {isNewUser ? (
            <>
              <ToggleLeft className="w-4 h-4 text-amber-500" />
              <span>State: New</span>
            </>
          ) : (
            <>
              <ToggleRight className="w-4 h-4 text-emerald-500" />
              <span>State: Demo</span>
            </>
          )}
        </button>

        {/* Theme Switcher Menu */}
        <div className="relative" ref={themeMenuRef}>
          <button
            onClick={() => {
              setShowThemeMenu(!showThemeMenu);
              setShowNotifMenu(false);
              setShowProfileMenu(false);
            }}
            className="p-2 rounded-lg text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer flex items-center gap-1"
            title={`Current theme: ${theme} (resolved: ${resolvedTheme})`}
            aria-label="Theme selector"
          >
            {resolvedTheme === 'dark' ? (
              <Moon className="w-4 h-4 text-[#c3c0ff]" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl shadow-lg p-1.5 z-50 animate-fade-in space-y-0.5">
              <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#596374] dark:text-[#8b949e]">
                Appearance
              </div>
              {[
                { id: 'light', label: 'Light', icon: Sun, desc: 'Daylight clarity' },
                { id: 'dark', label: 'Dark', icon: Moon, desc: 'Cinematic contrast' },
                { id: 'system', label: 'System', icon: Laptop, desc: 'Sync with OS' }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = theme === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setTheme(item.id as ThemeMode);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] font-semibold'
                        : 'text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#3525cd] dark:text-[#c3c0ff]' : 'text-[#596374]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#3525cd] dark:text-[#c3c0ff]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifMenuRef}>
          <button
            onClick={() => {
              setShowNotifMenu(!showNotifMenu);
              setShowProfileMenu(false);
              setShowThemeMenu(false);
            }}
            className="p-2 rounded-lg text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#3525cd] animate-ping" />
            )}
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#3525cd]" />
            )}
          </button>

          {showNotifMenu && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl shadow-lg p-4 z-50 animate-fade-in space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5e7eb] dark:border-[#30363d]">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-[#191c1d] dark:text-white">Notifications</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#e2dfff] text-[#3525cd] dark:bg-[#3525cd]/30 dark:text-[#c3c0ff]">
                    {unreadCount} new
                  </span>
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-xs text-[#596374] hover:text-[#ba1a1a] flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <p className="text-xs text-[#596374] text-center py-6">No notifications</p>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={`p-3 rounded-lg border transition-all cursor-pointer ${
                        notif.read
                          ? 'bg-[#f8f9fa] dark:bg-[#0d1117] border-[#e5e7eb] dark:border-[#30363d] opacity-70'
                          : 'bg-[#e2dfff]/30 dark:bg-[#3525cd]/15 border-[#c7c4d8] dark:border-[#3525cd]/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <h5 className="text-xs font-semibold text-[#191c1d] dark:text-white">{notif.title}</h5>
                        <span className="text-[10px] text-[#596374]">{notif.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-[#464555] dark:text-[#8b949e] mt-1">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu Dropdown */}
        <div className="relative" ref={profileMenuRef}>
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifMenu(false);
              setShowThemeMenu(false);
            }}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#3525cd] flex items-center justify-center font-bold text-white text-xs shadow-2xs">
              {user?.name.charAt(0) || 'U'}
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl shadow-lg p-2 z-50 animate-fade-in space-y-1">
              <div className="px-3 py-2 border-b border-[#e5e7eb] dark:border-[#30363d]">
                <p className="text-xs font-bold text-[#191c1d] dark:text-white truncate">{user?.name}</p>
                <p className="text-[11px] text-[#596374] dark:text-[#8b949e] truncate">{user?.email}</p>
              </div>

              <button
                onClick={() => {
                  onSelectTab('profile');
                  setShowProfileMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
              >
                <User className="w-4 h-4 text-[#596374]" />
                <span>Candidate Profile</span>
              </button>

              <button
                onClick={() => {
                  onSelectTab('settings');
                  setShowProfileMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
                <span>Billing & Subscription</span>
              </button>

              <button
                onClick={() => {
                  onSelectTab('settings');
                  setShowProfileMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#596374]" />
                <span>Account & Theme Settings</span>
              </button>

              <div className="border-t border-[#e5e7eb] dark:border-[#30363d] pt-1">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#ba1a1a] dark:text-[#f85149] hover:bg-[#ffdad6]/40 dark:hover:bg-[#ba1a1a]/20 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
