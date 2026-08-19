import React from 'react';
import { Target, Building2, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { RoleReadinessData, CompanyPrepData } from '../../../types';

interface Props {
  roleReadiness: RoleReadinessData;
  companyPrep: CompanyPrepData;
  onPracticeRoleDrill?: () => void;
  onPracticeCompanyRound?: () => void;
}

export const RoleAndCompanyReadiness: React.FC<Props> = ({
  roleReadiness,
  companyPrep,
  onPracticeRoleDrill,
  onPracticeCompanyRound
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. Target Role Readiness Breakdown */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {roleReadiness.roleName} Readiness
                </h4>
                <p className="text-[11px] text-slate-500">
                  Evaluated against typical industry hiring bars
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                {roleReadiness.overallReadiness}%
              </span>
              <span className="text-[10px] text-slate-400 block">Readiness</span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {roleReadiness.competencies.map((comp) => (
              <div key={comp.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {comp.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400">
                      Target: {comp.targetBar}%
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {comp.score}%
                    </span>
                  </div>
                </div>

                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                  {/* Target Bar Marker */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-slate-400 dark:bg-slate-500 z-10"
                    style={{ left: `${comp.targetBar}%` }}
                  />
                  {/* Score Bar */}
                  <div
                    className={`h-full rounded-full ${
                      comp.score >= comp.targetBar
                        ? 'bg-emerald-500'
                        : comp.score >= comp.targetBar - 10
                        ? 'bg-blue-500'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(5, comp.score))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {onPracticeRoleDrill && (
          <button
            onClick={onPracticeRoleDrill}
            className="w-full py-2.5 px-4 rounded-xl border border-blue-200 dark:border-blue-900/50 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Practice {roleReadiness.roleName} Drill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 2. Target Company Preparation */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {companyPrep.companyName} Preparation
                </h4>
                <p className="text-[11px] text-slate-500">
                  {companyPrep.practicedRounds} of {companyPrep.totalRecommendedRounds} recommended rounds practiced
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                {companyPrep.readinessScore}%
              </span>
              <span className="text-[10px] text-slate-400 block">Company Bar</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Weakest Round for {companyPrep.companyName}:</span>
              <span className="font-bold text-amber-500">{companyPrep.weakestArea}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Focus Evaluation Rubrics:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                System Scalability & Ownership
              </span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
              {companyPrep.recommendedNextPractice}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span>Calibrated using publicly available interview criteria and standard recruiter expectations.</span>
          </div>
        </div>

        {onPracticeCompanyRound && (
          <button
            onClick={onPracticeCompanyRound}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Launch {companyPrep.companyName} Mock Round</span>
          </button>
        )}
      </div>
    </div>
  );
};
