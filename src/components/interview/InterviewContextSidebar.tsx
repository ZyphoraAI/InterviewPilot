import React from 'react';
import {
  Clock,
  Building2,
  Briefcase,
  Layers,
  Sparkles,
  TrendingUp,
  Maximize2,
  Minimize2,
  ChevronRight,
  HelpCircle,
  Command
} from 'lucide-react';
import { InterviewSetupConfig, AdaptivePerformanceModel } from '../../types';

interface Props {
  config: InterviewSetupConfig;
  currentQuestionIndex: number;
  totalQuestions: number;
  elapsedSeconds: number;
  remainingSeconds: number;
  performanceModel: AdaptivePerformanceModel;
  currentPhase: string;
  adaptiveReason?: string;
  isFocusMode: boolean;
  onToggleFocusMode: () => void;
  formatTime: (secs: number) => string;
}

export const InterviewContextSidebar: React.FC<Props> = ({
  config,
  currentQuestionIndex,
  totalQuestions,
  elapsedSeconds,
  remainingSeconds,
  performanceModel,
  currentPhase,
  adaptiveReason,
  isFocusMode,
  onToggleFocusMode,
  formatTime
}) => {
  const progressPercent = Math.min(100, Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100));

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-4">
      {/* Session Progress Card */}
      <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
            Interview Progress
          </span>
          <button
            onClick={onToggleFocusMode}
            className="p-1.5 rounded-lg text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-medium"
            title={isFocusMode ? "Exit Focus Mode (Esc)" : "Enter Focus Mode"}
          >
            {isFocusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFocusMode ? "Exit Focus" : "Focus Mode"}</span>
          </button>
        </div>

        {/* Progress Bar & Question Step Counter */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#3525cd] dark:text-[#c3c0ff]">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-[#596374] dark:text-[#8b949e] font-mono text-[11px]">
              {progressPercent}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#edeeef] dark:bg-[#21262d] overflow-hidden">
            <div
              className="h-full bg-[#3525cd] dark:bg-[#c3c0ff] transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Session Timer Breakdown */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#e5e7eb] dark:border-[#30363d] text-xs">
          <div className="p-2.5 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d]">
            <span className="text-[10px] text-[#596374] dark:text-[#8b949e] block">Elapsed Time</span>
            <span className="font-mono font-bold text-[#191c1d] dark:text-white">
              {formatTime(elapsedSeconds)}
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d]">
            <span className="text-[10px] text-[#596374] dark:text-[#8b949e] block">Est. Remaining</span>
            <span className="font-mono font-bold text-[#191c1d] dark:text-white">
              {formatTime(remainingSeconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Target Calibration Card */}
      <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-4 sm:p-5 space-y-3 shadow-2xs text-xs">
        <span className="text-xs font-bold text-[#191c1d] dark:text-white uppercase tracking-wider block">
          Target Calibration
        </span>

        <div className="space-y-2">
          <div className="flex items-start gap-2 text-[#464555] dark:text-[#8b949e]">
            <Building2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            <div>
              <span className="text-[10px] text-[#596374] dark:text-[#8b949e] block">Company Bar</span>
              <span className="font-semibold text-[#191c1d] dark:text-white">{config.company}</span>
            </div>
          </div>

          <div className="flex items-start gap-2 text-[#464555] dark:text-[#8b949e]">
            <Briefcase className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            <div>
              <span className="text-[10px] text-[#596374] dark:text-[#8b949e] block">Target Role</span>
              <span className="font-semibold text-[#191c1d] dark:text-white">
                {config.role} ({config.experienceLevel})
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2 text-[#464555] dark:text-[#8b949e]">
            <Layers className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3525cd] dark:text-[#c3c0ff]" />
            <div>
              <span className="text-[10px] text-[#596374] dark:text-[#8b949e] block">Round & Difficulty</span>
              <span className="font-semibold text-[#191c1d] dark:text-white">
                {config.type} Round • {config.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Phase Pill */}
        <div className="pt-2 border-t border-[#e5e7eb] dark:border-[#30363d] flex items-center justify-between">
          <span className="text-[11px] text-[#596374] dark:text-[#8b949e]">Current Phase:</span>
          <span className="px-2 py-0.5 rounded-full bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] text-[11px] font-semibold">
            {currentPhase}
          </span>
        </div>
      </div>

      {/* Adaptive Trajectory Card */}
      {adaptiveReason && (
        <div className="rounded-xl bg-[#e2dfff]/30 dark:bg-[#3525cd]/15 border border-[#c7c4d8] dark:border-[#3525cd]/30 p-3.5 space-y-1 text-xs shadow-2xs">
          <div className="flex items-center gap-1.5 font-bold text-[#3525cd] dark:text-[#c3c0ff]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Adaptive Trajectory</span>
          </div>
          <p className="text-[#464555] dark:text-[#8b949e] leading-relaxed text-[11px]">
            {adaptiveReason}
          </p>
        </div>
      )}

      {/* Keyboard Shortcuts Helper */}
      <div className="p-3 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] text-[11px] text-[#596374] dark:text-[#8b949e] space-y-1">
        <div className="font-semibold text-[#191c1d] dark:text-white flex items-center gap-1">
          <Command className="w-3 h-3 text-[#3525cd]" />
          <span>Keyboard Shortcuts</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Submit Answer</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#21262d] border border-[#e5e7eb] dark:border-[#30363d] text-[10px] font-mono">
            ⌘ + Enter
          </kbd>
        </div>
        <div className="flex items-center justify-between">
          <span>Toggle Focus Mode</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#21262d] border border-[#e5e7eb] dark:border-[#30363d] text-[10px] font-mono">
            Esc
          </kbd>
        </div>
      </div>
    </aside>
  );
};
