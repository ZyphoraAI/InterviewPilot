import React, { useState } from 'react';
import {
  Sparkles,
  Check,
  Zap,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Building2,
  Lock,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEFAULT_PLAN_CONFIGS, SUBSCRIPTION_FAQS } from '../../data/subscriptionPlans';
import { FeatureComparisonTable } from './FeatureComparisonTable';
import { BillingInterval } from '../../types';

export const PricingPage: React.FC = () => {
  const { subscription, isPro, openUpgradeModal } = useAuth();
  const [billingInterval, setBillingInterval] = useState<BillingInterval>('yearly');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-16 py-4 animate-fade-in max-w-6xl mx-auto">
      {/* Header & Value Proposition */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Flexible Plans for Every Career Stage</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Invest in Your Next Senior Offer
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Realistic AI mock interviews, FAANG-level company rubrics, and adaptive probing feedback designed to land top-bracket compensation.
        </p>

        {/* Monthly / Annual Billing Switcher */}
        <div className="pt-4 flex items-center justify-center">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl flex items-center gap-1 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setBillingInterval('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                billingInterval === 'monthly'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingInterval('yearly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                billingInterval === 'yearly'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Save 24%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {DEFAULT_PLAN_CONFIGS.map((plan) => {
          const isProPlan = plan.id === 'pro';
          const isCurrentPlan = subscription.planId === plan.id;
          const displayPrice = billingInterval === 'yearly' ? plan.priceYearly : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between p-7 rounded-3xl transition-all ${
                isProPlan
                  ? 'border-2 border-blue-600 dark:border-blue-500 bg-white dark:bg-slate-900 shadow-xl shadow-blue-500/10 scale-[1.02]'
                  : 'border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50'
              }`}
            >
              {isProPlan && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                  Most Popular for Job Seekers
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 min-h-[32px]">
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">
                    ${displayPrice}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {plan.priceMonthly === 0 ? 'free forever' : '/ month'}
                  </span>
                </div>

                {billingInterval === 'yearly' && plan.priceYearly > 0 && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold -mt-4">
                    Billed annually (${plan.priceYearly * 12}/year)
                  </p>
                )}

                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Plan Highlights:
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                {plan.id === 'enterprise' ? (
                  <a
                    href="mailto:enterprise@interviewpilot.ai?subject=InterviewPilot%20Enterprise%20Inquiry"
                    className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Contact Team Sales</span>
                  </a>
                ) : isCurrentPlan ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold text-xs text-center cursor-default"
                  >
                    Current Plan
                  </button>
                ) : isProPlan ? (
                  <button
                    onClick={() => openUpgradeModal({ featureName: 'Pro Pilot', reason: 'Unlock full access to AI interview coaching.' })}
                    className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Upgrade to Pro Pilot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs text-center cursor-default"
                  >
                    Included by Default
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Section */}
      <div className="space-y-6 pt-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Full Capability Matrix
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Compare all features across Free, Pro, and Enterprise tiers.
          </p>
        </div>
        <FeatureComparisonTable />
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-6 pt-8 max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Subscription FAQs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Clear, honest answers about plans, billing, and cancellations.
          </p>
        </div>

        <div className="space-y-3">
          {SUBSCRIPTION_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white dark:bg-slate-950 border border-slate-800 text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Our Candidate Commitment</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black">
          No Sneaky Renewals. No Lost Progress.
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          If you land your dream job and cancel, you can export your entire interview scorecard history and resume notes. Cancel in 1 click from your settings tab.
        </p>
      </div>
    </div>
  );
};
