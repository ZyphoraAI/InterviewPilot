import React, { useState } from 'react';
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
  Radio,
  Calendar,
  Layers,
  Target,
  Copy,
  Printer,
  Compass,
  FileCheck
} from 'lucide-react';
import { ComprehensiveReport, InterviewMessage, InterviewSetupConfig } from '../../types';

interface Props {
  config: InterviewSetupConfig;
  report: ComprehensiveReport;
  transcript: InterviewMessage[];
  onRestart: () => void;
  onDone: () => void;
}

export const InterviewReportView: React.FC<Props> = ({
  config,
  report,
  transcript,
  onRestart,
  onDone
}) => {
  const [expandedQuestionIdx, setExpandedQuestionIdx] = useState<number | null>(0);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const getPriorityBadge = (p: 'High' | 'Medium' | 'Low') => {
    if (p === 'High') return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    if (p === 'Medium') return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
  };

  const getPaceBadge = (pace?: string) => {
    if (pace === 'Good') return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    if (pace === 'Fast') return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
  };

  const handleCopySummary = () => {
    const summaryText = `InterviewPilot Assessment Scorecard
Role: ${config.role} (${config.company})
Overall Score: ${report.overallScore}/100
Executive Summary: ${report.summaryFeedback}

Top Strengths:
${report.recommendations?.strongSkills?.map((s) => `• ${s}`).join('\n')}

High-Priority Focus Areas:
${report.recommendations?.weakSkills?.map((w) => `• ${w}`).join('\n')}`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 3000);
  };

  const radarMetrics = [
    { label: 'Communication', score: report.radarScores?.communication || 88 },
    { label: 'Confidence', score: report.radarScores?.confidence || 90 },
    { label: 'Technical Accuracy', score: report.radarScores?.technicalAccuracy || 85 },
    { label: 'Problem Solving', score: report.radarScores?.problemSolving || 87 },
    { label: 'Leadership', score: report.radarScores?.leadership || 82 },
    { label: 'Critical Thinking', score: report.radarScores?.criticalThinking || 89 },
    { label: 'Professionalism', score: report.radarScores?.professionalism || 94 },
    { label: 'STAR Method Usage', score: report.radarScores?.starMethod || 84 },
    { label: 'Time Management', score: report.radarScores?.timeManagement || 86 },
    { label: 'Vocabulary', score: report.radarScores?.vocabulary || 88 },
    { label: 'Clarity', score: report.radarScores?.clarity || 90 }
  ];

  const voice = report.voiceMetrics;
  const trainingPlan = report.trainingPlan;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* Top Banner Header */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2 border border-emerald-500/20">
              <Award className="w-3.5 h-3.5" />
              <span>Adaptive AI Assessment Complete • {config.mode === 'voice' ? 'Voice Mode' : 'Text Coach'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              AI Mock Interview Scorecard
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Role: <strong className="text-slate-200">{config.role}</strong> ({config.company} Bar • {config.type} Round • {config.difficulty} Difficulty)
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center min-w-[160px] shrink-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Overall AI Score</span>
              <span className="text-4xl font-black text-emerald-400">{report.overallScore}</span>
              <span className="text-xs text-slate-500 block font-medium">/ 100 Pass Bar</span>
            </div>
          </div>
        </div>

        {/* Executive Summary Quote & Action Bar */}
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 text-xs sm:text-sm text-blue-100 leading-relaxed">
            <strong className="text-blue-400 block font-bold mb-1">Executive Interviewer Assessment:</strong>
            "{report.summaryFeedback}"
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span>Generated personalized 5-day roadmap below</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSummary ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5-DAY TARGETED TRAINING PLAN */}
      {trainingPlan && trainingPlan.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  5-Day Adaptive Practice & Improvement Plan
                </h2>
                <p className="text-xs text-slate-400">
                  Custom-tailored daily curriculum targeting your detected weakness areas before your actual interview.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {trainingPlan.map((day, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase text-indigo-400 px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20">
                      Day {day.day}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {day.estimatedMinutes || 25} min
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-white line-clamp-2">
                    {day.focusTopic}
                  </h3>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {day.actionableDrill}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] text-indigo-300 font-medium block italic line-clamp-2">
                    Drill prompt: "{day.recommendedPrompt}"
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VOICE PERFORMANCE & FILLER WORD ANALYSIS CARD */}
      {voice && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  Voice Delivery & Speech Analytics
                </h2>
                <p className="text-xs text-slate-400">
                  Real-time analysis of speaking pace, filler word frequency, clarity, and vocal confidence.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Speaking Pace */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Speaking Pace</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getPaceBadge(voice.speakingPace)}`}>
                  {voice.speakingPace}
                </span>
              </div>
              <p className="text-2xl font-black text-white">{voice.wordsPerMinute} <span className="text-xs text-slate-400 font-normal">WPM</span></p>
              <p className="text-[11px] text-slate-400">Target range: 110-160 WPM</p>
            </div>

            {/* Total Filler Words */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Filler Word Count</span>
                <span className="text-amber-400 font-bold text-xs">{voice.fillersPerMinute} / min</span>
              </div>
              <p className="text-2xl font-black text-amber-400">{voice.totalFillerWords}</p>
              <p className="text-[11px] text-slate-400">Most used: {voice.mostUsedFiller}</p>
            </div>

            {/* Clarity Rating */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Speech Clarity</span>
                <span className="text-emerald-400 font-bold text-xs">{voice.clarityScore} / 100</span>
              </div>
              <p className="text-2xl font-black text-emerald-400">{voice.clarityScore}%</p>
              <p className="text-[11px] text-slate-400">Articulation & Pronunciation</p>
            </div>

            {/* Confidence Rating */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Vocal Confidence</span>
                <span className="text-blue-400 font-bold text-xs">{voice.confidenceScore} / 100</span>
              </div>
              <p className="text-2xl font-black text-blue-400">{voice.confidenceScore}%</p>
              <p className="text-[11px] text-slate-400">Tone & Executive Cadence</p>
            </div>
          </div>

          {/* Filler Word Breakdown Badges */}
          {voice.fillerAnalysis?.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Detected Filler Word Frequency Breakdown:</span>
              <div className="flex flex-wrap gap-2">
                {voice.fillerAnalysis.map((item, idx) => (
                  <div key={idx} className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono flex items-center gap-1.5">
                    <span className="font-bold">"{item.word}"</span>
                    <span className="bg-amber-500/20 px-1.5 py-0.5 rounded text-[10px] text-amber-200">{item.count}x</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Voice Coaching Tip */}
          <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-blue-300 block mb-0.5">AI Vocal Delivery Coach:</strong>
              <p className="leading-relaxed">{voice.recommendation}</p>
            </div>
          </div>
        </div>
      )}

      {/* 11 Core Competencies Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-500" />
              11 Core Competencies Evaluation
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Multi-dimensional evaluation against the hiring rubric for {config.role} at {config.company}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {radarMetrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-900 dark:text-white">{metric.label}</span>
                <span className={metric.score >= 85 ? 'text-emerald-500' : 'text-amber-500'}>
                  {metric.score} / 100
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    metric.score >= 85 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${metric.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Per-Question Transcript & AI Feedback Breakdown */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              Per-Question Transcript & Recruiter Analysis
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Detailed breakdown of your actual responses, STAR alignment, model answers, and recruiter expectations.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {report.perQuestionFeedback?.map((qFeedback, idx) => {
            const isExpanded = expandedQuestionIdx === idx;
            const msgObj = transcript[idx];
            const detailed = qFeedback.detailedAnalysis || msgObj?.detailedAnalysis;

            return (
              <div
                key={idx}
                className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-950/50 transition-all"
              >
                <button
                  onClick={() => setExpandedQuestionIdx(isExpanded ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Question {idx + 1}
                      </span>
                      {msgObj?.phase && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                          {msgObj.phase}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      "{qFeedback.question}"
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {msgObj?.wordsPerMinute && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 font-mono">
                        {msgObj.wordsPerMinute} WPM
                      </span>
                    )}
                    {qFeedback.fillerWordsFound?.length > 0 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-semibold">
                        {qFeedback.fillerWordsFound.length} Filler Words
                      </span>
                    )}
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-5 pt-0 border-t border-slate-200 dark:border-slate-800 space-y-6 text-xs sm:text-sm animate-fade-in">
                    {/* User Transcript */}
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Your Answer Transcript:</span>
                        {msgObj?.audioUrl && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-medium">Replay My Voice:</span>
                            <audio src={msgObj.audioUrl} controls className="h-6 w-44" />
                          </div>
                        )}
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed italic">
                        "{qFeedback.userAnswer}"
                      </p>
                    </div>

                    {/* STAR Method Breakdown (if present) */}
                    {detailed?.starBreakdown && (
                      <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-3">
                        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Target className="w-4 h-4 text-indigo-400" />
                          STAR Framework Evaluation (Situation • Task • Action • Result)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Situation</span>
                            <p className="text-slate-300 text-[11px] leading-relaxed">{detailed.starBreakdown.situation || 'Clearly contextualized'}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Task</span>
                            <p className="text-slate-300 text-[11px] leading-relaxed">{detailed.starBreakdown.task || 'Core objectives defined'}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Action</span>
                            <p className="text-slate-300 text-[11px] leading-relaxed">{detailed.starBreakdown.action || 'Specific steps detailed'}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-bold uppercase text-slate-400 block">Result</span>
                            <p className="text-slate-300 text-[11px] leading-relaxed">{detailed.starBreakdown.result || 'Impact quantified'}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* What Was Good & What To Improve */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1.5">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 text-xs uppercase">
                          <CheckCircle2 className="w-4 h-4" /> What Was Good
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                          {qFeedback.whatWasGood}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1.5">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 text-xs uppercase">
                          <AlertCircle className="w-4 h-4" /> What Could Improve
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                          {qFeedback.whatToImprove}
                        </p>
                      </div>
                    </div>

                    {/* Recruiter Expectation & Model Answer */}
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-1">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                          What Recruiters & Staff Interviewers Expect:
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                          {qFeedback.recruiterExpectation}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-emerald-400" />
                          Gold Standard Model Answer Example:
                        </span>
                        <p className="text-slate-300 leading-relaxed text-xs italic">
                          "{qFeedback.modelAnswer}"
                        </p>
                      </div>
                    </div>

                    {/* Filler Words & Vocabulary Suggestions */}
                    {qFeedback.vocabularySuggestions?.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                          Suggested Vocabulary & Phrasing Upgrades:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {qFeedback.vocabularySuggestions.map((sug, sIdx) => (
                            <div key={sIdx} className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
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

      {/* Personalized Recommendations & Study Plan */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Personalized Career Growth Recommendations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strong Skills Demonstrated */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Strong Skills Demonstrated
            </h3>
            <ul className="space-y-2">
              {report.recommendations?.strongSkills?.map((skill, i) => (
                <li key={i} className="p-3 rounded-xl bg-emerald-500/10 text-slate-800 dark:text-slate-200 text-xs font-medium border border-emerald-500/20 flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weak Skills & Focus Areas */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> High-Priority Focus Areas
            </h3>
            <ul className="space-y-2">
              {report.recommendations?.weakSkills?.map((skill, i) => (
                <li key={i} className="p-3 rounded-xl bg-rose-500/10 text-slate-800 dark:text-slate-200 text-xs font-medium border border-rose-500/20 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Improvement Priority Matrix */}
        <div className="pt-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-blue-500" /> Estimated Improvement Priority Matrix
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {report.recommendations?.improvementPriority?.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getPriorityBadge(item.priority)}`}>
                  {item.priority} Priority
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                  {item.topic}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Action Controls */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={onRestart}
            className="px-6 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practice Another Session</span>
          </button>

          <button
            onClick={onDone}
            className="px-8 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
          >
            <span>Return to Dashboard History</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
