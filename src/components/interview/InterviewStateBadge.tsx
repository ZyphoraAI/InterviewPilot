import React from 'react';
import { Sparkles, Mic, Volume2, CheckCircle2, Clock, Bot } from 'lucide-react';

export type InterviewVisualState =
  | 'ready'
  | 'starting'
  | 'asking'
  | 'listening'
  | 'analyzing'
  | 'reviewing'
  | 'feedback'
  | 'next_question'
  | 'completed';

interface Props {
  state: InterviewVisualState;
  personaTitle?: string;
  isSpeaking?: boolean;
  audioLevel?: number; // 0 - 100
}

export const InterviewStateBadge: React.FC<Props> = ({
  state,
  personaTitle,
  isSpeaking,
  audioLevel = 0
}) => {
  const getBadgeConfig = () => {
    switch (state) {
      case 'starting':
        return {
          label: 'Preparing Interview...',
          color: 'bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] border-[#c7c4d8] dark:border-[#3525cd]/30',
          dot: 'bg-[#3525cd] animate-pulse',
          icon: Sparkles
        };
      case 'asking':
        return {
          label: isSpeaking ? 'Interviewer Speaking' : 'Question Prompt',
          color: 'bg-[#e2dfff] dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] border-[#c7c4d8] dark:border-[#3525cd]/30',
          dot: 'bg-[#3525cd] animate-ping',
          icon: Volume2
        };
      case 'listening':
        return {
          label: 'Listening to Response...',
          color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
          dot: 'bg-emerald-500 animate-pulse',
          icon: Mic
        };
      case 'analyzing':
        return {
          label: 'Analyzing Response Structure...',
          color: 'bg-[#e2dfff] dark:bg-[#3525cd]/20 text-[#3525cd] dark:text-[#c3c0ff] border-[#c7c4d8] dark:border-[#3525cd]/30',
          dot: 'bg-[#3525cd] animate-spin',
          icon: Sparkles
        };
      case 'reviewing':
        return {
          label: 'Review Response',
          color: 'bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] border-[#e5e7eb] dark:border-[#30363d]',
          dot: 'bg-blue-500',
          icon: Bot
        };
      case 'feedback':
        return {
          label: 'Instant Evaluation Debrief',
          color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
          dot: 'bg-emerald-500',
          icon: CheckCircle2
        };
      case 'completed':
        return {
          label: 'Interview Complete',
          color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
          dot: 'bg-emerald-500',
          icon: CheckCircle2
        };
      case 'ready':
      default:
        return {
          label: 'Ready for Answer',
          color: 'bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] border-[#e5e7eb] dark:border-[#30363d]',
          dot: 'bg-slate-400',
          icon: Clock
        };
    }
  };

  const config = getBadgeConfig();
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-3">
      {/* Presence Dot & Pill */}
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 ${config.color}`}
      >
        <span className={`w-2 h-2 rounded-full ${config.dot}`} />
        <Icon className="w-3.5 h-3.5" />
        <span>{config.label}</span>
      </div>

      {personaTitle && (
        <span className="text-xs text-[#596374] dark:text-[#8b949e] hidden sm:inline-block">
          with <strong className="text-[#191c1d] dark:text-white font-medium">{personaTitle}</strong>
        </span>
      )}
    </div>
  );
};
