import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Play,
  Award,
  Clock,
  Zap,
  TrendingUp,
  TrendingDown,
  Target,
  ArrowRight,
  BarChart2,
  Calendar,
  Building2,
  SlidersHorizontal,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  Mic,
  Sparkles,
  RotateCcw,
  BookOpen,
  Code2,
  HelpCircle,
  Compass,
  Check,
  Flame,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DashboardTab } from './Sidebar';
import { calculateReadinessIntelligence } from '../../lib/readinessAnalytics';
import {
  InterviewSession,
  WeeklyGoal,
  InterviewType,
  InterviewCoachMode,
  BiggestOpportunityItem,
  NextBestActionItem,
  CompetencyScoreItem
} from '../../types';
import { ReadinessScoreCard } from './readiness/ReadinessScoreCard';
import { ScoreBreakdownGrid } from './readiness/ScoreBreakdownGrid';
import { TrendAnalysisChart } from './readiness/TrendAnalysisChart';
import { StrengthOpportunityBanner } from './readiness/StrengthOpportunityBanner';
import { NextBestActionCard } from './readiness/NextBestActionCard';
import { SkillMapSection } from './readiness/SkillMapSection';
import { RoleAndCompanyReadiness } from './readiness/RoleAndCompanyReadiness';
import { ResumeAndDomainDeepDive } from './readiness/ResumeAndDomainDeepDive';
import { AdaptiveCoachSection } from './readiness/AdaptiveCoachSection';
import { WeeklyGoalsCard } from './readiness/WeeklyGoalsCard';
import { InterviewComparisonModal } from './readiness/InterviewComparisonModal';
import { ReadinessEmptyState } from './readiness/ReadinessEmptyState';
import { Modal } from '../common/Modal';

interface DashboardHomeProps {
  onSelectTab: (tab: DashboardTab) => void;
  onStartPracticeWithConfig?: (config?: {
    initialType?: InterviewType;
    initialRole?: string;
    initialWeakness?: string;
    initialCoachMode?: InterviewCoachMode;
  }) => void;
}

