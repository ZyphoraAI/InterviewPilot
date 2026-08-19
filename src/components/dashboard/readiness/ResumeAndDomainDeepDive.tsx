import React from 'react';
import {
  FileText,
  Code2,
  Users,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  UploadCloud,
  Zap
} from 'lucide-react';
import {
  ResumeAlignmentData,
  CodingIntelligenceMetrics,
  BehavioralIntelligenceMetrics
} from '../../../types';

interface Props {
  resumeAlignment: ResumeAlignmentData;
  codingMetrics: CodingIntelligenceMetrics;
  behavioralMetrics: BehavioralIntelligenceMetrics;
  onUploadResume: () => void;
  onStartCodingRound: () => void;
  onStartBehavioralRound: () => void;
}

export const ResumeAndDomainDeepDive: React.FC<Props> = ({
  resumeAlignment,
  codingMetrics,
  behavioralMetrics,
  onUploadResume,
  onStartCodingRound,
  onStartBehavioralRound
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* 1. Resume Interview Alignment */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Resume Alignment
              </span>
            </div>
            {resumeAlignment.hasResume && (
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded">
                {resumeAlignment.overallScore}% ATS
              </span>
            )}
          </div>

          {!resumeAlignment.hasResume ? (
            <div className="text-center py-4 space-y-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload your resume to personalize interview questions and track project coverage.
              </p>
              <button
                onClick={onUploadResume}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload Resume</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 block truncate">
                Active: {resumeAlignment.resumeFileName}
              </span>
              <div className="space-y-1.5">
                {resumeAlignment.areas.map((area) => (
                  <div
                    key={area.name}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="space-y-0.5">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 block text-[11px]">
                        {area.name}
                      </span>
                      <p className="text-[10px] text-slate-500 line-clamp-1">
                        {area.detail}
                      </p>
                    </div>
                    {area.practiced ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {resumeAlignment.hasResume && (
          <button
            onClick={onUploadResume}
            className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
          >
            Manage Resumes
          </button>
        )}
      </div>

      {/* 2. Coding & Technical Execution */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Coding Intelligence
              </span>
            </div>
            {codingMetrics.hasCodingSessions && (
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                {codingMetrics.readinessScore}% Bar
              </span>
            )}
          </div>

          {!codingMetrics.hasCodingSessions ? (
            <div className="text-center py-4 space-y-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No coding interviews completed yet. Practice live algorithmic problem-solving with sandbox execution.
              </p>
              <button
                onClick={onStartCodingRound}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Start Live Coding</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">Solved</span>
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {codingMetrics.problemsSolved}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">Avg Time</span>
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {codingMetrics.avgDurationMinutes}m
                  </span>
                </div>
              </div>

              <div className="space-y-1 pt-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Strongest:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">{codingMetrics.strongestTopic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Needs Practice:</span>
                  <span className="font-semibold text-amber-500">{codingMetrics.weakestTopic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Highest Bar:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{codingMetrics.highestDifficulty}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {codingMetrics.hasCodingSessions && (
          <button
            onClick={onStartCodingRound}
            className="w-full py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Practice Next Algorithm</span>
          </button>
        )}
      </div>

      {/* 3. Behavioral STAR Calibration */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Behavioral STAR
              </span>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              {behavioralMetrics.starCoverageScore}% STAR
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-500">Quantified Impact Metrics</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{behavioralMetrics.metricsQuantifiedScore}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${behavioralMetrics.metricsQuantifiedScore}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-500">Conciseness & Pacing</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{behavioralMetrics.concisenessScore}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{ width: `${behavioralMetrics.concisenessScore}%` }}
                />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              <span className="font-semibold text-slate-800 dark:text-slate-200 block mb-0.5">Top Observation:</span>
              {behavioralMetrics.recentObservation}
            </div>
          </div>
        </div>

        <button
          onClick={onStartBehavioralRound}
          className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Practice STAR Behavioral</span>
        </button>
      </div>
    </div>
  );
};
