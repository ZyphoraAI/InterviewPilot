import React from 'react';
import {
  AlertCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface LimitReachedModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureType: 'ai_interview' | 'coding_interview' | 'resume_analysis' | 'voice_interview' | 'company_prep';
  title?: string;
  message?: string;
}

export const LimitReachedModal: React.FC<LimitReachedModalProps> = ({
  isOpen,
  onClose,
  featureType,
  title,
  message
}) => {
  const { openUpgradeModal, usage, planLimits } = useAuth();

  if (!isOpen) return null;

  const getFeatureMeta = () => {
    switch (featureType) {
      case 'ai_interview':
        return {
          title: title || 'Monthly Free Interview Limit Reached',
          used: usage.aiInterviewsUsed,
          limit: planLimits.maxAiInterviewsPerMonth,
          unit: 'mock interviews',
          nextDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toLocaleDateString(),
          proLimit: '100+ interviews / month'
        };
      case 'coding_interview':
        return {
          title: title || 'Monthly Coding Sandbox Limit Reached',
          used: usage.codingInterviewsUsed,
          limit: planLimits.maxCodingInterviewsPerMonth,
          unit: 'coding sessions',
          nextDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toLocaleDateString(),
          proLimit: '50 sandbox sessions / month'
        };
      case 'resume_analysis':
        return {
          title: title || 'Monthly Resume Analysis Limit Reached',
          used: usage.resumeAnalysesUsed,
          limit: planLimits.maxResumeAnalysesPerMonth,
          unit: 'ATS analyses',
          nextDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toLocaleDateString(),
          proLimit: '50 ATS analyses & rewrites'
        };
      case 'voice_interview':
        return {
          title: title || 'Voice Analytics Limit Reached',
          used: usage.voiceInterviewsUsed,
          limit: planLimits.maxVoiceInterviewsPerMonth,
          unit: 'voice sessions',
          nextDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toLocaleDateString(),
          proLimit: '50 speech analyses / month'
        };
      case 'company_prep':
      default:
        return {
          title: title || 'Company-Specific Rubrics',
          used: 0,
          limit: 0,
          unit: 'company rubrics',
          nextDate: 'Next billing cycle',
          proLimit: 'Unlimited FAANG company criteria'
        };
    }
  };

  const meta = getFeatureMeta();

  const handleUpgradeClick = () => {
    onClose();
    openUpgradeModal({
      featureName: meta.title,
      reason: `You've used ${meta.used} of ${meta.limit} free ${meta.unit}. Upgrade to Pro for ${meta.proLimit}.`
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {meta.title}
            </h3>
            <p className="text-xs text-slate-500">
              Free plan quota reached for this monthly cycle
            </p>
          </div>
        </div>

        {/* Informative message box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {message ||
              `You have utilized all ${meta.limit} free ${meta.unit} for this month. Your free quota resets on `}
            <strong className="text-slate-900 dark:text-white">{meta.nextDate}</strong>.
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>All your existing interview history, scores, and notes remain 100% accessible.</span>
          </div>
        </div>

        {/* Pro vs Free Comparison box */}
        <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Unlock with Pro Pilot</span>
            </span>
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
              From $22/mo
            </span>
          </div>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 pt-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>{meta.proLimit}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>Company-specific rubrics & line-by-line model answers</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>Adaptive coach mode with strict probing follow-ups</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleUpgradeClick}
            className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Upgrade to Pro Pilot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors cursor-pointer text-center"
          >
            Review Past Sessions
          </button>
        </div>
      </div>
    </div>
  );
};
