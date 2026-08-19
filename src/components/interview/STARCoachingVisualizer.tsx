import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Target,
  ChevronRight,
  Info
} from 'lucide-react';
import { AnswerDetailedAnalysis } from '../../types';

interface Props {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  recruiterExpectation?: string;
  modelAnswer?: string;
  detailedAnalysis?: AnswerDetailedAnalysis;
  isBehavioral?: boolean;
  questionNumber: number;
  onProceed: () => void;
  isLastQuestion?: boolean;
}

export const STARCoachingVisualizer: React.FC<Props> = ({
  score,
  feedback,
  strengths,
  improvements,
  recruiterExpectation,
  modelAnswer,
  detailedAnalysis,
  isBehavioral = true,
  questionNumber,
  onProceed,
  isLastQuestion
}) => {
  // Analyze STAR presence from detailed analysis or fallback heuristics
  const starSignals = {
    s: detailedAnalysis?.structureScore ? detailedAnalysis.structureScore >= 70 : true,
    t: detailedAnalysis?.clarityScore ? detailedAnalysis.clarityScore >= 70 : true,
    a: detailedAnalysis?.depthScore ? detailedAnalysis.depthScore >= 75 : score >= 75,
    r: detailedAnalysis?.impactScore ? detailedAnalysis.impactScore >= 75 : score >= 80
  };

  const starItems = [
    {
      key: 'S',
      title: 'Situation',
      desc: 'Context & Background',
      passed: starSignals.s
    },
    {
      key: 'T',
      title: 'Task',
      desc: 'Specific Goal / Problem',
      passed: starSignals.t
    },
    {
      key: 'A',
      title: 'Action',
      desc: 'Key Steps You Drove',
      passed: starSignals.a
    },
    {
      key: 'R',
      title: 'Result',
      desc: 'Measurable Outcome & Impact',
      passed: starSignals.r
    }
  ];

  return (
    <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 sm:p-8 space-y-6 shadow-md animate-fade-in transition-all">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e7eb] dark:border-[#30363d]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#596374] dark:text-[#8b949e]">
                Instant Feedback
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] font-semibold">
                Question {questionNumber}
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#191c1d] dark:text-white tracking-tight">
              AI Coach Performance Breakdown
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="px-4 py-2 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] text-center min-w-[100px]">
            <span className="text-[10px] text-[#596374] dark:text-[#8b949e] font-bold uppercase tracking-wider block">
              Calibrated Score
            </span>
            <span
              className={`text-2xl font-extrabold ${
                score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : score >= 65 ? 'text-[#3525cd] dark:text-[#c3c0ff]' : 'text-amber-500'
              }`}
            >
              {score}
              <span className="text-xs text-[#596374] dark:text-[#8b949e] font-normal">/100</span>
            </span>
          </div>
        </div>
      </div>

      {/* STAR Framework Visualizer (for behavioral/mixed) */}
      {isBehavioral && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#596374] dark:text-[#8b949e]">
            <span>STAR Method Calibration</span>
            <span className="text-[11px] font-normal">
              {starItems.filter((i) => i.passed).length}/4 Components Validated
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {starItems.map((item) => (
              <div
                key={item.key}
                className={`p-3 rounded-lg border text-left transition-all ${
                  item.passed
                    ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/25 text-emerald-800 dark:text-emerald-300'
                    : 'bg-amber-500/5 dark:bg-amber-500/10 border-amber-500/25 text-amber-800 dark:text-amber-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-extrabold">{item.key}</span>
                  {item.passed ? (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ Present</span>
                  ) : (
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">! Needs Focus</span>
                  )}
                </div>
                <div className="text-xs font-semibold">{item.title}</div>
                <div className="text-[10px] text-[#596374] dark:text-[#8b949e] mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Feedback Debrief */}
      <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] text-xs sm:text-sm text-[#191c1d] dark:text-[#f0f6fc] leading-relaxed">
        <strong className="text-[#3525cd] dark:text-[#c3c0ff] block font-semibold mb-1">
          Interviewer Assessment:
        </strong>
        "{feedback}"
      </div>

      {/* Strengths & Improvement Suggestions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-2">
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 uppercase tracking-wide">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Key Strengths
          </span>
          <ul className="space-y-1.5 text-xs text-[#191c1d] dark:text-[#f0f6fc]">
            {strengths && strengths.length > 0 ? (
              strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{str}</span>
                </li>
              ))
            ) : (
              <li className="text-[#596374] dark:text-[#8b949e]">Good structural delivery</li>
            )}
          </ul>
        </div>

        <div className="p-4 rounded-lg bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 space-y-2">
          <span className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            Areas for Polish
          </span>
          <ul className="space-y-1.5 text-xs text-[#191c1d] dark:text-[#f0f6fc]">
            {improvements && improvements.length > 0 ? (
              improvements.map((imp, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                  <span>{imp}</span>
                </li>
              ))
            ) : (
              <li className="text-[#596374] dark:text-[#8b949e]">Quantify concrete metrics in outcome</li>
            )}
          </ul>
        </div>
      </div>

      {/* Recruiter Expectation / Model Insight */}
      {recruiterExpectation && (
        <div className="p-3.5 rounded-lg bg-[#e2dfff]/30 dark:bg-[#3525cd]/10 border border-[#c7c4d8] dark:border-[#3525cd]/25 text-xs text-[#191c1d] dark:text-[#c3c0ff] space-y-1">
          <span className="font-bold flex items-center gap-1.5 text-[#3525cd] dark:text-[#c3c0ff]">
            <Target className="w-3.5 h-3.5" />
            Hiring Manager Bar Expectation:
          </span>
          <p className="text-[#464555] dark:text-[#8b949e] leading-relaxed">{recruiterExpectation}</p>
        </div>
      )}

      {/* Action CTA */}
      <div className="pt-2 flex items-center justify-end">
        <button
          onClick={onProceed}
          className="btn-stitch-primary px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          <span>{isLastQuestion ? 'Complete Interview & View Scorecard' : 'Proceed to Next Question'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
