import React from 'react';
import { Play, FileText, User, Sparkles, ArrowRight, ShieldCheck, Zap, Code2 } from 'lucide-react';

interface Props {
  onStartInterview: () => void;
  onStartCoding: () => void;
  onUploadResume: () => void;
  onEditProfile: () => void;
}

export const ReadinessEmptyState: React.FC<Props> = ({
  onStartInterview,
  onStartCoding,
  onUploadResume,
  onEditProfile
}) => {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm text-center space-y-8 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="space-y-3 max-w-xl mx-auto">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <Sparkles className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          Welcome to Your Interview Readiness Command Center
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          InterviewPilot calculates your readiness score, identifies your top strengths, and pinpoints improvement opportunities using real performance data from your practice sessions.
        </p>
      </div>

      {/* 3 Step Onboarding Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        {/* Step 1: Start Interview */}
        <div
          onClick={onStartInterview}
          className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer space-y-3 group"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Play className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              1. Take First Mock Interview
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Start with an adaptive Behavioral, Technical, or System Design round.
            </p>
          </div>
        </div>

        {/* Step 2: Live Code Round */}
        <div
          onClick={onStartCoding}
          className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer space-y-3 group"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-colors">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              2. Practice Live Coding
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Test algorithm execution and data structures in a live interactive sandbox.
            </p>
          </div>
        </div>

        {/* Step 3: Resume Alignment */}
        <div
          onClick={onUploadResume}
          className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 transition-all cursor-pointer space-y-3 group"
        >
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              3. Upload Target Resume
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Scan ATS keyword matches and generate questions around your actual past projects.
            </p>
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="pt-2">
        <button
          onClick={onStartInterview}
          className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Launch Your First Interview Round</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
