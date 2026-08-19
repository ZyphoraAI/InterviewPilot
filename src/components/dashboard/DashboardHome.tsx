import React, { useState, useMemo, useEffect } from 'react';
import {
  Play,
  Award,
  Clock,
  Zap,
  TrendingUp,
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
  Sparkles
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
        // fallback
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
    return calculateReadinessIntelligence(sessions, profile, activeResume, stats, goals.length > 0 ? goals : undefined);
  }, [sessions, profile, activeResume, stats, goals]);

  // Modal states
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [viewScorecardSession, setViewScorecardSession] = useState<InterviewSession | null>(null);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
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

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* 1. Header Greeting & Context */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900">
              Role: {profile.targetRole || 'Software Engineer'}
            </span>
            {profile.targetCompanies && profile.targetCompanies.length > 0 && (
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-900 flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                Target: {profile.targetCompanies[0]}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {greeting}, {user?.name?.split(' ')[0] || 'Candidate'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Your personal AI intelligence command center analyzing interview telemetry, rubrics, and hiring bars.
          </p>
        </div>

        {hasSessions && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCompareModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Compare Interviews</span>
            </button>
            <button
              onClick={handleLaunchGeneralPractice}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm shadow-blue-500/20"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>New Session</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. When No Sessions Exist: Show Guided Onboarding */}
      {!hasSessions ? (
        <ReadinessEmptyState
          onStartInterview={handleLaunchGeneralPractice}
          onStartCoding={() => {
            if (onStartPracticeWithConfig) {
              onStartPracticeWithConfig({ initialType: 'Code Interview' });
            } else {
              onSelectTab('practice');
            }
          }}
          onUploadResume={() => onSelectTab('resume')}
          onEditProfile={() => onSelectTab('profile')}
        />
      ) : (
        <>
          {/* 3. Quick Telemetry Ribbon */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Sessions Completed</span>
                <BarChart2 className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.sessionsCompleted}
                </span>
                <span className="text-xs font-semibold text-emerald-500">recorded</span>
              </div>
              <p className="text-[10px] text-slate-400">System Design, Behavioral & Code</p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Hours Practiced</span>
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.hoursPracticed}h
                </span>
                <span className="text-xs text-slate-400">({stats.totalQuestionsAnswered} questions)</span>
              </div>
              <p className="text-[10px] text-slate-400">Active simulated live time</p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Historical Average</span>
                <Award className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.averageScore}
                </span>
                <span className="text-xs font-semibold text-slate-400">/ 100</span>
              </div>
              <p className="text-[10px] text-slate-400">STAR & technical rubrics</p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-amber-500">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Daily Streak</span>
                <Zap className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.currentStreakDays} Days
                </span>
                <span className="text-xs font-semibold text-slate-400">(Best: {stats.bestStreakDays}d)</span>
              </div>
              <p className="text-[10px] text-slate-400">Consistent daily momentum</p>
            </div>
          </div>

          {/* 4. Primary Readiness Score Card */}
          <ReadinessScoreCard
            intelligence={intelligence}
            onStartPractice={handleLaunchGeneralPractice}
          />

          {/* 5. Recommended Next Best Action */}
          <NextBestActionCard
            action={intelligence.nextBestAction}
            onStartAction={handleStartNextBestAction}
          />

          {/* 6. Biggest Strength & Opportunity Banner */}
          <StrengthOpportunityBanner
            strength={intelligence.biggestStrength}
            opportunity={intelligence.biggestOpportunity}
            onPracticeOpportunity={handlePracticeOpportunity}
          />

          {/* 7. 8-Category Competency Breakdown Grid */}
          <ScoreBreakdownGrid
            breakdown={intelligence.breakdown}
            onSelectCategory={handleSelectCompetency}
          />

          {/* 8. Performance Trajectory Recharts View */}
          <TrendAnalysisChart
            trendData={intelligence.trendData}
            onStartFirstSession={handleLaunchGeneralPractice}
          />

          {/* 9. Comprehensive Skill Map Matrix */}
          <SkillMapSection skills={intelligence.breakdown} />

          {/* 10. Target Role & Company Readiness Bars */}
          <RoleAndCompanyReadiness
            roleReadiness={intelligence.roleReadiness}
            companyPrep={intelligence.companyPreparation}
            onPracticeRoleDrill={() => {
              if (onStartPracticeWithConfig) {
                onStartPracticeWithConfig({
                  initialRole: profile.targetRole,
                  initialCoachMode: 'Adaptive'
                });
              } else {
                onSelectTab('practice');
              }
            }}
            onPracticeCompanyRound={() => {
              if (onStartPracticeWithConfig) {
                onStartPracticeWithConfig({
                  initialRole: profile.targetRole,
                  initialCoachMode: 'Hardcore',
                  initialWeakness: `Tailored to ${intelligence.companyPreparation.companyName} Bar`
                });
              } else {
                onSelectTab('practice');
              }
            }}
          />

          {/* 11. Resume, Coding & Behavioral Deep Dive Quadrants */}
          <ResumeAndDomainDeepDive
            resumeAlignment={intelligence.resumeAlignment}
            codingMetrics={intelligence.codingMetrics}
            behavioralMetrics={intelligence.behavioralMetrics}
            onUploadResume={() => onSelectTab('resume')}
            onStartCodingRound={() => {
              if (onStartPracticeWithConfig) {
                onStartPracticeWithConfig({ initialType: 'Code Interview' });
              } else {
                onSelectTab('practice');
              }
            }}
            onStartBehavioralRound={() => {
              if (onStartPracticeWithConfig) {
                onStartPracticeWithConfig({
                  initialType: 'Behavioral',
                  initialWeakness: 'STAR Result Metrics & Quantified Impact'
                });
              } else {
                onSelectTab('practice');
              }
            }}
          />

          {/* 12. Adaptive AI Coach Section */}
          <AdaptiveCoachSection
            coachSummary={intelligence.coachSummary}
            onPracticeRecommendation={() => handlePracticeOpportunity(intelligence.biggestOpportunity)}
          />

          {/* 13. Weekly Practice Goals & Recent Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Sessions List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Recent Practice Sessions
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click any session to view its full AI scorecard and rubric feedback.
                  </p>
                </div>
                <button
                  onClick={() => onSelectTab('history')}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-3">
                {sessions.slice(0, 4).map((sess) => (
                  <div
                    key={sess.id}
                    onClick={() => setViewScorecardSession(sess)}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs group"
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
                      <p className="text-[11px] text-slate-500">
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

            {/* Interactive Weekly Goals */}
            <div className="lg:col-span-5">
              <WeeklyGoalsCard
                goals={intelligence.weeklyGoals}
                onUpdateGoals={handleUpdateGoals}
              />
            </div>
          </div>
        </>
      )}

      {/* 14. Interactive Multi-Interview Comparison Modal */}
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

      {/* 15. Single Session Scorecard Modal */}
      {viewScorecardSession && (
        <Modal
          isOpen={Boolean(viewScorecardSession)}
          onClose={() => setViewScorecardSession(null)}
          size="lg"
          title={`Scorecard: ${viewScorecardSession.title}`}
        >
          <div className="space-y-6">
            {/* Header Score Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                  {viewScorecardSession.type}
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                  {viewScorecardSession.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {viewScorecardSession.role} at {viewScorecardSession.company || 'General Tech'} • {new Date(viewScorecardSession.completedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {viewScorecardSession.overallScore}
                </span>
                <span className="text-xs text-slate-400 block">/ 100 Bar</span>
              </div>
            </div>

            {/* Voice Metrics if available */}
            {viewScorecardSession.voiceMetrics && (
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  <Mic className="w-4 h-4" />
                  <span>Speech Delivery Analysis</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-slate-950">
                    <span className="text-slate-400 text-[10px] block">Pacing</span>
                    <strong className="text-white">{viewScorecardSession.voiceMetrics.wordsPerMinute} WPM</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950">
                    <span className="text-slate-400 text-[10px] block">Filler Words</span>
                    <strong className="text-amber-400">{viewScorecardSession.voiceMetrics.totalFillerWords}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950">
                    <span className="text-slate-400 text-[10px] block">Clarity</span>
                    <strong className="text-emerald-400">{viewScorecardSession.voiceMetrics.clarityScore}%</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950">
                    <span className="text-slate-400 text-[10px] block">Tone</span>
                    <strong className="text-blue-400">{viewScorecardSession.voiceMetrics.confidenceScore}%</strong>
                  </div>
                </div>
              </div>
            )}

            {/* Category Rubric */}
            {viewScorecardSession.categoryScores && (
              <div className="space-y-2.5">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Category Rubric Breakdown
                </h5>
                <div className="space-y-2">
                  {viewScorecardSession.categoryScores.map((cat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-900 dark:text-white">{cat.category}</span>
                        <span className="text-blue-500">{cat.score} / 100</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{cat.feedback}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Strengths and Improvements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <h5 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  Key Strengths
                </h5>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {viewScorecardSession.keyStrengths?.map((str, idx) => (
                    <li key={idx}>• {str}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <h5 className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 uppercase">
                  <AlertCircle className="w-4 h-4" />
                  Areas to Polish
                </h5>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {viewScorecardSession.areasForImprovement?.map((imp, idx) => (
                    <li key={idx}>• {imp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
