import React, { useState } from 'react';
import {
  Settings,
  Sun,
  Moon,
  Globe,
  Bell,
  Lock,
  Database,
  Trash2,
  Save,
  Copy,
  Check,
  AlertTriangle,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Modal } from '../common/Modal';
import { useToast } from '../../context/ToastContext';
import { BillingSettingsTab } from './settings/BillingSettingsTab';

export const SettingsModule: React.FC = () => {
  const { settings, updateSettings, deleteAccount } = useAuth();
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'billing' | 'general' | 'notifications' | 'privacy' | 'database' | 'danger'>('billing');
  const [copiedSql, setCopiedSql] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [confirmDeleteText, setConfirmDeleteText] = useState('');

  // General state
  const [selectedLanguage, setSelectedLanguage] = useState(settings.language || 'English (US)');

  // Notification state
  const [emailDigest, setEmailDigest] = useState(settings.notifications.emailDigest);
  const [sessionReminders, setSessionReminders] = useState(settings.notifications.sessionReminders);
  const [aiFeedbackAlerts, setAiFeedbackAlerts] = useState(settings.notifications.aiFeedbackAlerts);

  // Privacy state
  const [shareAnonymous, setShareAnonymous] = useState(settings.privacy.shareAnonymousData);

  const handleSaveGeneral = () => {
    updateSettings({
      theme: theme,
      language: selectedLanguage
    });
  };

  const handleSaveNotifications = () => {
    updateSettings({
      notifications: {
        emailDigest,
        sessionReminders,
        aiFeedbackAlerts,
        productUpdates: false
      }
    });
  };

  const handleSavePrivacy = () => {
    updateSettings({
      privacy: {
        shareAnonymousData: shareAnonymous,
        publicProfile: false
      }
    });
  };

  const copySqlSchema = () => {
    const sql = `-- Supabase Production Database Schema
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL,
    full_name TEXT DEFAULT '',
    headline TEXT DEFAULT ''
);
CREATE TABLE interview_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id),
    title TEXT NOT NULL,
    overall_score NUMERIC(5,2)
);`;
    navigator.clipboard.writeText(sql);
    setCopiedSql(true);
    showToast('SQL Schema Copied', 'Copied production Supabase DDL to clipboard', 'info');
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Settings className="w-3.5 h-3.5" />
          <span>Platform Preferences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Account Settings & Database
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Manage application theme, notification channels, privacy preferences, and inspect the Supabase database architecture.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveTab('billing')}
          className={`flex-1 min-w-[130px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'billing' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-500'
          }`}
        >
          Billing & Subscription
        </button>
        <button
          onClick={() => setActiveTab('general')}
          className={`flex-1 min-w-[120px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'general' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
          }`}
        >
          General & Theme
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 min-w-[120px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'notifications' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
          }`}
        >
          Notifications
        </button>
        <button
          onClick={() => setActiveTab('privacy')}
          className={`flex-1 min-w-[120px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'privacy' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
          }`}
        >
          Privacy & Data
        </button>
        <button
          onClick={() => setActiveTab('database')}
          className={`flex-1 min-w-[120px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'database' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
          }`}
        >
          Supabase Schema
        </button>
        <button
          onClick={() => setActiveTab('danger')}
          className={`flex-1 min-w-[120px] py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === 'danger' ? 'bg-rose-500/10 text-rose-500 shadow-sm' : 'text-slate-500'
          }`}
        >
          Danger Zone
        </button>
      </div>

      {/* Tab 0: Billing & Subscription */}
      {activeTab === 'billing' && <BillingSettingsTab />}

      {/* Tab 1: General & Theme */}
      {activeTab === 'general' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white pb-1">
              Appearance & Theme
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Select how InterviewPilot looks to you. Choose Light mode for crisp daytime readability, Dark mode for low-light cinematic focus, or System to follow your device.
            </p>
          </div>

          <div className="space-y-6 pt-2">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Theme Preference
                </label>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                  Current: {theme === 'system' ? 'System (Auto)' : theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Light Mode Option */}
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                    theme === 'light'
                      ? 'border-blue-600 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 ring-2 ring-blue-600/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                      <Sun className="w-4 h-4" />
                    </div>
                    {theme === 'light' && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    Light Mode
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Crisp white surfaces, soft neutral background, high-contrast text.
                  </p>
                  <div className="mt-3 h-6 rounded-lg bg-white border border-slate-200 p-1 flex items-center gap-1.5 shadow-xs">
                    <div className="w-3 h-3 rounded bg-blue-600 shrink-0" />
                    <div className="h-1.5 w-10 rounded bg-slate-300" />
                    <div className="h-1.5 w-6 rounded bg-slate-200" />
                  </div>
                </button>

                {/* Dark Mode Option */}
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                    theme === 'dark'
                      ? 'border-blue-600 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 ring-2 ring-blue-600/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <Moon className="w-4 h-4" />
                    </div>
                    {theme === 'dark' && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    Dark Mode
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Deep charcoal canvas, soft white typography, low eye strain.
                  </p>
                  <div className="mt-3 h-6 rounded-lg bg-slate-900 border border-slate-800 p-1 flex items-center gap-1.5 shadow-xs">
                    <div className="w-3 h-3 rounded bg-blue-500 shrink-0" />
                    <div className="h-1.5 w-10 rounded bg-slate-700" />
                    <div className="h-1.5 w-6 rounded bg-slate-800" />
                  </div>
                </button>

                {/* System Option */}
                <button
                  type="button"
                  onClick={() => setTheme('system')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                    theme === 'system'
                      ? 'border-blue-600 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 ring-2 ring-blue-600/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                    {theme === 'system' && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    System Preference
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Automatically match your operating system theme settings.
                  </p>
                  <div className="mt-3 h-6 rounded-lg bg-gradient-to-r from-white via-slate-200 to-slate-900 border border-slate-300 dark:border-slate-700 p-1 flex items-center gap-1.5 shadow-xs">
                    <div className="w-3 h-3 rounded bg-blue-600 shrink-0" />
                    <div className="h-1.5 w-8 rounded bg-slate-400" />
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                Preferred Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="English (US)">English (US)</option>
                <option value="English (UK)">English (UK)</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="French">French (Français)</option>
                <option value="German">German (Deutsch)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Theme changes take effect instantly across all pages and components.
            </span>
            <button
              onClick={() => {
                handleSaveGeneral();
                showToast('Settings Saved', 'Appearance and preferences updated successfully', 'success');
              }}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/20 cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Notification Preferences
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">AI Feedback Analysis Alerts</h4>
                <p className="text-xs text-slate-500">Receive instant alerts when a session score breakdown is compiled.</p>
              </div>
              <input
                type="checkbox"
                checked={aiFeedbackAlerts}
                onChange={(e) => setAiFeedbackAlerts(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Practice Streak Reminders</h4>
                <p className="text-xs text-slate-500">Daily nudges to help you maintain your active streak.</p>
              </div>
              <input
                type="checkbox"
                checked={sessionReminders}
                onChange={(e) => setSessionReminders(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Weekly Performance Digest</h4>
                <p className="text-xs text-slate-500">Summary email of total hours, average score improvement, and key tips.</p>
              </div>
              <input
                type="checkbox"
                checked={emailDigest}
                onChange={(e) => setEmailDigest(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={handleSaveNotifications}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/20"
            >
              Save Notification Settings
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Privacy & Data */}
      {activeTab === 'privacy' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Privacy & Data Security
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Share Anonymous Session Benchmark Data</h4>
                <p className="text-xs text-slate-500">Allows aggregated score metrics to improve AI evaluation accuracy.</p>
              </div>
              <input
                type="checkbox"
                checked={shareAnonymous}
                onChange={(e) => setShareAnonymous(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={handleSavePrivacy}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/20"
            >
              Save Privacy Settings
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Supabase Schema */}
      {activeTab === 'database' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Supabase SQL Database Architecture
              </h3>
              <p className="text-xs text-slate-500">7 Connected PostgreSQL tables with Row Level Security (RLS) policies</p>
            </div>
            <button
              onClick={copySqlSchema}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-sm cursor-pointer"
            >
              {copiedSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSql ? 'Copied SQL!' : 'Copy SQL Schema'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs text-emerald-400 overflow-x-auto max-h-72 border border-slate-800">
            <pre>{`-- Supabase PostgreSQL Production DDL
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT DEFAULT '',
    headline TEXT DEFAULT ''
);

