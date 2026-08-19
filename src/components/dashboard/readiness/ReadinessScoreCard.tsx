import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Zap,
  Clock,
  Award,
  Sparkles,
  Info
} from 'lucide-react';
import { ComprehensiveReadinessIntelligence } from '../../../types';

interface Props {
  intelligence: ComprehensiveReadinessIntelligence;
  onStartPractice: () => void;
}

export const ReadinessScoreCard: React.FC<Props> = ({ intelligence, onStartPractice }) => {
  const {
    readinessScore,
    statusLabel,
    narrative,
    readinessDelta,
    totalSessions
  } = intelligence;

  // Calculate stroke dash for circular gauge (radius 52, perimeter ~ 326.7)
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (readinessScore / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-500 stroke-emerald-500';
    if (score >= 70) return 'text-blue-500 stroke-blue-500';
    if (score >= 50) return 'text-amber-500 stroke-amber-500';
    return 'text-rose-500 stroke-rose-500';
  };

  const getBadgeStyle = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    if (score >= 70) return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    if (score >= 50) return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';
  };

  return (
    <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        {/* Left: Score Gauge and Main Status */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-6">
          {/* Circular Score Gauge */}
          <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              {/* Background Track */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-[#edeeef] dark:stroke-[#30363d] fill-none"
                strokeWidth="10"
              />
              {/* Progress Bar */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className={`fill-none transition-all duration-1000 ease-out ${getScoreColor(readinessScore)}`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold tracking-tight text-[#191c1d] dark:text-white">
                {readinessScore}
              </span>
              <span className="text-[10px] font-semibold text-[#596374] dark:text-[#8b949e] uppercase tracking-wider">
                out of 100
              </span>
            </div>
          </div>

          {/* Details & Interpretation */}
          <div className="space-y-2 text-center sm:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyle(readinessScore)}`}>
                {statusLabel}
              </span>

              {readinessDelta !== 0 && (
                <span className={`inline-flex items-center gap-1 text-xs font-semibold ${readinessDelta > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#ba1a1a] dark:text-[#f85149]'}`}>
                  {readinessDelta > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  <span>{readinessDelta > 0 ? `+${readinessDelta}%` : `${readinessDelta}%`} over recent sessions</span>
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#191c1d] dark:text-white tracking-tight">
              Interview Readiness Score
            </h2>

            <p className="text-xs sm:text-sm text-[#464555] dark:text-[#8b949e] leading-relaxed">
              {narrative}
            </p>

            <div className="pt-1 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-[#596374] dark:text-[#8b949e]">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Internal InterviewPilot estimate based on STAR structure, technical depth, and coding accuracy.</span>
            </div>
          </div>
        </div>

        {/* Right: Quick Action CTA */}
        <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-center lg:items-end justify-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#e5e7eb] dark:border-[#30363d]">
          <button
            onClick={onStartPractice}
            className="w-full sm:w-auto btn-stitch-primary px-5 py-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Launch Mock Interview</span>
          </button>
          <span className="text-[11px] text-[#596374] dark:text-[#8b949e]">
            {totalSessions} mock session{totalSessions === 1 ? '' : 's'} recorded
          </span>
        </div>
      </div>
    </div>
  );
};
