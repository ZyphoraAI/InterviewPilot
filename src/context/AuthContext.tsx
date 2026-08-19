import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  User,
  Profile,
  InterviewSession,
  ResumeMetadata,
  ResumeVersion,
  PracticeStatistics,
  Achievement,
  UserSettings,
  NotificationItem,
  UserSubscription,
  UserUsage,
  PlanFeatureLimit,
  FeatureLimitType,
  FeatureCheckResult,
  BillingInterval
} from '../types';
import {
  initialProfile,
  initialSessions,
  initialResume,
  initialResumeVersions,
  initialStatistics,
  initialAchievements,
  initialSettings,
  initialNotifications
} from '../data/mockData';
import { DEFAULT_PLAN_CONFIGS } from '../data/subscriptionPlans';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useToast } from './ToastContext';

interface AuthContextType {
  user: User | null;
  profile: Profile;
  sessions: InterviewSession[];
  resume: ResumeMetadata;
  resumeVersions: ResumeVersion[];
  activeResume: ResumeVersion | null;
  stats: PracticeStatistics;
  achievements: Achievement[];
  settings: UserSettings;
  notifications: NotificationItem[];
  isAuthenticated: boolean;
  isLoading: boolean;
  isNewUser: boolean;
  // Subscription & Monetization
  subscription: UserSubscription;
  usage: UserUsage;
  planLimits: PlanFeatureLimit;
  isPro: boolean;
  isUpgradeModalOpen: boolean;
  upgradeModalContext: {
    featureName?: string;
    description?: string;
    reason?: string;
    limit?: number;
    currentUsage?: number;
  } | null;
  openUpgradeModal: (context?: {
    featureName?: string;
    description?: string;
    reason?: string;
    limit?: number;
    currentUsage?: number;
  }) => void;
  closeUpgradeModal: () => void;
  checkFeatureAllowed: (featureType: FeatureLimitType) => FeatureCheckResult;
  recordUsage: (
    featureType: FeatureLimitType | 'aiInterviewsUsed' | 'voiceMinutesUsed' | 'resumeAnalysesUsed' | 'aiQuestionsGenerated' | 'customRubricsCreated',
    amount?: number
  ) => Promise<boolean>;
  upgradeToPro: (billingInterval?: BillingInterval, couponCode?: string, paymentDetails?: { last4: string; brand: string }) => Promise<boolean>;
  cancelSubscription: () => Promise<boolean>;
  resumeSubscription: () => Promise<boolean>;
  // Auth methods
  loginWithEmail: (email: string, pass: string) => Promise<boolean>;
  registerWithEmail: (email: string, pass: string, name: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  forgotPassword: (email: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updated: Partial<Profile>) => void;
  updateSettings: (updated: Partial<UserSettings>) => void;
  toggleNewUserState: () => void;
  addNewSession: (session: Omit<InterviewSession, 'id' | 'userId' | 'completedAt'>) => void;
  updateResume: (newResume: Partial<ResumeMetadata>) => void;
  setActiveResumeVersion: (id: string) => void;
  addResumeVersion: (version: ResumeVersion) => void;
  updateResumeVersion: (id: string, updated: Partial<ResumeVersion>) => void;
  deleteResumeVersion: (id: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER: User = {
  id: 'usr-123',
  email: 'alex.vance@example.com',
  name: 'Alex Vance',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  createdAt: '2026-01-15T08:00:00.000Z',
  provider: 'email'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('interviewpilot_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return DEMO_USER;
      }
    }
    return null;
  });

