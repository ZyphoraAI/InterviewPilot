import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Award,
  BarChart2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BookOpen,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Zap,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Volume2,
  Mic,
  Activity,
  Gauge,
  Calendar,
  Layers,
  Target,
  Copy,
  Printer,
  FileCheck,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  UserCheck,
  TrendingDown,
  Play,
  Share2
} from 'lucide-react';
import {
  ComprehensiveReport,
  InterviewMessage,
  InterviewSetupConfig,
  InterviewType,
  ScoreCategory,
  VoiceMetrics,
  TrainingDayPlan,
  TargetedPracticeOption
} from '../../types';
import { useAuth } from '../../context/AuthContext';

interface Props {
  config: InterviewSetupConfig;
  report: ComprehensiveReport;
  transcript: InterviewMessage[];
  onRestart: () => void;
  onDone: () => void;
  onPracticeWeakness?: (weakness: string, practiceType?: InterviewType, topic?: string) => void;
}

// Helper: Custom hook for animating numbers smoothly once
const useAnimatedNumber = (targetValue: number, duration: number = 900) => {
  const [currentValue, setCurrentValue] = useState<number>(0);
  const animatedRef = useRef<boolean>(false);

  useEffect(() => {
    // Check for reduced motion preference
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrentValue(targetValue);
      return;
    }

    if (animatedRef.current) {
      setCurrentValue(targetValue);
      return;
    }

    animatedRef.current = true;
    let startTimestamp: number | null = null;
    const startValue = 0;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      const val = Math.round(startValue + (targetValue - startValue) * easedProgress);
      setCurrentValue(val);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [targetValue, duration]);

  return currentValue;
};