CREATE TABLE public.interview_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id),
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    overall_score NUMERIC(5,2)
);

CREATE TABLE public.resume_metadata (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id),
    ats_score NUMERIC(5,2)
);`}</pre>
          </div>
        </div>
      )}

      {/* Tab 5: Danger Zone */}
      {activeTab === 'danger' && (
        <div className="bg-rose-500/5 border border-rose-500/20 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="font-bold text-lg text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            <span>Danger Zone</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Deleting your account will permanently erase your practice history, ATS resume analysis, and achievements.
          </p>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/20 cursor-pointer"
          >
            Delete Account & Data
          </button>
        </div>
      )}

      {/* Account Deletion Confirmation Modal */}
      {showDeleteModal && (
        <Modal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Confirm Account Deletion"
          maxWidth="md"
        >
          <div className="space-y-4 text-center">
            <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">Are you absolutely sure?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              This action cannot be undone. Type <strong>DELETE</strong> below to confirm.
            </p>

            <input
              type="text"
              value={confirmDeleteText}
              onChange={(e) => setConfirmDeleteText(e.target.value)}
              placeholder="Type DELETE"
              className="w-full px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-center text-sm font-bold"
            />

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                disabled={confirmDeleteText !== 'DELETE'}
                onClick={() => {
                  deleteAccount();
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold disabled:opacity-50"
              >
                Permanently Erase
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
