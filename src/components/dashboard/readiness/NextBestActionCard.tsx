import React from 'react';
import { Play, Sparkles, Clock, Target, ArrowRight } from 'lucide-react';
import { NextBestActionItem } from '../../../types';

interface Props {
  action: NextBestActionItem;
  onStartAction: (action: NextBestActionItem) => void;
}

export const NextBestActionCard: React.FC<Props> = ({ action, onStartAction }) => {
  return (
    <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] p-6 text-[#191c1d] dark:text-[#f0f6fc] space-y-4 shadow-xs relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Recommended Next Action</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#596374] dark:text-[#8b949e]">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            {action.durationMinutes} Minutes
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            {action.difficulty} Bar
          </span>
        </div>
      </div>

      <div className="space-y-1.5 max-w-2xl">
        <h3 className="text-xl font-bold text-[#191c1d] dark:text-white tracking-tight">
          {action.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#464555] dark:text-[#8b949e] leading-relaxed">
          {action.reason}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#e5e7eb] dark:border-[#30363d]">
        <div className="text-xs text-[#596374] dark:text-[#8b949e] flex items-center gap-2">
          <span>Targeting:</span>
          <span className="font-semibold text-[#191c1d] dark:text-white">{action.role}</span>
          <span>at</span>
          <span className="font-semibold text-[#3525cd] dark:text-[#c3c0ff]">{action.company || 'General Tech'}</span>
        </div>

        <button
          onClick={() => onStartAction(action)}
          className="btn-stitch-primary px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Recommended Practice</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

