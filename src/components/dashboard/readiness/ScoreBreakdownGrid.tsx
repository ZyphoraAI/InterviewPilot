import React from 'react';
import {
  Cpu,
  Lightbulb,
  MessageSquare,
  Users,
  Award,
  Target,
  Code2,
  FileText,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import { CompetencyScoreItem } from '../../../types';

interface Props {
  breakdown: CompetencyScoreItem[];
  onSelectCategory?: (category: CompetencyScoreItem) => void;
}

export const ScoreBreakdownGrid: React.FC<Props> = ({ breakdown, onSelectCategory }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-blue-500" />;
      case 'Lightbulb':
        return <Lightbulb className="w-4 h-4 text-amber-500" />;
      case 'MessageSquare':
        return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      case 'Users':
        return <Users className="w-4 h-4 text-emerald-500" />;
      case 'Award':
        return <Award className="w-4 h-4 text-purple-500" />;
      case 'Target':
        return <Target className="w-4 h-4 text-rose-500" />;
      case 'Code2':
        return <Code2 className="w-4 h-4 text-cyan-500" />;
      case 'FileText':
        return <FileText className="w-4 h-4 text-teal-500" />;
      default:
        return <Award className="w-4 h-4 text-blue-500" />;
    }
  };

  const getStatusBadge = (status: 'Strong' | 'Developing' | 'Needs Practice') => {
    switch (status) {
      case 'Strong':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            Strong
          </span>
        );
      case 'Developing':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            Developing
          </span>
        );
      case 'Needs Practice':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            Needs Practice
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Competency Score Breakdown
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real performance telemetry evaluated across STAR structure, technical depth, and coding rounds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {breakdown.map((item) => (
          <div
            key={item.key}
            onClick={() => onSelectCategory && onSelectCategory(item)}
            className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all shadow-sm space-y-3 cursor-pointer group"
          >
            {/* Top Row: Icon + Category + Status */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 transition-colors">
                  {getIcon(item.icon)}
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                  {item.category}
                </span>
              </div>
              {getStatusBadge(item.status)}
            </div>

            {/* Middle Row: Big Score + Trend */}
            <div className="flex items-baseline justify-between pt-1">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {item.score}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">/ 100</span>
              </div>

              <div className="flex items-center gap-0.5 text-xs font-semibold">
                {item.trend > 0 ? (
                  <span className="text-emerald-500 flex items-center gap-0.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+{item.trend}%</span>
                  </span>
                ) : item.trend < 0 ? (
                  <span className="text-rose-500 flex items-center gap-0.5">
                    <TrendingDown className="w-3.5 h-3.5" />
                    <span>{item.trend}%</span>
                  </span>
                ) : (
                  <span className="text-slate-400 flex items-center gap-0.5">
                    <Minus className="w-3.5 h-3.5" />
                    <span>Steady</span>
                  </span>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  item.score >= 85
                    ? 'bg-emerald-500'
                    : item.score >= 70
                    ? 'bg-blue-500'
                    : 'bg-amber-500'
                }`}
                style={{ width: `${Math.min(100, Math.max(5, item.score))}%` }}
              />
            </div>

            {/* Bottom: Contextual Explanation */}
            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
