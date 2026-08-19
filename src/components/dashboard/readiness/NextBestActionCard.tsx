import React from 'react';
import { Play, Sparkles, Clock, Target, ArrowRight } from 'lucide-react';
import { NextBestActionItem } from '../../../types';

interface Props {
  action: NextBestActionItem;
  onStartAction: (action: NextBestActionItem) => void;
}

export const NextBestActionCard: React.FC<Props> = ({ action, onStartAction }) => {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/60 border border-blue-500/30 p-6 text-white space-y-4 shadow-sm relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Recommended Next Action</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            {action.durationMinutes} Minutes
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-indigo-400" />
            {action.difficulty} Bar
          </span>
        </div>
      </div>

      <div className="space-y-1.5 max-w-2xl">
        <h3 className="text-xl font-extrabold text-white tracking-tight">
          {action.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {action.reason}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span>Targeting:</span>
          <span className="font-semibold text-slate-200">{action.role}</span>
          <span>at</span>
          <span className="font-semibold text-blue-400">{action.company || 'General Tech'}</span>
        </div>

        <button
          onClick={() => onStartAction(action)}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all cursor-pointer flex items-center gap-2"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Recommended Practice</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
