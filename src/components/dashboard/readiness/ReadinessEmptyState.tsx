import React from 'react';
import { Play, FileText, Sparkles, ArrowRight, Zap, Target, BookOpen, CheckCircle2 } from 'lucide-react';

interface Props {
  onStartInterview: () => void;
  onExplorePractice: () => void;
  onUploadResume?: () => void;
}

export const ReadinessEmptyState: React.FC<Props> = ({
  onStartInterview,
  onExplorePractice,
  onUploadResume
}) => {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] p-8 sm:p-12 shadow-xs text-center space-y-8 max-w-4xl mx-auto animate-fade-in">
      {/* Top Welcome Title */}
      <div className="space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Personalized Coaching Profile</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Welcome to InterviewPilot
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Let's run your first interview and build your personalized coaching profile. We'll analyze your answers against company rubrics and tailor daily drills to your weaknesses.
        </p>
      </div>

      {/* Primary & Secondary CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={onStartInterview}
          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Start Your First Interview</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onExplorePractice}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Explore Practice Modes</span>
        </button>
      </div>

      {/* 4-Stage Continuous Learning Loop */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-6">
          How InterviewPilot Elevates Your Readiness
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-left">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center">
              1
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Mock Interview</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Practice speaking or coding in realistic simulated rounds calibrated to target companies.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center">
              2
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">AI Analysis</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Deep telemetry on STAR structure, technical depth, filler words, and recruiter rubrics.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center">
              3
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Personalized Coaching</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Custom 5-day curriculums and high-yield drills focused on your primary gaps.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center">
              4
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Measurable Improvement</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Watch your readiness score climb as you refine your delivery and master complex questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
