import React from 'react';
import {
  MessageSquare,
  Cpu,
  Users,
  Lightbulb,
  Code2,
  Award,
  Target,
  FileText,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { CompetencyScoreItem } from '../../../types';

interface Props {
  skills: CompetencyScoreItem[];
}

export const SkillMapSection: React.FC<Props> = ({ skills }) => {
  const getStatusIcon = (status: 'Strong' | 'Developing' | 'Needs Practice') => {
    switch (status) {
      case 'Strong':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />;
      case 'Developing':
        return <AlertCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />;
      case 'Needs Practice':
        return <HelpCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
    }
  };

  const getStatusBadge = (status: 'Strong' | 'Developing' | 'Needs Practice') => {
    switch (status) {
      case 'Strong':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            {getStatusIcon(status)}
            <span>Strong Bar</span>
          </span>
        );
      case 'Developing':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            {getStatusIcon(status)}
            <span>Developing</span>
          </span>
        );
      case 'Needs Practice':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            {getStatusIcon(status)}
            <span>Needs Practice</span>
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Comprehensive Skill Map
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Targeted matrix evaluating readiness across conversational, architectural, and algorithmic requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.key}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {skill.category}
              </span>
              {getStatusBadge(skill.status)}
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-[11px] text-slate-500">Readiness Score</span>
                <span className="font-extrabold text-slate-900 dark:text-white">
                  {skill.score} / 100
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    skill.score >= 85
                      ? 'bg-emerald-500'
                      : skill.score >= 70
                      ? 'bg-blue-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(5, skill.score))}%` }}
                />
              </div>
            </div>

            <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2">
              {skill.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