// Hook for animating score counting once
const useAnimatedValue = (target: number, duration: number = 800) => {
  const [val, setVal] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    if (hasAnimated.current) {
      setVal(target);
      return;
    }
    hasAnimated.current = true;

    let startTime: number | null = null;
    const step = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setVal(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return val;
};

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  onSelectTab,
  onStartPracticeWithConfig
}) => {
  const { user, stats, sessions, profile, activeResume } = useAuth();

  // Local state for weekly goals persistence
  const [goals, setGoals] = useState<WeeklyGoal[]>(() => {
    const saved = localStorage.getItem('interviewpilot_weekly_goals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [];
  });

  const handleUpdateGoals = (newGoals: WeeklyGoal[]) => {
    setGoals(newGoals);
    localStorage.setItem('interviewpilot_weekly_goals', JSON.stringify(newGoals));
  };

  // Memoized intelligence metrics
  const intelligence = useMemo(() => {
    return calculateReadinessIntelligence(
      sessions,
      profile,
      activeResume,
      stats,
      goals.length > 0 ? goals : undefined
    );
  }, [sessions, profile, activeResume, stats, goals]);

  // Modal states
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [viewScorecardSession, setViewScorecardSession] = useState<InterviewSession | null>(null);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const userName = user?.name?.split(' ')[0] || 'Candidate';
  const hasSessions = sessions.length > 0;

  // Handlers for targeted actions
  const handleLaunchGeneralPractice = () => {
    if (onStartPracticeWithConfig) {
      onStartPracticeWithConfig({
        initialRole: profile.targetRole,
        initialCoachMode: 'Standard'
      });
    } else {
      onSelectTab('practice');
    }
  };

  const handlePracticeOpportunity = (opportunity: BiggestOpportunityItem) => {
    if (onStartPracticeWithConfig) {
      onStartPracticeWithConfig({
        initialType: opportunity.recommendedType,
        initialRole: profile.targetRole,
        initialWeakness: opportunity.targetWeakness,
        initialCoachMode: 'Adaptive'
      });
    } else {
      onSelectTab('practice');
    }
  };

  const handleStartNextBestAction = (action: NextBestActionItem) => {
    if (onStartPracticeWithConfig) {
      onStartPracticeWithConfig({
        initialType: action.type,
        initialRole: action.role,
        initialWeakness: action.targetWeakness,
        initialCoachMode: 'Adaptive'
      });
    } else {
      onSelectTab('practice');
    }
  };

  const handleSelectCompetency = (item: CompetencyScoreItem) => {
    let recType: InterviewType = 'Behavioral';
    if (item.key === 'technical' || item.key === 'problemSolving') recType = 'Technical';
    else if (item.key === 'coding') recType = 'Code Interview';
    else if (item.key === 'resumeKnowledge') recType = 'Resume Interview';

    if (onStartPracticeWithConfig) {
      onStartPracticeWithConfig({
        initialType: recType,
        initialRole: profile.targetRole,
        initialWeakness: `${item.category} Depth`,
        initialCoachMode: 'Adaptive'
      });
    } else {
      onSelectTab('practice');
    }
  };

  // Quick Practice Launcher
  const handleQuickDrill = (type: InterviewType, weakness: string, minutes: 10 | 20 = 10) => {
    if (onStartPracticeWithConfig) {
      onStartPracticeWithConfig({
        initialType: type,
        initialRole: profile.targetRole || 'Software Engineer',
        initialWeakness: weakness,
        initialCoachMode: 'coach'
      });
    } else {
      onSelectTab('practice');
    }
  };

  // Personalized subtitle recommendation based on real recent activity
  const recentRecommendationText = useMemo(() => {
    if (!hasSessions) {
      return 'Complete your first interview to unlock personalized coaching and rubric calibration.';
    }
    if (intelligence.coachSummary?.summary) {
      return intelligence.coachSummary.summary;
    }
    if (intelligence.biggestOpportunity?.explanation) {
      return intelligence.biggestOpportunity.explanation;
    }
    return 'Your interview readiness is tracking well. Focus on delivering concise, metric-driven answers.';
  }, [hasSessions, intelligence]);

  // Primary Weakness for top action
  const topWeakness = intelligence.biggestOpportunity?.targetWeakness || 'Behavioral Structure & Metrics';

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* ========================================================================= */}
      {/* 1. WELCOME AREA & PRIMARY ACTION BAR */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/60">
                Target: {profile.targetRole || 'Software Engineer'}
              </span>
              {profile.targetCompanies && profile.targetCompanies.length > 0 && (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-slate-400" />
                  {profile.targetCompanies[0]}
                </span>
              )}
              {stats.currentStreakDays > 0 ? (
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-current" />
                  {stats.currentStreakDays}-day streak
                </span>
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                  Keep practicing consistently
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {greeting}, {userName}.
            </h1>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Let's get you interview-ready.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {recentRecommendationText}
            </p>
          </div>

          {/* Primary & Secondary Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
            {/* Primary CTA: Start Interview */}
            <button
              type="button"
              onClick={handleLaunchGeneralPractice}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Interview</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Secondary CTA: Practice Weakness */}
            {hasSessions && (
              <button
                type="button"
                onClick={() => handlePracticeOpportunity(intelligence.biggestOpportunity)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span>Practice Weakness</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. ONBOARDING EMPTY STATE (WHEN NO SESSIONS) */}
      {/* ========================================================================= */}
      {!hasSessions ? (
        <ReadinessEmptyState
          onStartInterview={handleLaunchGeneralPractice}
          onExplorePractice={() => onSelectTab('practice')}
          onUploadResume={() => onSelectTab('resume')}
        />
      ) : (
        <>
          {/* ========================================================================= */}
          {/* 3. TODAY'S FOCUS (DAILY COACHING ACTION) */}
          {/* ========================================================================= */}
          <div className="bg-gradient-to-r from-blue-900/30 via-indigo-900/20 to-slate-900 border border-blue-500/30 rounded-2xl p-6 text-white shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  Today's Focus
                </span>
                <span className="text-xs text-slate-400 font-mono">Personalized AI Drill</span>
              </div>
              <span className="text-xs text-blue-300 font-medium">Estimated: 10 mins</span>
            </div>

            <div className="space-y-1 max-w-3xl">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {intelligence.nextBestAction?.title || 'STAR Storytelling & Quantified Impact'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {intelligence.nextBestAction?.reason ||
                  'Your recent answers often describe what happened but leave out measurable business results. Practice articulating metrics and latency improvements.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-blue-500/20">
              <div className="text-xs text-slate-300">
                <span>Targeting:</span>{' '}
                <strong className="text-white">{intelligence.nextBestAction?.role || profile.targetRole}</strong>{' '}
                round
              </div>
              <button
                type="button"
                onClick={() => handleStartNextBestAction(intelligence.nextBestAction)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Practice Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 4. READINESS OVERVIEW & SCORE CARD */}
          {/* ========================================================================= */}
          <ReadinessScoreCard
            intelligence={intelligence}
            onStartPractice={handleLaunchGeneralPractice}
          />

          {/* ========================================================================= */}
          {/* 5. WEAKNESS MAP ("YOUR BIGGEST OPPORTUNITIES") & STRENGTHS */}
          {/* ========================================================================= */}
          <StrengthOpportunityBanner
            strength={intelligence.biggestStrength}
            opportunity={intelligence.biggestOpportunity}
            onPracticeOpportunity={handlePracticeOpportunity}
          />

          {/* ========================================================================= */}
          {/* 6. COMPETENCY BREAKDOWN GRID (REAL PERFORMANCE TELEMETRY) */}
          {/* ========================================================================= */}
          <ScoreBreakdownGrid
            breakdown={intelligence.breakdown}
            onSelectCategory={handleSelectCompetency}
          />

          {/* ========================================================================= */}
          {/* 7. QUICK PRACTICE FAST-START ACTIONS */}
          {/* ========================================================================= */}
          <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Quick Practice Launchpad
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Launch targeted high-yield drills in seconds.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <button
                type="button"
                onClick={() => handleQuickDrill('Behavioral', 'STAR Results & Metric Framing')}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] hover:border-blue-500/40 text-left space-y-1.5 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">5-Min Drill</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Behavioral STAR</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Story structure & metrics</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDrill('Technical', 'System Scalability & Architecture')}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] hover:border-emerald-500/40 text-left space-y-1.5 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">10-Min Drill</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Technical Deep Dive</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">System design & trade-offs</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDrill('Code Interview', 'Algorithms & Complexity Analysis')}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] hover:border-cyan-500/40 text-left space-y-1.5 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase">Coding</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Live Code Warmup</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Data structures & Big-O</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDrill('HR', 'Culture & Leadership Philosophy')}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] hover:border-purple-500/40 text-left space-y-1.5 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase">Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-500 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Culture Fit Blitz</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Conflict resolution & values</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDrill('Resume Interview', 'Resume Project Verification')}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] hover:border-teal-500/40 text-left space-y-1.5 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase">Resume</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-500 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Resume Grilling</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Past projects interrogation</p>
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 8. SCORE TREND VISUALIZATION */}
          {/* ========================================================================= */}
          <TrendAnalysisChart
            trendData={intelligence.trendData}
            onStartFirstSession={handleLaunchGeneralPractice}
          />

          {/* ========================================================================= */}
          {/* 9. TARGET ROLE & RESUME CONTEXT CARD */}
          {/* ========================================================================= */}
          <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Target Role & Resume Alignment
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {profile.targetRole || 'Software Engineer'} • {profile.targetCompanies?.[0] || 'Tier-1 Tech'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeResume ? `Active Resume: ${activeResume.fileName} (Score: ${activeResume.scoreBreakdown?.overallScore || 85}%)` : 'No resume uploaded yet.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectTab('resume')}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs cursor-pointer transition-colors"
              >
                Manage Resume
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs cursor-pointer transition-colors"
              >
                Edit Target Role
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 10. PERSISTENT AI COACH PANEL */}
          {/* ========================================================================= */}
          <AdaptiveCoachSection
            coachSummary={intelligence.coachSummary}
            onPracticeRecommendation={() => handlePracticeOpportunity(intelligence.biggestOpportunity)}
          />

          {/* ========================================================================= */}
          {/* 11. RECENT INTERVIEWS & WEEKLY GOALS */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Sessions List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Recent Practice Sessions
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click any session to review its detailed AI scorecard.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTab('history')}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View All History</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-3">
                {sessions.slice(0, 4).map((sess) => (
                  <div
                    key={sess.id}
                    onClick={() => setViewScorecardSession(sess)}
                    className="p-4 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] hover:border-blue-500/40 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900">
                          {sess.type}
                        </span>
                        <span className="text-xs text-slate-400">
                          • {sess.company || 'General Tech'}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          • {new Date(sess.completedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {sess.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {sess.durationMinutes} mins • {sess.questionCount} questions • {sess.difficulty}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase block">Score</span>
                        <span className="text-base font-extrabold text-emerald-500">
                          {sess.overallScore}/100
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Practice Goals */}
            <div className="lg:col-span-5">
              <WeeklyGoalsCard
                goals={intelligence.weeklyGoals}
                onUpdateGoals={handleUpdateGoals}
              />
            </div>
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* 12. COMPARISON MODAL */}
      {/* ========================================================================= */}
      {compareModalOpen && (
        <InterviewComparisonModal
          isOpen={compareModalOpen}
          onClose={() => setCompareModalOpen(false)}
          sessions={sessions}
          onOpenSessionReport={(sess) => {
            setViewScorecardSession(sess);
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* 13. SESSION SCORECARD MODAL */}
      {/* ========================================================================= */}
      {viewScorecardSession && (
        <Modal
          isOpen={Boolean(viewScorecardSession)}
          onClose={() => setViewScorecardSession(null)}
          title={`Scorecard: ${viewScorecardSession.title}`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            <div className="p-5 rounded-xl bg-slate-950 text-white border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">AI Evaluation</span>
                <h4 className="text-xl font-bold text-white mt-1">{viewScorecardSession.role}</h4>
                <p className="text-xs text-slate-400">{viewScorecardSession.company} • {viewScorecardSession.type}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold text-emerald-400">{viewScorecardSession.overallScore}</span>
                <span className="text-xs text-slate-400 block">/ 100 Pass Bar</span>
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <h5 className="font-bold text-emerald-600 dark:text-emerald-400 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Demonstrated Strengths
                </h5>
                <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                  {viewScorecardSession.keyStrengths?.map((str, idx) => (
                    <li key={idx}>• {str}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <h5 className="font-bold text-amber-600 dark:text-amber-400 uppercase flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> Areas to Polish
                </h5>
                <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                  {viewScorecardSession.areasForImprovement?.map((imp, idx) => (
                    <li key={idx}>• {imp}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Transcript Preview */}
            {viewScorecardSession.transcript && viewScorecardSession.transcript.length > 0 && (
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Interview Log</h5>
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {viewScorecardSession.transcript.map((msg, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                      <p className="font-bold text-blue-600 dark:text-blue-400">Q{idx + 1}: "{msg.question}"</p>
                      <p className="text-slate-700 dark:text-slate-300 italic">A: "{msg.userAnswer}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Close / Action */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setViewScorecardSession(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer"
              >
                Close Scorecard
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
