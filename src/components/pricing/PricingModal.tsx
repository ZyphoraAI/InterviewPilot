import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Check,
  ShieldCheck,
  CreditCard,
  Tag,
  ArrowRight,
  Zap,
  Lock,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEFAULT_PLAN_CONFIGS } from '../../data/subscriptionPlans';
import { BillingInterval } from '../../types';
import { useToast } from '../../context/ToastContext';

export const PricingModal: React.FC = () => {
  const {
    isUpgradeModalOpen,
    closeUpgradeModal,
    upgradeModalContext,
    upgradeToPro,
    subscription,
    isPro
  } = useAuth();
  const { showToast } = useToast();

  const [billingInterval, setBillingInterval] = useState<BillingInterval>('yearly');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountPercent: number;
    description: string;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);

  // Mock Card Details
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  if (!isUpgradeModalOpen) return null;

  const proPlan = DEFAULT_PLAN_CONFIGS.find((p) => p.id === 'pro') || DEFAULT_PLAN_CONFIGS[1];
  const baseMonthlyPrice = billingInterval === 'yearly' ? proPlan.priceYearly : proPlan.priceMonthly;
  const discountMultiplier = appliedCoupon ? (100 - appliedCoupon.discountPercent) / 100 : 1;
  const finalMonthlyPrice = Number((baseMonthlyPrice * discountMultiplier).toFixed(2));
  const finalTotalCharge = billingInterval === 'yearly' ? Number((finalMonthlyPrice * 12).toFixed(2)) : finalMonthlyPrice;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setIsValidatingCoupon(true);
    setCouponError('');

    try {
      const res = await fetch('/api/subscription/validate-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ couponCode: couponCode.trim() })
      });
      const data = await res.json();
      if (data.success && data.valid) {
        setAppliedCoupon({
          code: data.couponCode,
          discountPercent: data.discountPercent,
          description: data.description
        });
        showToast('Promo Code Applied!', data.description, 'success');
      } else {
        setCouponError(data.error || 'Invalid promotional code');
      }
    } catch {
      // Fallback local promo validation
      const code = couponCode.trim().toUpperCase();
      if (code === 'PREP20') {
        setAppliedCoupon({ code, discountPercent: 20, description: '20% off Pro Pilot' });
        showToast('Promo Code Applied!', '20% discount activated', 'success');
      } else if (code === 'FAANGREADY') {
        setAppliedCoupon({ code, discountPercent: 30, description: '30% off Pro Pilot' });
        showToast('Promo Code Applied!', '30% discount activated', 'success');
      } else {
        setCouponError('Invalid promo code');
      }
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const handleConfirmUpgrade = async () => {
    setIsProcessingCheckout(true);
    const success = await upgradeToPro(billingInterval, appliedCoupon?.code, {
      last4: '4242',
      brand: 'Visa'
    });
    setIsProcessingCheckout(false);
    if (success) {
      closeUpgradeModal();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white relative">
          <button
            onClick={closeUpgradeModal}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-wider w-fit mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>InterviewPilot Pro</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            {upgradeModalContext?.featureName
              ? `Unlock ${upgradeModalContext.featureName}`
              : 'Supercharge Your Interview Prep'}
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 mt-1.5 max-w-lg">
            {upgradeModalContext?.reason ||
              'Get 100+ monthly AI mock sessions, company-specific rubrics (Google, Meta, Stripe), line-by-line model answers, and deep telemetry.'}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Billing Switcher */}
          <div className="flex items-center justify-center">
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
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  Save 24%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Highlight Card */}
          <div className="p-5 rounded-2xl border-2 border-blue-600 dark:border-blue-500 bg-blue-50/40 dark:bg-blue-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Pro Pilot Membership</h3>
                <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                  All Inclusive
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {billingInterval === 'yearly'
                  ? `$${finalMonthlyPrice}/month billed annually ($${finalTotalCharge}/year)`
                  : `$${finalMonthlyPrice}/month billed monthly`}
              </p>
            </div>

            <div className="text-right flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start gap-1">
              <div className="flex items-baseline gap-1">
                {appliedCoupon && (
                  <span className="text-sm line-through text-slate-400 font-semibold mr-1">
                    ${baseMonthlyPrice}
                  </span>
                )}
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  ${finalMonthlyPrice}
                </span>
                <span className="text-xs text-slate-500 font-medium">/ mo</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                Cancel anytime • 1-click
              </span>
            </div>
          </div>

          {/* Key Pro Benefits List */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Everything Unlocked with Pro:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>100 AI Mock Interviews / month</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Company-Specific Rubrics (FAANG)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>50 Coding Sandbox Sessions / mo</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>50 ATS Resume Analyses & Rewrites</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Line-by-Line Model Answers</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Full 8-Dimension Readiness Matrix</span>
              </div>
            </div>
          </div>

          {/* Promo Code Entry */}
          <div>
            {!appliedCoupon ? (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponError('');
                    }}
                    placeholder="Promo code (e.g. PREP20, FAANGREADY)"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isValidatingCoupon || !couponCode.trim()}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isValidatingCoupon ? 'Checking...' : 'Apply'}
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Code <strong>{appliedCoupon.code}</strong> applied ({appliedCoupon.description})</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAppliedCoupon(null)}
                  className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}
            {couponError && (
              <p className="text-[11px] text-rose-500 font-medium mt-1">{couponError}</p>
            )}
          </div>

          {/* Secure Payment Simulation Form */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-blue-600" />
                <span>Payment Method</span>
              </span>
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Lock className="w-3 h-3 text-emerald-500" />
                <span>256-Bit SSL Encrypted</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-3 sm:col-span-2">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Card Number"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
              <div className="col-span-3 sm:col-span-1 flex gap-2">
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-1/2 px-2 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-center"
                />
                <input
                  type="text"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  placeholder="CVC"
                  className="w-1/2 px-2 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-center"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleConfirmUpgrade}
              disabled={isProcessingCheckout}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isProcessingCheckout ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Activating Pro Pilot...</span>
                </>
              ) : (
                <>
                  <span>Confirm & Activate Pro — ${finalTotalCharge}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Data Preservation Guarantee</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5 text-blue-500" />
                <span>Cancel in 1 click anytime</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
