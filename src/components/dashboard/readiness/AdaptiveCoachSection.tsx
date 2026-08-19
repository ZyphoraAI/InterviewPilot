import React from 'react';
import { Sparkles, TrendingUp, Zap, ArrowRight, MessageSquareCode } from 'lucide-react';
import { AdaptiveCoachSummary } from '../../../types';

interface Props {
  coachSummary: AdaptiveCoachSummary;
  onPracticeRecommendation: () => void;
}

export const AdaptiveCoachSection: React.FC<Props> = ({
  coachSummary,
  onPracticeRecommendation
}) => {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/70 to-slate-900 border border-indigo-500/20 p-6 text-white shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
              InterviewPilot AI Coach
            </span>
            <h3 className="text-base font-bold text-white">
              {coachSummary.headline}
            </h3>
          </div>
        </div>

        {coachSummary.recentScoreDelta > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold self-start sm:self-auto">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+{coachSummary.recentScoreDelta} pts trajectory</span>
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
        {coachSummary.summary}
      </p>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-indigo-500/20">
        <div className="text-xs text-indigo-300">
          <span>Priority Focus:</span>{' '}
          <span className="font-bold text-white">{coachSummary.biggestOpportunity}</span>
        </div>

        <button
          onClick={onPracticeRecommendation}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Practice This With AI Coach</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
