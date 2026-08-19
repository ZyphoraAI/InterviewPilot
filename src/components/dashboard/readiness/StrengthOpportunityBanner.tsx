import React from 'react';
import { Sparkles, AlertCircle, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { BiggestStrengthItem, BiggestOpportunityItem } from '../../../types';

interface Props {
  strength: BiggestStrengthItem;
  opportunity: BiggestOpportunityItem;
  onPracticeOpportunity: (opportunity: BiggestOpportunityItem) => void;
}

export const StrengthOpportunityBanner: React.FC<Props> = ({
  strength,
  opportunity,
  onPracticeOpportunity
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* 1. Biggest Strength Card */}
      <div className="rounded-2xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Your Strongest Skill
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
            {strength.score} / 100
          </span>
        </div>

        <div className="space-y-1">
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            {strength.skill}
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {strength.explanation}
          </p>
        </div>

        <div className="pt-1 flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Keep this baseline consistent during real loops</span>
        </div>
      </div>

      {/* 2. Biggest Opportunity Card */}
      <div className="rounded-2xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 p-5 space-y-3 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <AlertCircle className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                Your Biggest Opportunity
              </span>
            </div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
              {opportunity.score} / 100
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {opportunity.skill}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {opportunity.explanation}
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={() => onPracticeOpportunity(opportunity)}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Practice {opportunity.skill} Drill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
