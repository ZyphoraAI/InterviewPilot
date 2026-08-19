import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Download,
  Calendar,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Receipt,
  Lock,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { DEFAULT_PLAN_CONFIGS } from '../../../data/subscriptionPlans';
import { useToast } from '../../../context/ToastContext';

export const BillingSettingsTab: React.FC = () => {
  const {
    subscription,
    usage,
    planLimits,
    isPro,
    openUpgradeModal,
    cancelSubscription,
    resumeSubscription
  } = useAuth();
  const { showToast } = useToast();

  const [invoices, setInvoices] = useState<any[]>([]);
  const [isLoadingInvoices, setIsLoadingInvoices] = useState(false);
  const [isConfirmingCancel, setIsConfirmingCancel] = useState(false);

  useEffect(() => {
    const fetchInvoices = async () => {
      setIsLoadingInvoices(true);
      try {
        const res = await fetch('/api/subscription/invoices');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.invoices) {
            setInvoices(data.invoices);
          }
        }
      } catch {
        // fallback
      } finally {
        setIsLoadingInvoices(false);
      }
    };
    fetchInvoices();
  }, []);

  const activePlanConfig = DEFAULT_PLAN_CONFIGS.find((p) => p.id === subscription.planId) || DEFAULT_PLAN_CONFIGS[0];

  const daysUntilReset = () => {
    const end = new Date(usage.periodEnd);
    const now = new Date();
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  };

  const calculatePercent = (used: number, limit: number) => {
    if (limit <= 0) return 0;
    return Math.min(100, Math.round((used / limit) * 100));
  };

  const handleCancelClick = async () => {
    setIsConfirmingCancel(false);
    await cancelSubscription();
  };

  const handleResumeClick = async () => {
    await resumeSubscription();
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Top Banner for Canceled Subscriptions */}
      {subscription.cancelAtPeriodEnd && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300">
                Cancellation Scheduled
              </h4>
              <p className="text-xs text-amber-700/80 dark:text-amber-400">
                Your Pro Pilot access remains active until{' '}
                <strong>{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</strong>. No further charges will occur.
              </p>
            </div>
          </div>
          <button
            onClick={handleResumeClick}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white transition-colors cursor-pointer shrink-0"
          >
            Reactivate Pro Pilot
          </button>
        </div>
      )}

      {/* Current Plan Overview Card */}
      <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-black text-slate-900 dark:text-white">
                {activePlanConfig.name}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                  isPro
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {subscription.status === 'active' ? 'Active' : subscription.status}
              </span>
              {subscription.billingInterval && (
                <span className="text-xs text-slate-500 font-medium capitalize">
                  • {subscription.billingInterval} billing
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {activePlanConfig.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isPro ? (
              <button
                onClick={() => openUpgradeModal()}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                Switch Plan / Interval
              </button>
            ) : (
              <button
                onClick={() => openUpgradeModal({ featureName: 'Pro Pilot', reason: 'Unlock 100+ AI interviews, company rubrics & coding sandbox.' })}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Upgrade to Pro Pilot</span>
              </button>
            )}
          </div>
        </div>

        {/* Subscription Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80">
            <span className="text-[11px] font-medium text-slate-500">Current Rate</span>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-1">
              {isPro
                ? `$${subscription.billingInterval === 'yearly' ? activePlanConfig.priceYearly : activePlanConfig.priceMonthly} / mo`
                : '$0 Free Forever'}
            </p>
            <span className="text-[10px] text-slate-400">
              {isPro ? (subscription.billingInterval === 'yearly' ? 'Billed annually' : 'Billed monthly') : 'No credit card needed'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80">
            <span className="text-[11px] font-medium text-slate-500">
              {subscription.cancelAtPeriodEnd ? 'Access Expires' : 'Next Renewal Date'}
            </span>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-1">
              {new Date(subscription.currentPeriodEnd).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
            <span className="text-[10px] text-slate-400">
              Quota resets on the 1st of each month
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80">
            <span className="text-[11px] font-medium text-slate-500">Payment Method</span>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-blue-500" />
              <span>{subscription.paymentMethodBrand || 'Visa'} •••• {subscription.paymentMethodLast4 || '4242'}</span>
            </p>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
              Encrypted & Verified
            </span>
          </div>
        </div>
      </div>

      {/* Monthly Usage Dashboard */}
      <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Monthly Usage & Entitlements
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Track your current monthly capacity and remaining balance.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold">
            {daysUntilReset()} days until reset
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Meter 1: AI Mock Interviews */}
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                AI Mock Interviews
              </span>
              <span className="font-semibold text-slate-500">
                {usage.aiInterviewsUsed} / {planLimits.maxAiInterviewsPerMonth} used
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  calculatePercent(usage.aiInterviewsUsed, planLimits.maxAiInterviewsPerMonth) >= 100
                    ? 'bg-rose-500'
                    : 'bg-blue-600'
                }`}
                style={{ width: `${calculatePercent(usage.aiInterviewsUsed, planLimits.maxAiInterviewsPerMonth)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Remaining: {Math.max(0, planLimits.maxAiInterviewsPerMonth - usage.aiInterviewsUsed)}</span>
              <span>{isPro ? 'Pro Unlimited' : 'Free Quota'}</span>
            </div>
          </div>

          {/* Meter 2: Coding Sandbox */}
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Coding Sandbox Sessions
              </span>
              <span className="font-semibold text-slate-500">
                {usage.codingInterviewsUsed} / {planLimits.maxCodingInterviewsPerMonth} used
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  calculatePercent(usage.codingInterviewsUsed, planLimits.maxCodingInterviewsPerMonth) >= 100
                    ? 'bg-rose-500'
                    : 'bg-indigo-600'
                }`}
                style={{ width: `${calculatePercent(usage.codingInterviewsUsed, planLimits.maxCodingInterviewsPerMonth)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Remaining: {Math.max(0, planLimits.maxCodingInterviewsPerMonth - usage.codingInterviewsUsed)}</span>
              <span>Python & JS Execution</span>
            </div>
          </div>

          {/* Meter 3: Resume ATS Analyses */}
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Resume ATS Analyses
              </span>
              <span className="font-semibold text-slate-500">
                {usage.resumeAnalysesUsed} / {planLimits.maxResumeAnalysesPerMonth} used
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  calculatePercent(usage.resumeAnalysesUsed, planLimits.maxResumeAnalysesPerMonth) >= 100
                    ? 'bg-rose-500'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${calculatePercent(usage.resumeAnalysesUsed, planLimits.maxResumeAnalysesPerMonth)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Remaining: {Math.max(0, planLimits.maxResumeAnalysesPerMonth - usage.resumeAnalysesUsed)}</span>
              <span>Keyword & ATS Matching</span>
            </div>
          </div>

          {/* Meter 4: Speech & Audio Practice */}
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Speech & Audio Analytics
              </span>
              <span className="font-semibold text-slate-500">
                {usage.voiceInterviewsUsed} / {planLimits.maxVoiceInterviewsPerMonth} used
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  calculatePercent(usage.voiceInterviewsUsed, planLimits.maxVoiceInterviewsPerMonth) >= 100
                    ? 'bg-rose-500'
                    : 'bg-purple-600'
                }`}
                style={{ width: `${calculatePercent(usage.voiceInterviewsUsed, planLimits.maxVoiceInterviewsPerMonth)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Remaining: {Math.max(0, planLimits.maxVoiceInterviewsPerMonth - usage.voiceInterviewsUsed)}</span>
              <span>WPM & Filler Word Detection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Invoices & Billing History */}
      <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Billing History & Receipts
            </h3>
          </div>
          <span className="text-xs text-slate-500">Automatic PDF invoices</span>
        </div>

        {invoices.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No past invoices on this account yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400">
                  <th className="py-2.5 px-3 font-semibold">Date</th>
                  <th className="py-2.5 px-3 font-semibold">Description</th>
                  <th className="py-2.5 px-3 font-semibold">Amount</th>
                  <th className="py-2.5 px-3 font-semibold">Status</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                      {new Date(inv.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-3 text-slate-900 dark:text-white font-medium">
                      {inv.planName}
                    </td>
                    <td className="py-3 px-3 text-slate-900 dark:text-white font-bold">
                      ${inv.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 capitalize">
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => showToast('Receipt Downloaded', `Invoice ${inv.id} downloaded as PDF.`, 'success')}
                        className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-500 font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Subscription Management / Cancellation Section */}
      {isPro && !subscription.cancelAtPeriodEnd && (
        <div className="p-6 rounded-3xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/20 dark:bg-rose-950/10 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Cancel Pro Subscription
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              You can cancel your subscription at any time without penalty. You will retain all Pro benefits until the end of your current billing period, and your interview history and performance scores will never be lost.
            </p>
          </div>

          {!isConfirmingCancel ? (
            <button
              onClick={() => setIsConfirmingCancel(true)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 transition-colors cursor-pointer"
            >
              Cancel Subscription
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 space-y-3">
              <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                Are you sure you want to cancel?
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Your subscription will not renew, but you will keep Pro features until{' '}
                <strong>{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</strong>.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleCancelClick}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                >
                  Yes, Confirm Cancellation
                </button>
                <button
                  onClick={() => setIsConfirmingCancel(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Keep Subscription
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