  const [isNewUser, setIsNewUser] = useState<boolean>(() => {
    return localStorage.getItem('interviewpilot_is_new_user') === 'true';
  });

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [sessions, setSessions] = useState<InterviewSession[]>(initialSessions);
  const [resume, setResume] = useState<ResumeMetadata>(initialResume);
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>(() => {
    const saved = localStorage.getItem('interviewpilot_resume_versions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialResumeVersions;
      }
    }
    return initialResumeVersions;
  });

  useEffect(() => {
    localStorage.setItem('interviewpilot_resume_versions', JSON.stringify(resumeVersions));
  }, [resumeVersions]);

  const activeResume = useMemo(() => {
    return resumeVersions.find((v) => v.isActive) || resumeVersions[0] || null;
  }, [resumeVersions]);

  const setActiveResumeVersion = (id: string) => {
    setResumeVersions((prev) =>
      prev.map((v) => ({
        ...v,
        isActive: v.id === id
      }))
    );
    showToast('Active Resume Switched', 'Updated active candidate context for AI mock interviews.', 'info');
  };

  const addResumeVersion = (version: ResumeVersion) => {
    setResumeVersions((prev) => [
      version,
      ...prev.map((v) => (version.isActive ? { ...v, isActive: false } : v))
    ]);
    showToast('Resume Saved', `${version.name} stored with full AI analysis.`, 'success');
  };

  const updateResumeVersion = (id: string, updated: Partial<ResumeVersion>) => {
    setResumeVersions((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, ...updated, updatedAt: new Date().toISOString() } : v
      )
    );
    showToast('Resume Updated', 'Saved changes to resume analysis.', 'success');
  };

  const deleteResumeVersion = (id: string) => {
    setResumeVersions((prev) => {
      const filtered = prev.filter((v) => v.id !== id);
      if (filtered.length > 0 && !filtered.some((v) => v.isActive)) {
        filtered[0].isActive = true;
      }
      return filtered;
    });
    showToast('Resume Removed', 'Deleted resume version.', 'info');
  };

  const [stats, setStats] = useState<PracticeStatistics>(initialStatistics);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [settings, setSettings] = useState<UserSettings>(initialSettings);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Subscription & Monetization State
  const initialPeriodStart = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  }, []);

  const initialPeriodEnd = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
  }, []);

  const [subscription, setSubscription] = useState<UserSubscription>(() => {
    const saved = localStorage.getItem('interviewpilot_subscription');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {
      planId: 'free',
      status: 'free',
      billingInterval: 'monthly',
      currentPeriodStart: initialPeriodStart,
      currentPeriodEnd: initialPeriodEnd,
      cancelAtPeriodEnd: false
    };
  });

  const [usage, setUsage] = useState<UserUsage>(() => {
    const saved = localStorage.getItem('interviewpilot_usage');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {
      aiInterviewsUsed: 2,
      codingInterviewsUsed: 1,
      resumeAnalysesUsed: 1,
      voiceInterviewsUsed: 1,
      periodStart: initialPeriodStart,
      periodEnd: initialPeriodEnd
    };
  });

  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeModalContext, setUpgradeModalContext] = useState<{
    featureName?: string;
    description?: string;
    reason?: string;
  } | null>(null);

  const isPro = useMemo(() => {
    return subscription.status === 'active' || subscription.status === 'trialing';
  }, [subscription.status]);

  const planLimits = useMemo<PlanFeatureLimit>(() => {
    const planConfig = DEFAULT_PLAN_CONFIGS.find((p) => p.id === subscription.planId) || DEFAULT_PLAN_CONFIGS[0];
    return planConfig.limits;
  }, [subscription.planId]);

  // Persist subscription & usage
  useEffect(() => {
    localStorage.setItem('interviewpilot_subscription', JSON.stringify(subscription));
  }, [subscription]);

  useEffect(() => {
    localStorage.setItem('interviewpilot_usage', JSON.stringify(usage));
  }, [usage]);

  // Sync with Server on Mount
  useEffect(() => {
    const fetchServerSub = async () => {
      try {
        const res = await fetch(`/api/subscription/status?userId=${user?.id || 'usr-123'}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.subscription) {
            setSubscription((prev) => ({
              ...prev,
              ...data.subscription
            }));
            if (data.usage) {
              setUsage((prev) => ({
                ...prev,
                ...data.usage
              }));
            }
          }
        }
      } catch (err) {
        console.warn('Subscription server sync offline, using local state.', err);
      }
    };
    fetchServerSub();
  }, [user?.id]);

  const openUpgradeModal = useCallback((context?: {
    featureName?: string;
    description?: string;
    reason?: string;
    limit?: number;
    currentUsage?: number;
  }) => {
    setUpgradeModalContext(context || null);
    setIsUpgradeModalOpen(true);
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setIsUpgradeModalOpen(false);
    setUpgradeModalContext(null);
  }, []);

  const checkFeatureAllowed = useCallback((featureType: FeatureLimitType): FeatureCheckResult => {
    if (featureType === 'ai_interview') {
      const limit = planLimits.maxAiInterviewsPerMonth;
      const currentUsage = usage.aiInterviewsUsed;
      const allowed = isPro || currentUsage < limit;
      return {
        allowed,
        currentUsage,
        limit,
        remaining: Math.max(0, limit - currentUsage),
        requiresPro: !allowed,
        featureName: 'AI Mock Interviews',
        reason: allowed ? undefined : `You've used ${currentUsage} of ${limit} free AI mock interviews this month.`
      };
    }

    if (featureType === 'coding_interview') {
      const limit = planLimits.maxCodingInterviewsPerMonth;
      const currentUsage = usage.codingInterviewsUsed;
      const allowed = isPro || currentUsage < limit;
      return {
        allowed,
        currentUsage,
        limit,
        remaining: Math.max(0, limit - currentUsage),
        requiresPro: !allowed,
        featureName: 'Coding Interview Sandbox',
        reason: allowed ? undefined : `You've used ${currentUsage} of ${limit} free coding interview sessions this month.`
      };
    }

    if (featureType === 'resume_analysis') {
      const limit = planLimits.maxResumeAnalysesPerMonth;
      const currentUsage = usage.resumeAnalysesUsed;
      const allowed = isPro || currentUsage < limit;
      return {
        allowed,
        currentUsage,
        limit,
        remaining: Math.max(0, limit - currentUsage),
        requiresPro: !allowed,
        featureName: 'Resume ATS Analysis',
        reason: allowed ? undefined : `You've reached your ${limit} free resume ATS analyses this month.`
      };
    }

    if (featureType === 'voice_interview') {
      const limit = planLimits.maxVoiceInterviewsPerMonth;
      const currentUsage = usage.voiceInterviewsUsed;
      const allowed = isPro || currentUsage < limit;
      return {
        allowed,
        currentUsage,
        limit,
        remaining: Math.max(0, limit - currentUsage),
        requiresPro: !allowed,
        featureName: 'Speech & Audio Analytics',
        reason: allowed ? undefined : `You've completed ${currentUsage} of ${limit} free voice practice sessions this month.`
      };
    }

    if (featureType === 'company_prep') {
      const allowed = isPro || planLimits.hasCompanySpecificRubrics;
      return {
        allowed,
        currentUsage: 0,
        limit: isPro ? 999 : 0,
        remaining: isPro ? 999 : 0,
        requiresPro: !allowed,
        featureName: 'Company-Specific Rubrics',
        reason: allowed ? undefined : 'Company-specific interview grading (Google, Meta, Stripe) is a Pro feature.'
      };
    }

    if (featureType === 'adaptive_coach') {
      const allowed = isPro || planLimits.hasAdaptiveCoachMode;
      return {
        allowed,
        currentUsage: 0,
        limit: isPro ? 999 : 0,
        remaining: isPro ? 999 : 0,
        requiresPro: !allowed,
        featureName: 'Adaptive AI Coach Mode',
        reason: allowed ? undefined : 'Hardcore and Adaptive probing coach modes are available on Pro Pilot.'
      };
    }

    if (featureType === 'advanced_analytics') {
      const allowed = isPro || planLimits.hasAdvancedAnalytics;
      return {
        allowed,
        currentUsage: 0,
        limit: isPro ? 999 : 0,
        remaining: isPro ? 999 : 0,
        requiresPro: !allowed,
        featureName: 'Advanced Readiness Analytics',
        reason: allowed ? undefined : 'Multi-session trend lines & deep STAR competency breakdowns are unlocked on Pro.'
      };
    }

    return {
      allowed: true,
      currentUsage: 0,
      limit: 100,
      remaining: 100,
      requiresPro: false,
      featureName: 'General Feature'
    };
  }, [planLimits, usage, isPro]);

  const recordUsage = useCallback(async (
    featureType: FeatureLimitType | 'aiInterviewsUsed' | 'voiceMinutesUsed' | 'resumeAnalysesUsed' | 'aiQuestionsGenerated' | 'customRubricsCreated',
    amount: number = 1
  ): Promise<boolean> => {
    const key = featureType as string;

    // Update local state first
    setUsage((prev) => {
      const next = { ...prev };
      if (key === 'ai_interview' || key === 'aiInterviewsUsed') next.aiInterviewsUsed += amount;
      else if (key === 'coding_interview') next.codingInterviewsUsed += amount;
      else if (key === 'resume_analysis' || key === 'resumeAnalysesUsed') next.resumeAnalysesUsed += amount;
      else if (key === 'voice_interview' || key === 'voiceMinutesUsed') next.voiceInterviewsUsed += amount;
      return next;
    });

    // Map to FeatureLimitType for server
    let serverFeatureType: FeatureLimitType = 'ai_interview';
    if (key === 'coding_interview') serverFeatureType = 'coding_interview';
    else if (key === 'resume_analysis' || key === 'resumeAnalysesUsed') serverFeatureType = 'resume_analysis';
    else if (key === 'voice_interview' || key === 'voiceMinutesUsed') serverFeatureType = 'voice_interview';

    // Notify server
    try {
      await fetch('/api/subscription/increment-usage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id || 'usr-123', featureType: serverFeatureType, count: amount })
      });
    } catch {
      // ignore
    }
    return true;
  }, [user?.id]);

  const upgradeToPro = useCallback(async (
    billingInterval: BillingInterval = 'monthly',
    couponCode?: string,
    paymentDetails?: { last4: string; brand: string }
  ): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/subscription/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || 'usr-123',
          planId: 'pro',
          billingInterval,
          couponCode,
          last4: paymentDetails?.last4 || '4242',
          brand: paymentDetails?.brand || 'Visa'
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.subscription) {
          setSubscription(data.subscription);
          showToast('Welcome to Pro Pilot! 🚀', 'All premium interview coaching and company rubrics are unlocked.', 'success');
          closeUpgradeModal();
          setIsLoading(false);
          return true;
        }
      }

      // Fallback local upgrade
      const now = new Date();
      const nextPeriod = new Date(now.getFullYear(), now.getMonth() + (billingInterval === 'yearly' ? 12 : 1), now.getDate());
      setSubscription({
        planId: 'pro',
        status: 'active',
        billingInterval,
        currentPeriodStart: now.toISOString(),
        currentPeriodEnd: nextPeriod.toISOString(),
        cancelAtPeriodEnd: false,
        paymentMethodLast4: paymentDetails?.last4 || '4242',
        paymentMethodBrand: paymentDetails?.brand || 'Visa'
      });
      showToast('Welcome to Pro Pilot! 🚀', 'All premium interview coaching and company rubrics are unlocked.', 'success');
      closeUpgradeModal();
      setIsLoading(false);
      return true;
    } catch (err: any) {
      showToast('Upgrade Error', err.message || 'Could not complete upgrade', 'error');
      setIsLoading(false);
      return false;
    }
  }, [user?.id, closeUpgradeModal, showToast]);

  const cancelSubscription = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/subscription/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id || 'usr-123' })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.subscription) {
          setSubscription(data.subscription);
        }
      } else {
        setSubscription((prev) => ({ ...prev, cancelAtPeriodEnd: true }));
      }
      showToast(
        'Subscription Updated',
        `You will retain full Pro access until ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}. Your data is permanently safe.`,
        'info'
      );
      setIsLoading(false);
      return true;
    } catch {
      setSubscription((prev) => ({ ...prev, cancelAtPeriodEnd: true }));
      setIsLoading(false);
      return true;
    }
  }, [user?.id, subscription.currentPeriodEnd, showToast]);

  const resumeSubscription = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/subscription/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id || 'usr-123' })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.subscription) {
          setSubscription(data.subscription);
        }
      } else {
        setSubscription((prev) => ({ ...prev, cancelAtPeriodEnd: false }));
      }
      showToast('Pro Restored', 'Your Pro Pilot membership will continue uninterrupted.', 'success');
      setIsLoading(false);
      return true;
    } catch {
      setSubscription((prev) => ({ ...prev, cancelAtPeriodEnd: false }));
      setIsLoading(false);
      return true;
    }
  }, [user?.id, showToast]);

  // Sync Supabase Auth session if configured
  useEffect(() => {
    if (isSupabaseConfigured) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          const supUser: User = {
            id: session.user.id,
            email: session.user.email || '',
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Pilot',
            avatarUrl: session.user.user_metadata?.avatar_url,
            createdAt: session.user.created_at,
            provider: 'google'
          };
          setUser(supUser);
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const supUser: User = {
            id: session.user.id,
            email: session.user.email || '',
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Pilot',
            avatarUrl: session.user.user_metadata?.avatar_url,
            createdAt: session.user.created_at
          };
          setUser(supUser);
          localStorage.setItem('interviewpilot_user', JSON.stringify(supUser));
        } else {
          // keep local state managed
        }
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  // Sync state to LocalStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('interviewpilot_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('interviewpilot_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('interviewpilot_is_new_user', String(isNewUser));
  }, [isNewUser]);

  const loginWithEmail = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        if (data.user) {
          const authenticatedUser: User = {
            id: data.user.id,
            email: data.user.email || email,
            name: data.user.user_metadata?.full_name || email.split('@')[0],
            createdAt: data.user.created_at,
            provider: 'email'
          };
          setUser(authenticatedUser);
          showToast('Welcome back!', `Signed in as ${authenticatedUser.email}`, 'success');
          setIsLoading(false);
          return true;
        }
      }

      // Default persistent auth simulation if Supabase credentials pending
      await new Promise((r) => setTimeout(r, 600));
      const mockUser: User = {
        id: 'usr-' + Math.random().toString(36).substring(2, 7),
        email: email || 'alex.vance@example.com',
        name: email ? email.split('@')[0].replace('.', ' ') : 'Alex Vance',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        createdAt: new Date().toISOString(),
        provider: 'email'
      };
      setUser(mockUser);
      showToast('Welcome back!', `Successfully signed in to InterviewPilot AI`, 'success');
      setIsLoading(false);
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials';
      showToast('Sign in failed', msg, 'error');
      setIsLoading(false);
      return false;
    }
  };

  const registerWithEmail = async (email: string, pass: string, name: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: pass,
          options: { data: { full_name: name } }
        });
        if (error) throw error;
        if (data.user) {
          const newAuthUser: User = {
            id: data.user.id,
            email: email,
            name: name,
            createdAt: new Date().toISOString(),
            provider: 'email'
          };
          setUser(newAuthUser);
          setIsNewUser(true);
          showToast('Account Created!', 'Welcome to InterviewPilot AI', 'success');
          setIsLoading(false);
          return true;
        }
      }

      await new Promise((r) => setTimeout(r, 600));
      const newUser: User = {
        id: 'usr-' + Math.random().toString(36).substring(2, 7),
        email,
        name: name || email.split('@')[0],
        avatarUrl: '',
        createdAt: new Date().toISOString(),
        provider: 'email'
      };
      setUser(newUser);
      setIsNewUser(true);
      showToast('Welcome to InterviewPilot AI!', 'Your account has been initialized.', 'success');
      setIsLoading(false);
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      showToast('Registration Error', msg, 'error');
      setIsLoading(false);
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: window.location.origin }
        });
        if (error) throw error;
        return true;
      }

      await new Promise((r) => setTimeout(r, 700));
      const googleUser: User = {
        id: 'usr-g-' + Math.random().toString(36).substring(2, 7),
        email: 'pilot.google@example.com',
        name: 'Google Pilot User',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        createdAt: new Date().toISOString(),
        provider: 'google'
      };
      setUser(googleUser);
      showToast('Google Sign-In Successful', 'Welcome to your AI Interview Dashboard', 'success');
      setIsLoading(false);
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google OAuth failed';
      showToast('Google Auth Error', msg, 'error');
      setIsLoading(false);
      return false;
    }
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.resetPasswordForEmail(email);
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      showToast('Reset Link Sent', `Password recovery instructions sent to ${email}`, 'info');
      setIsLoading(false);
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Password reset failed';
      showToast('Error', msg, 'error');
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    if (isSupabaseConfigured) {
      supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('interviewpilot_user');
    showToast('Signed out', 'You have been logged out safely.', 'info');
  };

  const updateProfile = (updated: Partial<Profile>) => {
    setProfile((prev) => ({
      ...prev,
      ...updated,
      updatedAt: new Date().toISOString()
    }));
    showToast('Profile Updated', 'Your candidate preferences were saved.', 'success');
  };

  const updateSettings = (updated: Partial<UserSettings>) => {
    setSettings((prev) => ({
      ...prev,
      ...updated
    }));
    showToast('Settings Saved', 'Your preferences have been updated.', 'success');
  };

  const toggleNewUserState = () => {
    const nextVal = !isNewUser;
    setIsNewUser(nextVal);
    if (nextVal) {
      showToast('Switched to New User Mode', 'Showing empty state metrics for fresh onboarding.', 'info');
    } else {
      showToast('Switched to Active User Mode', 'Loaded historical sessions & performance stats.', 'info');
    }
  };

  const addNewSession = (newSess: Omit<InterviewSession, 'id' | 'userId' | 'completedAt'>) => {
    const created: InterviewSession = {
      ...newSess,
      id: 'sess-' + Math.random().toString(36).substring(2, 7),
      userId: user?.id || 'usr-123',
      completedAt: new Date().toISOString()
    };
    setSessions((prev) => [created, ...prev]);
    setStats((prev) => {
      const totalSess = prev.sessionsCompleted + 1;
      const totalHours = Number((prev.hoursPracticed + created.durationMinutes / 60).toFixed(1));
      const avgScore = Math.round((prev.averageScore * prev.sessionsCompleted + created.overallScore) / totalSess);
      return {
        ...prev,
        sessionsCompleted: totalSess,
        hoursPracticed: totalHours,
        averageScore: avgScore,
        totalQuestionsAnswered: prev.totalQuestionsAnswered + created.questionCount
      };
    });
    // Ensure new user state turns off once session is recorded
    if (isNewUser) {
      setIsNewUser(false);
    }
    showToast('Session Saved!', `Completed ${created.title} with score ${created.overallScore}/100`, 'success');
  };

  const updateResume = (newResume: Partial<ResumeMetadata>) => {
    setResume((prev) => ({ ...prev, ...newResume }));
    showToast('Resume Updated', 'Analyzed key skills and updated ATS match score.', 'success');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast('Cleared', 'Notifications cleared.', 'info');
  };

  const deleteAccount = () => {
    setUser(null);
    localStorage.clear();
    showToast('Account Deleted', 'Your account and personal data were removed.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        sessions: isNewUser ? [] : sessions,
        resume,
        resumeVersions,
        activeResume,
        stats: isNewUser
          ? {
              userId: user?.id || 'usr-new',
              sessionsCompleted: 0,
              hoursPracticed: 0,
              averageScore: 0,
              currentStreakDays: 0,
              bestStreakDays: 0,
              totalQuestionsAnswered: 0,
              topSkills: [],
              weeklyActivity: [
                { day: 'Mon', minutes: 0, score: 0 },
                { day: 'Tue', minutes: 0, score: 0 },
                { day: 'Wed', minutes: 0, score: 0 },
                { day: 'Thu', minutes: 0, score: 0 },
                { day: 'Fri', minutes: 0, score: 0 },
                { day: 'Sat', minutes: 0, score: 0 },
                { day: 'Sun', minutes: 0, score: 0 }
              ]
            }
          : stats,
        achievements,
        settings,
        notifications,
        isAuthenticated: Boolean(user),
        isLoading,
        isNewUser,
        // Subscription & Monetization
        subscription,
        usage,
        planLimits,
        isPro,
        isUpgradeModalOpen,
        upgradeModalContext,
        openUpgradeModal,
        closeUpgradeModal,
        checkFeatureAllowed,
        recordUsage,
        upgradeToPro,
        cancelSubscription,
        resumeSubscription,
        // Auth & Profile
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        forgotPassword,
        logout,
        updateProfile,
        updateSettings,
        toggleNewUserState,
        addNewSession,
        updateResume,
        setActiveResumeVersion,
        addResumeVersion,
        updateResumeVersion,
        deleteResumeVersion,
        markNotificationRead,
        clearAllNotifications,
        deleteAccount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
