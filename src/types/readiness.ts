import { InterviewType, ExperienceLevel, InterviewDifficulty } from './index';

export interface CompetencyScoreItem {
  key: 'technical' | 'problemSolving' | 'communication' | 'behavioral' | 'confidence' | 'roleAlignment' | 'coding' | 'resumeKnowledge';
  category: string;
  score: number;
  trend: number;
  trendLabel: string;
  explanation: string;
  status: 'Strong' | 'Developing' | 'Needs Practice';
  icon: string;
}

export interface BiggestStrengthItem {
  skill: string;
  score: number;
  category: string;
  explanation: string;
}

export interface BiggestOpportunityItem {
  skill: string;
  score: number;
  category: string;
  explanation: string;
  recommendedType: InterviewType;
  targetWeakness: string;
}

export interface NextBestActionItem {
  title: string;
  subtitle: string;
  role: string;
  company?: string;
  type: InterviewType;
  durationMinutes: 10 | 20 | 30 | 45 | 60;
  difficulty: InterviewDifficulty;
  reason: string;
  targetWeakness?: string;
}

export interface RoleCompetencyItem {
  name: string;
  score: number;
  targetBar: number;
  status: 'Strong' | 'Developing' | 'Needs Practice';
}

export interface RoleReadinessData {
  roleName: string;
  overallReadiness: number;
  competencies: RoleCompetencyItem[];
}

export interface CompanyPrepData {
  companyName: string;
  readinessScore: number;
  practicedRounds: number;
  totalRecommendedRounds: number;
  weakestArea: string;
  recommendedNextPractice: string;
  focusKeywords: string[];
}

export interface ResumeAlignmentItem {
  name: string;
  practiced: boolean;
  score: number;
  detail: string;
}

export interface ResumeAlignmentData {
  hasResume: boolean;
  overallScore: number;
  resumeFileName?: string;
  areas: ResumeAlignmentItem[];
}

export interface CodingIntelligenceMetrics {
  hasCodingSessions: boolean;
  readinessScore: number;
  problemsSolved: number;
  avgDurationMinutes: number;
  strongestTopic: string;
  weakestTopic: string;
  highestDifficulty: string;
  accuracyRate: number;
}

export interface BehavioralIntelligenceMetrics {
  starCoverageScore: number;
  metricsQuantifiedScore: number;
  concisenessScore: number;
  fillerWordScore: number;
  biggestImprovement: string;
  recentObservation: string;
}

export interface AdaptiveCoachSummary {
  headline: string;
  summary: string;
  recentScoreDelta: number;
  biggestOpportunity: string;
  actionRecommendation: string;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  category: 'interview' | 'behavioral' | 'coding' | 'resume' | 'skill';
  completed: boolean;
  currentCount?: number;
  targetCount?: number;
  unit?: string;
}

export interface PerformanceTrendPoint {
  date: string;
  timestamp: number;
  label: string;
  overall: number;
  technical: number;
  communication: number;
  behavioral: number;
  coding: number;
  sessionTitle: string;
  sessionType: string;
}

export interface ComprehensiveReadinessIntelligence {
  hasEnoughData: boolean;
  totalSessions: number;
  readinessScore: number;
  previousReadinessScore: number;
  readinessDelta: number;
  statusLabel: string;
  narrative: string;
  breakdown: CompetencyScoreItem[];
  biggestStrength: BiggestStrengthItem;
  biggestOpportunity: BiggestOpportunityItem;
  nextBestAction: NextBestActionItem;
  roleReadiness: RoleReadinessData;
  companyPreparation: CompanyPrepData;
  resumeAlignment: ResumeAlignmentData;
  codingMetrics: CodingIntelligenceMetrics;
  behavioralMetrics: BehavioralIntelligenceMetrics;
  coachSummary: AdaptiveCoachSummary;
  weeklyGoals: WeeklyGoal[];
  trendData: PerformanceTrendPoint[];
}