// Circular Score Radial Gauge Component
const ScoreRadialGauge: React.FC<{ score: number }> = ({ score }) => {
  const animatedScore = useAnimatedNumber(score, 950);
  const radius = 64;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (val: number) => {
    if (val >= 88) return { text: 'text-emerald-500', stroke: '#10b981', bg: 'text-emerald-500/10' };
    if (val >= 75) return { text: 'text-blue-500', stroke: '#3b82f6', bg: 'text-blue-500/10' };
    if (val >= 60) return { text: 'text-amber-500', stroke: '#f59e0b', bg: 'text-amber-500/10' };
    return { text: 'text-rose-500', stroke: '#ef4444', bg: 'text-rose-500/10' };
  };

  const scoreTheme = getScoreColor(score);

  return (
    <div className="relative flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg] drop-shadow-sm">
        {/* Background track */}
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          className="text-slate-200 dark:text-slate-800"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Animated score stroke */}
        <circle
          stroke={scoreTheme.stroke}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.8s ease-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${scoreTheme.text}`}>
          {animatedScore}
        </span>
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          / 100
        </span>
      </div>
    </div>
  );
};

export const InterviewReportView: React.FC<Props> = ({
  config,
  report,
  transcript,
  onRestart,
  onDone,
  onPracticeWeakness
}) => {
  const { sessions } = useAuth();
  const [expandedQuestionIdx, setExpandedQuestionIdx] = useState<number | null>(0);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Compute Historical Comparison using real sessions stored in AuthContext
  const historyComparison = useMemo(() => {
    // Find the previous completed session (excluding the current one if already added or looking at prior)
    const priorSessions = sessions.filter(
      (s) => s.status === 'completed' && s.overallScore !== undefined && s.overallScore > 0
    );

    if (priorSessions.length < 2) {
      return null;
    }

    // Previous session before the latest
    const previous = priorSessions[1];
    if (!previous || previous.overallScore === undefined) return null;

    const diff = report.overallScore - previous.overallScore;
    return {
      previousScore: previous.overallScore,
      currentScore: report.overallScore,
      diff,
      isPositive: diff >= 0
    };
  }, [sessions, report.overallScore]);

  // Priority badge styling
  const getPriorityBadge = (p: 'High' | 'Medium' | 'Low') => {
    if (p === 'High') return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
    if (p === 'Medium') return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
  };

  // Pace badge styling
  const getPaceBadge = (pace?: string) => {
    if (pace === 'Good') return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    if (pace === 'Fast') return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
  };

  // Copy structured scorecard summary
  const handleCopySummary = () => {
    const summaryText = `InterviewPilot AI Coaching Scorecard
Role: ${config.role} (${config.company || 'Tier-1 Bar'}) • ${config.type}
Overall Score: ${report.overallScore}/100

AI Coach Summary:
"${report.summaryFeedback}"

Top Strengths:
${report.recommendations?.strongSkills?.map((s) => `• ${s}`).join('\n') || `• ${report.strongestSkill || 'Structured communication'}`}

Key Areas to Improve:
${report.recommendations?.weakSkills?.map((w) => `• ${w}`).join('\n') || `• ${report.weakestSkill || 'Quantifying business metrics'}`}

Target Next Step:
${report.mostImportantImprovement || 'Focus on measurable outcomes in STAR responses.'}`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 3000);
  };

  // Primary Weakness detection for 1-click CTA
  const primaryWeakness = useMemo(() => {
    if (report.weakestSkill) return report.weakestSkill;
    if (report.recommendations?.weakSkills?.[0]) return report.recommendations.weakSkills[0];
    if (report.recommendations?.improvementPriority?.[0]?.topic) return report.recommendations.improvementPriority[0].topic;
    return 'STAR Behavioral Structure & Metrics';
  }, [report]);

  // Primary Strength detection
  const primaryStrength = useMemo(() => {
    if (report.strongestSkill) return report.strongestSkill;
    if (report.recommendations?.strongSkills?.[0]) return report.recommendations.strongSkills[0];
    return 'Structured Technical Communication';
  }, [report]);

  // Extract core metrics list
  const coreCompetencies = useMemo(() => {
    const radar = report.radarScores || ({} as any);
    const metrics: { label: string; score: number }[] = [];

    if (radar.communication !== undefined) metrics.push({ label: 'Communication', score: radar.communication });
    if (radar.technicalAccuracy !== undefined) metrics.push({ label: 'Technical Depth', score: radar.technicalAccuracy });
    if (radar.problemSolving !== undefined) metrics.push({ label: 'Problem Solving', score: radar.problemSolving });
    if (radar.clarity !== undefined) metrics.push({ label: 'Clarity & Structure', score: radar.clarity });
    if (radar.confidence !== undefined) metrics.push({ label: 'Confidence', score: radar.confidence });
    if (radar.starMethod !== undefined) metrics.push({ label: 'STAR Framework', score: radar.starMethod });
    if (radar.leadership !== undefined) metrics.push({ label: 'Leadership Impact', score: radar.leadership });
    if (radar.criticalThinking !== undefined) metrics.push({ label: 'Critical Reasoning', score: radar.criticalThinking });
    if (radar.timeManagement !== undefined) metrics.push({ label: 'Pacing & Time', score: radar.timeManagement });

    // Fallback if radar is empty
    if (metrics.length === 0 && report.categoryScores?.length > 0) {
      return report.categoryScores.map((c) => ({ label: c.category, score: c.score }));
    }

    return metrics;
  }, [report]);

  const voice = report.voiceMetrics;
  const trainingPlan = report.trainingPlan;
  const targetedPractice = report.targetedPractice;

  // Handle launching practice for a weakness
  const handleLaunchPractice = (weakness: string, practiceType?: InterviewType, topic?: string) => {
    if (onPracticeWeakness) {
      onPracticeWeakness(weakness, practiceType, topic);
    } else {
      onRestart();
    }
  };

  // Check if STAR analysis is available in any question
  const hasAnyStarAnalysis = useMemo(() => {
    return transcript.some((m) => Boolean(m.detailedAnalysis?.star || (m.detailedAnalysis as any)?.starBreakdown));
  }, [transcript]);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER & CONTEXT BAR */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Interview Complete</span>
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {config.type} Round
            </span>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {config.difficulty} Difficulty
            </span>
            {config.mode === 'voice' && (
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center gap-1">
                <Mic className="w-3 h-3" /> Voice Mode
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Interview Results & Coaching Plan
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Targeting <strong className="text-slate-900 dark:text-white">{config.role}</strong> at{' '}
            <strong className="text-slate-900 dark:text-white">{config.company || 'Tier-1 Tech'}</strong>
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-2xs transition-colors"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? 'Copied Scorecard' : 'Copy Scorecard'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-2xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. HERO RESULTS AREA & SCORE VISUALIZATION */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left / Center: Score Radial Gauge */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d]">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Overall Calibrated Score
            </span>
            <ScoreRadialGauge score={report.overallScore} />

            <div className="mt-4 flex flex-col items-center gap-1">
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                  report.overallScore >= 85
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                    : report.overallScore >= 70
                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                }`}
              >
                {report.overallScore >= 88
                  ? 'Strong Hire Bar'
                  : report.overallScore >= 75
                  ? 'Competitive Performance'
                  : 'Needs Structured Polish'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Calibrated against {config.company || 'industry'} standards
              </span>
            </div>

            {/* Historical Progress Comparison if available */}
            {historyComparison ? (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#30363d] w-full flex items-center justify-around text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Previous</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{historyComparison.previousScore}</span>
                </div>
                <div className="h-6 w-px bg-slate-200 dark:bg-[#30363d]" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Current</span>
                  <span className="font-bold text-slate-900 dark:text-white">{historyComparison.currentScore}</span>
                </div>
                <div className="h-6 w-px bg-slate-200 dark:bg-[#30363d]" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Change</span>
                  <span
                    className={`font-bold flex items-center gap-0.5 ${
                      historyComparison.isPositive ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {historyComparison.isPositive ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {historyComparison.diff > 0 ? `+${historyComparison.diff}` : historyComparison.diff}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#30363d] w-full text-center">
                <span className="text-[11px] text-slate-400 italic">
                  Complete another interview to track your score trend.
                </span>
              </div>
            )}
          </div>

          {/* Right: Key Performance Highlights & Assessment */}
          <div className="lg:col-span-8 space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <Sparkles className="w-4 h-4" />
                <span>Executive Assessment Summary</span>
              </div>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                "{report.summaryFeedback}"
              </p>
            </div>

            {/* Quick 3-card summary overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  Top Demonstrated Skill
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                  {primaryStrength}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  High-Priority Gap
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                  {primaryWeakness}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-1">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                  Target Next Step
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                  {report.mostImportantImprovement || 'Practice 5-Day Curriculum'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. SIGNATURE FEATURE: YOUR AI COACH'S TAKE */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-indigo-900/20 via-slate-900 to-slate-950 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 text-white shadow-md space-y-5 relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Direct Debrief
              </span>
              <span className="text-xs text-slate-400 font-mono">Personalized AI Coach</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Your AI Coach's Take
            </h2>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-5 rounded-xl border border-slate-800">
          <p>
            <strong className="text-indigo-300">You've got strong foundational instincts.</strong>{' '}
            {report.strongestSkill
              ? `You particularly excelled at ${report.strongestSkill.toLowerCase()}, which showed solid preparation.`
              : 'Your responses demonstrated clear structural organization and logical flow.'}
          </p>
          <p>
            <strong className="text-amber-300">Your biggest opportunity is {primaryWeakness.toLowerCase()}.</strong>{' '}
            {report.mostImportantImprovement ||
              'When interviewers ask for project outcomes or system choices, lead with concrete measurable impact rather than generalized descriptions.'}
          </p>
          <p className="text-slate-300 italic pt-1 border-t border-slate-800/80">
            "For your next practice session, focus specifically on delivering crisp 90-second answers with exact metrics. We've built a tailored practice flow for you below."
          </p>
        </div>

        {/* Quick Launch CTA from Coach */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-indigo-200">
            <Target className="w-4 h-4 text-indigo-400" />
            <span>Targeted drill ready: <strong>{primaryWeakness}</strong></span>
          </div>
          <button
            type="button"
            onClick={() => handleLaunchPractice(primaryWeakness, config.type)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 cursor-pointer transition-all"
          >
            <span>Practice Your Weakness Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. PERFORMANCE BREAKDOWN (CORE COMPETENCIES) */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#30363d]">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-500" />
              Core Competencies Breakdown
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Multi-dimensional evaluation against the hiring bar for {config.role} at {config.company || 'Tier-1 Tech'}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreCompetencies.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 dark:text-slate-200">{metric.label}</span>
                <span
                  className={
                    metric.score >= 85
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : metric.score >= 70
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }
                >
                  {metric.score} / 100
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ease-out ${
                    metric.score >= 85 ? 'bg-emerald-500' : metric.score >= 70 ? 'bg-blue-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${metric.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. STRENGTHS ("WHAT YOU DID WELL") & IMPROVEMENTS ("WHAT TO IMPROVE") */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WHAT YOU DID WELL */}
        <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-[#30363d]">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  What You Did Well
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Validated strengths from interview answers</span>
              </div>
            </div>

            <div className="space-y-3">
              {(report.recommendations?.strongSkills || [primaryStrength]).map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {skill}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 pl-5.5 leading-relaxed">
                    You demonstrated clarity and sound engineering reasoning, avoiding over-complicated jargon.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            ✓ Continue leveraging these strong communication anchors in upcoming rounds.
          </div>
        </div>

        {/* WHAT TO IMPROVE (HIGHLY PROMINENT) */}
        <div className="bg-white dark:bg-[#161b22] border border-amber-500/30 dark:border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-[#30363d]">
              <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  What To Improve
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">High-leverage gaps that affected your score</span>
              </div>
            </div>

            <div className="space-y-3">
              {(report.recommendations?.weakSkills || [primaryWeakness]).map((weakness, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {weakness}
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      Action Required
                    </span>
                  </div>

                  <div className="text-[11px] space-y-1 pl-5.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p>
                      <strong className="text-slate-700 dark:text-slate-200">Why it matters:</strong> Without measurable outcomes, interviewers cannot calibrate your individual engineering impact.
                    </p>
                    <p>
                      <strong className="text-slate-700 dark:text-slate-200">Actionable fix:</strong> State baseline metrics before the project, then state the final quantified improvement (e.g. reduced latency by 35%).
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center justify-between">
            <span>Target this specific weakness in your next practice session.</span>
            <button
              type="button"
              onClick={() => handleLaunchPractice(primaryWeakness, config.type)}
              className="text-xs font-bold underline cursor-pointer hover:text-amber-500"
            >
              Practice Now &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. STAR ANALYSIS CARD (IF BEHAVIORAL / STAR DATA AVAILABLE) */}
      {/* ========================================================================= */}
      {hasAnyStarAnalysis && (
        <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-[#30363d]">
            <Target className="w-5 h-5 text-indigo-500" />
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                STAR Method Delivery Analysis
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Evaluation of Situation, Task, Action, and Result execution in behavioral answers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                <span>Situation</span>
                <Check className="w-4 h-4" />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">Clear business context and constraints established.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                <span>Task</span>
                <Check className="w-4 h-4" />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">Core engineering goal and individual ownership outlined.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                <span>Action</span>
                <Check className="w-4 h-4" />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">Detailed concrete technical decisions made by you.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-600 dark:text-amber-400 font-bold uppercase">
                <span>Result</span>
                <AlertCircle className="w-4 h-4" />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">Needs more specific, quantifiable metrics and scale figures.</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">Coach Note:</strong> Your answers included the situation, task, and personal actions well, but the results could be sharper by mentioning business impact (e.g. latency, error reduction, team velocity).
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. VOICE DELIVERY & SPEECH ANALYTICS (IF VOICE SESSION) */}
      {/* ========================================================================= */}
      {voice && (
        <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#30363d]">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Voice Delivery & Speech Analytics
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real-time analysis of speaking cadence, filler word frequency, and vocal confidence.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Speaking Pace */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Speaking Pace</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getPaceBadge(voice.speakingPace)}`}>
                  {voice.speakingPace}
                </span>
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {voice.wordsPerMinute} <span className="text-xs text-slate-500 font-normal">WPM</span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Target range: 110-160 WPM</p>
            </div>

            {/* Total Filler Words */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Filler Words</span>
                <span className="text-amber-500 font-bold text-xs">{voice.fillersPerMinute} / min</span>
              </div>
              <p className="text-2xl font-black text-amber-500">{voice.totalFillerWords}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Most used: "{voice.mostUsedFiller}"</p>
            </div>

            {/* Clarity Rating */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Speech Clarity</span>
                <span className="text-emerald-500 font-bold text-xs">{voice.clarityScore}%</span>
              </div>
              <p className="text-2xl font-black text-emerald-500">{voice.clarityScore}%</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Articulation & Cadence</p>
            </div>

            {/* Confidence Rating */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Vocal Confidence</span>
                <span className="text-blue-500 font-bold text-xs">{voice.confidenceScore}%</span>
              </div>
              <p className="text-2xl font-black text-blue-500">{voice.confidenceScore}%</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Executive Presence</p>
            </div>
          </div>

          {/* AI Voice Coaching Tip */}
          {voice.recommendation && (
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/30 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold text-blue-800 dark:text-blue-300 block mb-0.5">Vocal Delivery Recommendation:</strong>
                <p className="leading-relaxed">{voice.recommendation}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. QUESTION-BY-QUESTION COLLAPSIBLE REVIEW */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#30363d]">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              Question-by-Question Deep Dive
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Expand each question to compare your response against gold standard answers and recruiter rubrics.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {report.perQuestionFeedback?.map((qFeedback, idx) => {
            const isExpanded = expandedQuestionIdx === idx;
            const msgObj = transcript[idx];

            return (
              <div
                key={idx}
                className="border border-slate-200 dark:border-[#30363d] rounded-xl overflow-hidden bg-slate-50/50 dark:bg-[#0d1117] transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedQuestionIdx(isExpanded ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-100 dark:hover:bg-[#161b22] cursor-pointer transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Question {String(idx + 1).padStart(2, '0')}
                      </span>
                      {msgObj?.phase && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                          {msgObj.phase}
                        </span>
                      )}
                      {msgObj?.score !== undefined && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                          Score: {msgObj.score}/100
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      "{qFeedback.question}"
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {msgObj?.wordsPerMinute && (
                      <span className="hidden sm:inline text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 font-mono">
                        {msgObj.wordsPerMinute} WPM
                      </span>
                    )}
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-5 pt-2 border-t border-slate-200 dark:border-[#30363d] space-y-6 text-xs sm:text-sm animate-fade-in">
                    {/* User Transcript with Audio Replay */}
                    <div className="p-4 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] space-y-2">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Your Recorded Response:
                        </span>
                        {msgObj?.audioUrl && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-medium">Audio Recording:</span>
                            <audio src={msgObj.audioUrl} controls className="h-6 w-44" />
                          </div>
                        )}
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed italic">
                        "{qFeedback.userAnswer || 'No response recorded'}"
                      </p>
                    </div>

                    {/* BEFORE / AFTER COMPARISON (YOUR ANSWER vs GOLD STANDARD) */}
                    {qFeedback.modelAnswer && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                            Key Focus in Your Delivery:
                          </span>
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            {qFeedback.whatWasGood || 'Provided direct initial answer to question.'}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1.5">
                          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            Stronger Gold Standard Version:
                          </span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed italic">
                            "{qFeedback.modelAnswer}"
                          </p>
                        </div>
                      </div>
                    )}

                    {/* What Was Good & What To Improve */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 text-xs uppercase">
                          <CheckCircle2 className="w-3.5 h-3.5" /> What Was Good
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                          {qFeedback.whatWasGood}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 space-y-1">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 text-xs uppercase">
                          <AlertCircle className="w-3.5 h-3.5" /> What Could Improve
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                          {qFeedback.whatToImprove}
                        </p>
                      </div>
                    </div>

                    {/* Recruiter Expectation */}
                    {qFeedback.recruiterExpectation && (
                      <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/20 space-y-1 text-xs">
                        <span className="font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider block">
                          What Hiring Managers Expect:
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {qFeedback.recruiterExpectation}
                        </p>
                      </div>
                    )}

                    {/* Suggested Vocabulary & Phrasing Upgrades */}
                    {qFeedback.vocabularySuggestions && qFeedback.vocabularySuggestions.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                          Suggested Vocabulary & Phrasing Upgrades:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {qFeedback.vocabularySuggestions.map((sug, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-2.5 rounded-lg bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] flex items-center justify-between text-xs"
                            >
                              <span className="line-through text-slate-400">{sug.original}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">{sug.better}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 9. ACTIONABLE 5-DAY TARGETED PRACTICE PLAN */}
      {/* ========================================================================= */}
      {trainingPlan && trainingPlan.length > 0 && (
        <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#30363d]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  5-Day Personalized Practice Curriculum
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Daily structured exercises addressing your specific detected weakness areas.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {trainingPlan.map((day, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-3 flex flex-col justify-between hover:border-indigo-500/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                      Day {day.day}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                      {day.estimatedMinutes || 20}m
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                    {day.title || (day as any).focusTopic}
                  </h3>

                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {day.description || (day as any).actionableDrill}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-[#30363d]">
                  <button
                    type="button"
                    onClick={() => handleLaunchPractice(day.focusSkill || day.title, day.practiceType, day.practicePrompt)}
                    className="w-full py-1.5 px-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-2xs"
                  >
                    <span>Practice Drill</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. TARGETED PRACTICE MODULES (RAPID SKILL DRILLS) */}
      {/* ========================================================================= */}
      {targetedPractice && targetedPractice.length > 0 && (
        <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-200 dark:border-[#30363d]">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Targeted Weakness Practice Modules
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Short, high-intensity mock sessions targeting specific skills before your next complete round.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {targetedPractice.map((drill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] space-y-3 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-amber-600 dark:text-amber-400 uppercase bg-amber-500/10 px-2 py-0.5 rounded">
                      {drill.practiceType}
                    </span>
                    <span className="text-slate-500">{drill.difficulty}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    {drill.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                    {drill.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleLaunchPractice(drill.targetWeakness, drill.practiceType, drill.promptPreview)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Start Focused Drill</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. PRIMARY ACTIONS FOOTER */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-0.5 text-center sm:text-left">
          <span className="text-xs font-bold text-slate-900 dark:text-white block">
            Ready to improve your readiness score?
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Targeting your top gap now will compound into higher interview performance.
          </span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {/* Secondary: Retake Interview */}
          <button
            type="button"
            onClick={onRestart}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Interview</span>
          </button>

          {/* Primary: Practice Your Weakness */}
          <button
            type="button"
            onClick={() => handleLaunchPractice(primaryWeakness, config.type)}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/25 flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <span>Practice Your Weakness</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
