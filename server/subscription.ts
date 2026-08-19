export interface ServerUserSubscription {
  userId: string;
  planId: 'free' | 'pro' | 'enterprise';
  status: 'free' | 'active' | 'trialing' | 'past_due' | 'canceled' | 'expired' | 'pending';
  billingInterval: 'monthly' | 'yearly';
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

export interface ServerUserUsage {
  userId: string;
  aiInterviewsUsed: number;
  codingInterviewsUsed: number;
  resumeAnalysesUsed: number;
  voiceInterviewsUsed: number;
  periodStart: string;
  periodEnd: string;
}

export const SERVER_PLAN_LIMITS = {
  free: {
    maxAiInterviewsPerMonth: 5,
    maxCodingInterviewsPerMonth: 3,
    maxResumeAnalysesPerMonth: 2,
    maxVoiceInterviewsPerMonth: 2,
    hasAdvancedAnalytics: false,
    hasCompanySpecificRubrics: false,
    hasAdaptiveCoachMode: false,
    hasPrioritySpeed: false,
    hasFullHistoryExport: false,
    hasAudioTranscription: true
  },
  pro: {
    maxAiInterviewsPerMonth: 100,
    maxCodingInterviewsPerMonth: 50,
    maxResumeAnalysesPerMonth: 50,
    maxVoiceInterviewsPerMonth: 50,
    hasAdvancedAnalytics: true,
    hasCompanySpecificRubrics: true,
    hasAdaptiveCoachMode: true,
    hasPrioritySpeed: true,
    hasFullHistoryExport: true,
    hasAudioTranscription: true
  },
  enterprise: {
    maxAiInterviewsPerMonth: 1000,
    maxCodingInterviewsPerMonth: 500,
    maxResumeAnalysesPerMonth: 500,
    maxVoiceInterviewsPerMonth: 500,
    hasAdvancedAnalytics: true,
    hasCompanySpecificRubrics: true,
    hasAdaptiveCoachMode: true,
    hasPrioritySpeed: true,
    hasFullHistoryExport: true,
    hasAudioTranscription: true
  }
};

// In-memory store for server subscriptions
const userSubscriptions = new Map<string, ServerUserSubscription>();
const userUsages = new Map<string, ServerUserUsage>();

function getPeriodDates() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
  return { start, end };
}

export function getOrCreateServerSubscription(userId: string): ServerUserSubscription {
  if (!userId) userId = 'usr-123';
  if (!userSubscriptions.has(userId)) {
    const { start, end } = getPeriodDates();
    userSubscriptions.set(userId, {
      userId,
      planId: 'free',
      status: 'free',
      billingInterval: 'monthly',
      currentPeriodStart: start,
      currentPeriodEnd: end,
      cancelAtPeriodEnd: false
    });
  }
  return userSubscriptions.get(userId)!;
}

export function getOrCreateServerUsage(userId: string): ServerUserUsage {
  if (!userId) userId = 'usr-123';
  if (!userUsages.has(userId)) {
    const { start, end } = getPeriodDates();
    userUsages.set(userId, {
      userId,
      aiInterviewsUsed: 2,
      codingInterviewsUsed: 1,
      resumeAnalysesUsed: 1,
      voiceInterviewsUsed: 1,
      periodStart: start,
      periodEnd: end
    });
  }
  return userUsages.get(userId)!;
}

