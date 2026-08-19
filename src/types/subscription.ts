export type SubscriptionPlanId = 'free' | 'pro' | 'enterprise';

export type SubscriptionStatus =
  | 'free'
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled'
  | 'expired'
  | 'pending';

export type BillingInterval = 'monthly' | 'yearly';

export interface PlanFeatureLimit {
  maxAiInterviewsPerMonth: number; // e.g. 5 for Free, 100 for Pro
  maxCodingInterviewsPerMonth: number; // e.g. 3 for Free, 50 for Pro
  maxResumeAnalysesPerMonth: number; // e.g. 2 for Free, 50 for Pro
  maxVoiceInterviewsPerMonth: number; // e.g. 2 for Free, 50 for Pro
  hasAdvancedAnalytics: boolean;
  hasCompanySpecificRubrics: boolean;
  hasAdaptiveCoachMode: boolean;
  hasPrioritySpeed: boolean;
  hasFullHistoryExport: boolean;
  hasAudioTranscription: boolean;
}

export interface SubscriptionPlanConfig {
  id: SubscriptionPlanId;
  name: string;
  badge?: string;
  description: string;
  priceMonthly: number;
  priceYearly: number; // per month when billed annually
  features: string[];
  limits: PlanFeatureLimit;
  highlighted?: boolean;
  ctaText: string;
}

export interface UserSubscription {
  planId: SubscriptionPlanId;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  trialStart?: string;
  trialEnd?: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  paymentMethodLast4?: string;
  paymentMethodBrand?: string;
}

export interface UserUsage {
  aiInterviewsUsed: number;
  codingInterviewsUsed: number;
  resumeAnalysesUsed: number;
  voiceInterviewsUsed: number;
  periodStart: string;
  periodEnd: string;
}

export type FeatureLimitType =
  | 'ai_interview'
  | 'coding_interview'
  | 'resume_analysis'
  | 'voice_interview'
  | 'company_prep'
  | 'adaptive_coach'
  | 'advanced_analytics';

export interface FeatureCheckResult {
  allowed: boolean;
  reason?: string;
  currentUsage: number;
  limit: number;
  remaining: number;
  requiresPro: boolean;
  featureName: string;
}

export interface BillingInvoice {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  invoicePdfUrl?: string;
  planName: string;
  period: string;
}
