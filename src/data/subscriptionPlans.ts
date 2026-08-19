import { SubscriptionPlanConfig, FAQItem, PlanFeatureLimit } from '../types';

export const DEFAULT_PLAN_CONFIGS: SubscriptionPlanConfig[] = [
  {
    id: 'free',
    name: 'Free Starter',
    description: 'Essential AI mock practice to build foundational skills and test interview readiness.',
    priceMonthly: 0,
    priceYearly: 0,
    limits: {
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
    features: [
      '5 AI Mock Interviews / month',
      '3 Coding Practice Sessions / month',
      '2 Resume ATS Analyses / month',
      '2 Voice Audio Practice Rounds / month',
      'Standard STAR Scoring & Rubrics',
      'Core Interview Readiness Gauge',
      'Standard Question Bank (Behavioral & Tech)',
      'Basic Performance History (Last 5 sessions)'
    ],
    ctaText: 'Current Plan'
  },
  {
    id: 'pro',
    name: 'Pro Pilot',
    badge: 'Most Popular',
    description: 'Comprehensive career accelerator for active candidates targeting top-tier tech roles.',
    priceMonthly: 29,
    priceYearly: 22, // $22/mo billed annually ($264/yr)
    highlighted: true,
    limits: {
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
    features: [
      '100 AI Mock Interviews / month',
      '50 Coding Sandbox Sessions / month',
      '50 Resume ATS Deep-Dives & Rewrites / month',
      '50 Full Speech Analytics & Pacing Sessions / month',
      'Adaptive AI Coach Modes (Hardcore, Adaptive, Supportive)',
      'Company-Specific Hiring Rubrics (Google, Meta, Stripe, Amazon, Apple)',
      'Line-by-Line Answer Breakdown & Ideal Model Answers',
      'Full 8-Dimension Readiness Analytics & Trajectory Charts',
      'Multi-Interview Side-by-Side Comparison Tool',
      'Full History Storage & PDF Scorecard Exports',
      'Priority AI Generation Speed & Extended Context'
    ],
    ctaText: 'Upgrade to Pro'
  },
  {
    id: 'enterprise',
    name: 'Team & University',
    description: 'For university career centers, bootcamps, and coaches training cohorts of candidates.',
    priceMonthly: 99,
    priceYearly: 79,
    limits: {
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
    },
    features: [
      'Everything in Pro Pilot included',
      'Multi-seat Cohort Dashboard & Student Progress Tracking',
      'Custom University / Company Evaluation Rubrics',
      'Bulk Student Resume & Mock Interview Management',
      'Dedicated Customer Success & Hiring Advisor',
      'Single Sign-On (SSO) & Custom Branding',
      'Enterprise SLA & Dedicated Compute Availability'
    ],
    ctaText: 'Contact Sales'
  }
];

export interface DetailedFeatureComparisonRow {
  category: string;
  name: string;
  tooltip?: string;
  free: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
}

export const DETAILED_FEATURE_COMPARISON: DetailedFeatureComparisonRow[] = [
  // Mock Interviews
  {
    category: 'Mock Interviews',
    name: 'AI Mock Interviews (Behavioral, Tech, Case)',
    free: '5 / month',
    pro: '100 / month',
    enterprise: 'Unlimited'
  },
  {
    category: 'Mock Interviews',
    name: 'Voice & Speech Audio Interviewing',
    free: '2 / month',
    pro: '50 / month',
    enterprise: 'Unlimited'
  },
  {
    category: 'Mock Interviews',
    name: 'Speech Delivery Pacing & Filler Word Tracking',
    free: 'Basic',
    pro: 'Full Telemetry',
    enterprise: 'Full Telemetry'
  },
  {
    category: 'Mock Interviews',
    name: 'Adaptive AI Coach Modes (Hardcore & Supportive)',
    free: false,
    pro: true,
    enterprise: true
  },
  {
    category: 'Mock Interviews',
    name: 'Target Company Rubrics (Google, Meta, Stripe, etc.)',
    free: false,
    pro: true,
    enterprise: 'Custom Rubrics'
  },

  // Coding & Algorithms
  {
    category: 'Coding Interview Sandbox',
    name: 'Interactive Code Sandbox & Test Runner',
    free: '3 / month',
    pro: '50 / month',
    enterprise: 'Unlimited'
  },
  {
    category: 'Coding Interview Sandbox',
    name: 'Real-time AI Technical Interviewer Hints',
    free: 'Basic',
    pro: 'Multi-turn Proactive',
    enterprise: 'Multi-turn Proactive'
  },
  {
    category: 'Coding Interview Sandbox',
    name: 'Time & Space Complexity Verification',
    free: true,
    pro: true,
    enterprise: true
  },

  // Resume & ATS
  {
    category: 'Resume & ATS Intelligence',
    name: 'Resume ATS Benchmark & Keyword Parser',
    free: '2 / month',
    pro: '50 / month',
    enterprise: 'Unlimited'
  },
  {
    category: 'Resume & ATS Intelligence',
    name: 'AI Action-Verb & Metric Bullet Rewriter',
    free: 'Limited (3 bullets)',
    pro: 'Unlimited',
    enterprise: 'Unlimited'
  },
  {
    category: 'Resume & ATS Intelligence',
    name: 'Personalized Interview Questions from Resume',
    free: true,
    pro: true,
    enterprise: true
  },

  // Feedback & Analytics
  {
    category: 'Analytics & Scoring',
    name: 'STAR Framework Scoring & Gap Identification',
    free: 'Basic',
    pro: 'Advanced Line-by-Line',
    enterprise: 'Advanced Line-by-Line'
  },
  {
    category: 'Analytics & Scoring',
    name: 'Ideal Model Answers & Structured Suggestions',
    free: false,
    pro: true,
    enterprise: true
  },
  {
    category: 'Analytics & Scoring',
    name: '8-Dimension Competency Readiness Intelligence',
    free: 'Core score',
    pro: 'Full Matrix & Trends',
    enterprise: 'Cohort Benchmarks'
  },
  {
    category: 'Analytics & Scoring',
    name: 'Multi-Interview Side-by-Side Comparison',
    free: false,
    pro: true,
    enterprise: true
  },
  {
    category: 'Analytics & Scoring',
    name: 'Historical Session Storage',
    free: 'Last 5 sessions',
    pro: 'Full Archive',
    enterprise: 'Full Archive'
  },

  // Platform & Support
  {
    category: 'Platform & Support',
    name: 'AI Response Latency',
    free: 'Standard',
    pro: 'Priority Dedicated',
    enterprise: 'Priority Dedicated'
  },
  {
    category: 'Platform & Support',
    name: 'Customer Support',
    free: 'Community / Email',
    pro: 'Priority Email',
    enterprise: 'Dedicated Advisor & SLA'
  }
];

export const SUBSCRIPTION_FAQS: FAQItem[] = [
  {
    id: 'sub-faq-1',
    category: 'Pricing',
    question: 'Is the Free Starter plan actually free forever?',
    answer: 'Yes! Our Free Starter plan has no expiration date and requires no credit card. You get 5 full AI mock interviews, 3 coding sessions, and 2 resume analyses every calendar month.'
  },
  {
    id: 'sub-faq-2',
    category: 'Pricing',
    question: 'What happens when I reach my monthly free limit?',
    answer: 'When you reach a monthly allowance, you will receive a clean notification indicating your usage. You can either upgrade to Pro for 100+ monthly sessions or continue reviewing your past scorecards and resume feedback until your monthly quota resets.'
  },
  {
    id: 'sub-faq-3',
    category: 'Pricing',
    question: 'What happens to my interview history, resumes, and XP if I cancel Pro?',
    answer: 'Your data is 100% safe and permanently preserved. We never delete your interview transcripts, completed scores, resume versions, streak records, or XP achievements when you downgrade. You will simply return to the Free monthly allowances.'
  },
  {
    id: 'sub-faq-4',
    category: 'Pricing',
    question: 'Can I switch between monthly and annual billing?',
    answer: 'Yes, you can switch billing frequencies at any time from Settings > Billing. Annual billing saves you over 20% compared to paying month-to-month.'
  },
  {
    id: 'sub-faq-5',
    category: 'Pricing',
    question: 'How do cancellations work? Are there cancellation fees or dark patterns?',
    answer: 'There are zero cancellation fees or lock-ins. When you click cancel, you will maintain full Pro access through the end of your current paid billing period. After that date, your account automatically returns to Free without further charges.'
  },
  {
    id: 'sub-faq-6',
    category: 'Privacy',
    question: 'Are my payment details secure?',
    answer: 'All payments are handled securely through PCI-compliant banking infrastructure with end-to-end tokenization. We never store raw credit card numbers on our servers.'
  }
];

export const VALID_PROMO_CODES: Record<string, { discountPercent: number; description: string }> = {
  PREP20: { discountPercent: 20, description: '20% off Pro Pilot subscription' },
  FAANGREADY: { discountPercent: 30, description: '30% off first 3 months' },
  STUDENT50: { discountPercent: 50, description: '50% Student discount on annual plan' },
  PILOTLAUNCH: { discountPercent: 15, description: '15% Early Adopter discount' }
};