export function checkServerEntitlement(
  userId: string,
  featureType: 'ai_interview' | 'coding_interview' | 'resume_analysis' | 'voice_interview' | 'company_prep' | 'adaptive_coach'
): { allowed: boolean; reason?: string; limit: number; used: number; remaining: number } {
  const sub = getOrCreateServerSubscription(userId);
  const usage = getOrCreateServerUsage(userId);
  const limits = SERVER_PLAN_LIMITS[sub.planId] || SERVER_PLAN_LIMITS.free;

  const isPro = sub.status === 'active' || sub.status === 'trialing';

  if (featureType === 'ai_interview') {
    const limit = limits.maxAiInterviewsPerMonth;
    const used = usage.aiInterviewsUsed;
    const allowed = used < limit;
    return {
      allowed,
      limit,
      used,
      remaining: Math.max(0, limit - used),
      reason: allowed ? undefined : `You have completed ${used}/${limit} free AI mock interviews this month. Upgrade to Pro for 100+ monthly sessions.`
    };
  }

  if (featureType === 'coding_interview') {
    const limit = limits.maxCodingInterviewsPerMonth;
    const used = usage.codingInterviewsUsed;
    const allowed = used < limit;
    return {
      allowed,
      limit,
      used,
      remaining: Math.max(0, limit - used),
      reason: allowed ? undefined : `You have reached your ${limit} monthly coding interview limit. Upgrade to Pro to practice 50+ problems per month.`
    };
  }

  if (featureType === 'resume_analysis') {
    const limit = limits.maxResumeAnalysesPerMonth;
    const used = usage.resumeAnalysesUsed;
    const allowed = used < limit;
    return {
      allowed,
      limit,
      used,
      remaining: Math.max(0, limit - used),
      reason: allowed ? undefined : `You have used your ${limit} free resume ATS analyses this month. Upgrade to Pro for 50+ detailed analyses and instant bullet rewrites.`
    };
  }

  if (featureType === 'voice_interview') {
    const limit = limits.maxVoiceInterviewsPerMonth;
    const used = usage.voiceInterviewsUsed;
    const allowed = used < limit;
    return {
      allowed,
      limit,
      used,
      remaining: Math.max(0, limit - used),
      reason: allowed ? undefined : `You have completed ${used}/${limit} speech analytics sessions this month. Upgrade to Pro for unlimited voice interviews.`
    };
  }

  if (featureType === 'company_prep' && !limits.hasCompanySpecificRubrics && !isPro) {
    return {
      allowed: false,
      limit: 0,
      used: 0,
      remaining: 0,
      reason: 'Company-specific interview personas and FAANG grading rubrics are available on Pro Pilot.'
    };
  }

  if (featureType === 'adaptive_coach' && !limits.hasAdaptiveCoachMode && !isPro) {
    return {
      allowed: false,
      limit: 0,
      used: 0,
      remaining: 0,
      reason: 'Advanced Adaptive AI Coach modes (Hardcore & Real-Time Probing) are unlocked with Pro Pilot.'
    };
  }

  return { allowed: true, limit: 100, used: 0, remaining: 100 };
}

export function incrementServerUsage(
  userId: string,
  featureType: 'ai_interview' | 'coding_interview' | 'resume_analysis' | 'voice_interview'
): ServerUserUsage {
  const usage = getOrCreateServerUsage(userId);
  if (featureType === 'ai_interview') usage.aiInterviewsUsed += 1;
  else if (featureType === 'coding_interview') usage.codingInterviewsUsed += 1;
  else if (featureType === 'resume_analysis') usage.resumeAnalysesUsed += 1;
  else if (featureType === 'voice_interview') usage.voiceInterviewsUsed += 1;
  return usage;
}

export function upgradeServerSubscription(
  userId: string,
  planId: 'free' | 'pro' | 'enterprise',
  billingInterval: 'monthly' | 'yearly',
  last4 = '4242',
  brand = 'Visa'
): ServerUserSubscription {
  const now = new Date();
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + (billingInterval === 'yearly' ? 12 : 1), now.getDate());

  const sub: ServerUserSubscription = {
    userId,
    planId,
    status: 'active',
    billingInterval,
    currentPeriodStart: now.toISOString(),
    currentPeriodEnd: nextMonth.toISOString(),
    cancelAtPeriodEnd: false,
    stripeCustomerId: `cus_${Math.random().toString(36).substring(2, 10)}`,
    stripeSubscriptionId: `sub_${Math.random().toString(36).substring(2, 10)}`,
    paymentMethodLast4: last4,
    paymentMethodBrand: brand
  };

  userSubscriptions.set(userId, sub);
  return sub;
}

export function cancelServerSubscription(userId: string): ServerUserSubscription {
  const sub = getOrCreateServerSubscription(userId);
  sub.cancelAtPeriodEnd = true;
  return sub;
}

export function resumeServerSubscription(userId: string): ServerUserSubscription {
  const sub = getOrCreateServerSubscription(userId);
  sub.cancelAtPeriodEnd = false;
  return sub;
}
