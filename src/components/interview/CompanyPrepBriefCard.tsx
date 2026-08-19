import React from 'react';
import {
  Building2,
  Briefcase,
  Layers,
  Gauge,
  Clock,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  FileCheck,
  Target,
  ArrowRight,
  Zap,
  Info
} from 'lucide-react';
import { CompanyPrepBrief } from '../../types/company';
import { generateCompanyPrepBrief } from '../../data/companyData';

interface Props {
  companyName: string;
  targetRole: string;
  experienceLevel: string;
  interviewType: string;
  difficulty: string;
  industry?: string;
  jobDescription?: string;
  hasResume?: boolean;
  onStartInterview?: () => void;
  onModifySetup?: () => void;
}

export const CompanyPrepBriefCard: React.FC<Props> = ({
  companyName,
  targetRole,
  experienceLevel,
  interviewType,
  difficulty,
  industry,
  jobDescription,
  hasResume = false,
  onStartInterview,
  onModifySetup
}) => {
  const brief: CompanyPrepBrief = generateCompanyPrepBrief({
    companyName,
    targetRole,
    experienceLevel,
    interviewType,
    difficulty,
    industry,
    jobDescription,
    hasResume
  });

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 font-black text-xl">
            {brief.companyName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center gap-1">
                <Target className="w-3.5 h-3.5" />
                Company Prep Brief
              </span>
              {hasResume && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 flex items-center gap-1">
                  <FileCheck className="w-3 h-3" />
                  Resume Context Loaded
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Preparing for {brief.companyName}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {brief.industry} • {brief.targetRole} ({brief.experienceLevel})
            </p>
          </div>
        </div>

        {onModifySetup && (
          <button
            type="button"
            onClick={onModifySetup}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer self-start sm:self-auto underline underline-offset-4"
          >
            Edit Parameters
          </button>
        )}
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <Briefcase className="w-3 h-3 text-blue-500" /> Target Role
          </span>
          <p className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate">
            {brief.targetRole}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <Layers className="w-3 h-3 text-indigo-500" /> Round Domain
          </span>
          <p className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate">
            {brief.interviewType}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <Gauge className="w-3 h-3 text-amber-500" /> Target Bar
          </span>
          <p className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate">
            {brief.difficulty} Level
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-emerald-500" /> Duration
          </span>
          <p className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate">
            {brief.estimatedDuration}
          </p>
        </div>
      </div>

      {/* Behavioral & Cultural Expectation Summary */}
      <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/50 space-y-2">
        <h3 className="font-extrabold text-xs text-blue-900 dark:text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          Company Hiring Culture & Values Focus
        </h3>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
          {brief.cultureHighlights}
        </p>
      </div>

      {/* Focus Areas & Key Competencies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Key Skills */}
        <div className="space-y-2">
          <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            Key Evaluated Competencies
          </h4>
          <div className="space-y-1.5">
            {brief.keySkills.map((sk) => (
              <div key={sk} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{sk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Preparation Focus Topics */}
        <div className="space-y-2">
          <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-indigo-500" />
            Priority Practice Topics
          </h4>
          <div className="space-y-1.5">
            {brief.focusAreas.map((fa) => (
              <div key={fa} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>{fa}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Public Information Disclaimer */}
      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <span>{brief.disclaimer}</span>
      </div>

      {/* CTA Button */}
      {onStartInterview && (
        <button
          type="button"
          onClick={onStartInterview}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-blue-500/25 transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Launch {brief.companyName} Mock Interview Engine</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
