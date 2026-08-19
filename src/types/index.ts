export type ThemeMode = 'dark' | 'light' | 'system';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
  provider?: 'email' | 'google';
}

export interface Profile {
  id: string;
  userId: string;
  fullName: string;
  headline: string;
  careerGoal: string;
  targetRole: string;
  targetCompanies: string[];
  experienceLevel: 'Entry' | 'Mid-Level' | 'Senior' | 'Lead / Staff' | 'Executive';
  education: string;
  skills: string[];
  bio: string;
  location: string;
  updatedAt: string;
}

export type InterviewType = 'Behavioral' | 'Technical' | 'Mixed' | 'HR' | 'Leadership' | 'System Design' | 'Case Study' | 'Resume Interview' | 'Code Interview';
export type InterviewDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Adaptive' | 'Expert' | 'Beginner' | 'Intermediate' | 'Advanced' | 'FAANG / Tier 1';
export type ExperienceLevel = 'Student' | 'Internship' | 'Entry Level' | 'Mid Level' | 'Senior' | 'Lead / Staff' | 'Executive';
export type InterviewCoachMode = 'interview' | 'coach' | 'Standard' | 'Adaptive' | 'Hardcore' | 'Supportive' | 'Analytical';

export interface ResumeContext {
  versionId?: string;
  name?: string;
  targetRole?: string;
  targetCompany?: string;
  jobDescription?: string;
  rawText?: string;
  extractedSkills?: string[];
  structuredData?: ResumeStructuredData;
}

export interface AdaptivePerformanceModel {
  communication: number;
  clarity: number;
  confidence: number;
  technicalKnowledge: number;
  problemSolving: number;
  structure: number;
  conciseness: number;
  reasoning: number;
  behavioralStorytelling: number;
  roleSpecificSkills: number;
  companySpecificSkills: number;
  resumeKnowledge: number;
  overallPerformance: number;
  detectedStrengths: string[];
  detectedWeaknesses: string[];
  currentPhase: 'Warm-up' | 'Core Role' | 'Deep Evaluation' | 'Weakness Exploration' | 'Challenge & Trade-offs' | 'Behavioral STAR' | 'Closing';
  currentDifficulty: string;
  adaptiveActionReason?: string;
  recentAction?: 'probing_weakness' | 'raising_difficulty' | 'offering_recovery' | 'star_deep_dive' | 'resume_verification' | 'neutral';
}

export interface StarEvaluation {
  situation: string;
  task: string;
  action: string;
  result: string;
  completeness: number; // 0-100
  missingElements: string[];
}

export interface AnswerDetailedAnalysis {
  correctness: number;
  relevance: number;
  completeness: number;
  clarity: number;
  specificity: number;
  reasoning: number;
  confidence: number;
  communication: number;
  useOfExamples: boolean;
  useOfMeasurableOutcomes: boolean;
  technicalDepth: number;
  star?: StarEvaluation;
  whatWorked: string;
  whatDidnt: string;
  betterApproach: string;
  suggestedStructure: string;
}

export interface TrainingDayPlan {
  day: number;
  title: string;
  focusSkill: string;
  description: string;
  estimatedMinutes: number;
  actionItems: string[];
  practiceType: InterviewType;
  practicePrompt: string;
}

export interface TargetedPracticeOption {
  id: string;
  title: string;
  description: string;
  targetWeakness: string;
  practiceType: InterviewType;
  difficulty: InterviewDifficulty;
  promptPreview: string;
}

export interface InterviewSetupConfig {
  role: string;
  industry: string;
  experienceLevel: ExperienceLevel;
  type: InterviewType;
  company: string;
  difficulty: InterviewDifficulty;
  lengthMinutes: 10 | 20 | 30 | 45 | 60;
  voiceEnabled: boolean;
  mode: 'text' | 'voice';
  coachMode?: InterviewCoachMode; // 'interview' = realistic bar, 'coach' = guided feedback & hints
  targetCompany?: string;
  jobDescription?: string;
  resumeContext?: ResumeContext;
  targetWeakness?: string;
  isTargetedPractice?: boolean;
}

export interface InterviewMessage {
  questionNumber: number;
  question: string;
  category: string;
  interviewerPersona?: string;
  userAnswer: string;
  timestamp: string;
  audioDurationSec?: number;
  audioUrl?: string;
  wordsPerMinute?: number;
  fillerCount?: number;
  feedback?: string;
  score?: number;
  strengths?: string[];
  improvements?: string[];
  recruiterExpectation?: string;
  modelAnswer?: string;
  adaptiveReason?: string;
  detailedAnalysis?: AnswerDetailedAnalysis;
  coachHint?: string;
  followUpQuestion?: string;
  phase?: string;
}

export interface VocabularySuggestion {
  original: string;
  better: string;
}

export interface PerQuestionFeedback {
  question: string;
  userAnswer: string;
  whatWasGood: string;
  whatToImprove: string;
  recruiterExpectation: string;
  modelAnswer: string;
  fillerWordsFound: string[];
  vocabularySuggestions: VocabularySuggestion[];
  speakingPace?: 'Too Slow' | 'Good' | 'Fast';
  wordsPerMinute?: number;
  voiceCoaching?: string;
  audioUrl?: string;
  adaptiveReason?: string;
  detailedAnalysis?: AnswerDetailedAnalysis;
  followUpQuestion?: string;
}

export interface VoiceMetrics {
  speakingPace: 'Too Slow' | 'Good' | 'Fast';
  wordsPerMinute: number;
  totalFillerWords: number;
  fillersPerMinute: number;
  mostUsedFiller: string;
  fillerAnalysis: { word: string; count: number }[];
  clarityScore: number;
  confidenceScore: number;
  pausesRating: string;
  responseLengthRating: string;
  recommendation: string;
}

export interface RadarScores {
  communication: number;
  confidence: number;
  technicalAccuracy: number;
  problemSolving: number;
  leadership: number;
  criticalThinking: number;
  professionalism: number;
  starMethod: number;
  timeManagement: number;
  vocabulary: number;
  clarity: number;
}

export interface ImprovementPriority {
  topic: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface PersonalizedRecommendations {
  weakSkills: string[];
  strongSkills: string[];
  studyTopics: string[];
  nextSuggestedType: string;
  improvementPriority: ImprovementPriority[];
}

export interface ComprehensiveReport {
  overallScore: number;
  summaryFeedback: string;
  strongestSkill?: string;
  weakestSkill?: string;
  mostImprovedSkill?: string;
  mostImportantImprovement?: string;
  communicationScore?: number;
  technicalScore?: number;
  problemSolvingScore?: number;
  behavioralScore?: number;
  confidenceScore?: number;
  roleAlignment?: number;
  categoryScores: ScoreCategory[];
  radarScores: RadarScores;
  perQuestionFeedback: PerQuestionFeedback[];
  recommendations: PersonalizedRecommendations;
  trainingPlan?: TrainingDayPlan[];
  targetedPractice?: TargetedPracticeOption[];
  performanceModel?: AdaptivePerformanceModel;
  voiceMetrics?: VoiceMetrics;
}

export interface ScoreCategory {
  category: string;
  score: number; // 0-100
  feedback: string;
}

export interface InterviewSession {
  id: string;
  userId: string;
  title: string;
  role: string;
  industry?: string;
  experienceLevel?: ExperienceLevel;
  company?: string;
  type: InterviewType;
  difficulty: InterviewDifficulty;
  durationMinutes: number;
  overallScore: number;
  categoryScores: ScoreCategory[];
  radarScores?: RadarScores;
  keyStrengths: string[];
  areasForImprovement: string[];
  summaryFeedback: string;
  completedAt: string;
  status: 'completed' | 'in_progress' | 'scheduled';
  questionCount: number;
  transcript?: InterviewMessage[];
  report?: ComprehensiveReport;
  mode?: 'text' | 'voice';
  voiceMetrics?: VoiceMetrics;
}

export interface ResumeWorkExperience {
  role: string;
  company: string;
  duration: string;
  bulletPoints: string[];
}

export interface ResumeProject {
  name: string;
  description: string;
  techStack: string[];
  bulletPoints: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  year: string;
}

export interface ResumeStructuredData {
  candidateName: string;
  contactInformation: string;
  education: ResumeEducation[];
  workExperience: ResumeWorkExperience[];
  projects: ResumeProject[];
  skills: string[];
  certifications: string[];
  achievements: string[];
  volunteerExperience: string[];
  awards: string[];
  languages: string[];
  relevantKeywords: string[];
  unavailableFields: string[];
}

export interface ScoreCategoryDetail {
  score: number;
  explanation: string;
}

export interface ResumeScoreBreakdown {
  overallScore: number;
  structure: ScoreCategoryDetail;
  clarity: ScoreCategoryDetail;
  relevance: ScoreCategoryDetail;
  achievements: ScoreCategoryDetail;
  experience: ScoreCategoryDetail;
  skills: ScoreCategoryDetail;
  formatting: ScoreCategoryDetail;
  jobRoleAlignment: ScoreCategoryDetail;
  keywordCoverage: ScoreCategoryDetail;
}

export interface ResumeDetailedFeedback {
  strengths: string[];
  weaknesses: string[];
  missingInformation: string[];
  vagueStatements: string[];
  weakBulletPoints: string[];
  overusedWording: string[];
  missingMeasurableAchievements: string[];
  irrelevantInformation: string[];
  potentialFormattingProblems: string[];
  specificRecommendations: string[];
}

export interface JobMatchAnalysis {
  overallMatchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  relevantExperience: string[];
  missingKeywords: string[];
  potentialGaps: string[];
  recommendedImprovements: string[];
}

export interface BulletPointImprovementResult {
  original: string;
  problemsDetected: string[];
  improvedVersion: string;
  reasonForImprovement: string;
}

export interface PersonalizedQuestion {
  id: string;
  category: 'Experience' | 'Projects' | 'Education' | 'Skills' | 'Leadership' | 'Achievements' | 'Failures' | 'Career transitions' | 'Resume claims' | 'Technical knowledge' | 'Behavioral situations' | 'Company-specific requirements';
  question: string;
  resumeReference: string;
  sampleAnswerAngle: string;
}

export interface ResumeVersion {
  id: string;
  name: string;
  targetRole: string;
  industry?: string;
  experienceLevel?: ExperienceLevel;
  targetCompany?: string;
  jobDescription?: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  updatedAt: string;
  rawText: string;
  structuredData: ResumeStructuredData;
  scoreBreakdown: ResumeScoreBreakdown;
  feedback: ResumeDetailedFeedback;
  jobMatch?: JobMatchAnalysis;
  personalizedQuestions: PersonalizedQuestion[];
  bulletImprovements: BulletPointImprovementResult[];
  isActive: boolean;
}

export interface ResumeMetadata {
  id: string;
  userId: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  extractedSkills: string[];
  experienceYears: number;
  atsScore: number; // 0-100
  summary: string;
  recommendedRoles: string[];
  missingKeywords: string[];
}

export interface PracticeStatistics {
  userId: string;
  sessionsCompleted: number;
  hoursPracticed: number;
  averageScore: number;
  currentStreakDays: number;
  bestStreakDays: number;
  totalQuestionsAnswered: number;
  topSkills: { skill: string; mastery: number }[];
  weeklyActivity: { day: string; minutes: number; score: number }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlockedAt?: string;
  progress: number; // 0 - 100
  category: 'Milestone' | 'Performance' | 'Consistency';
}

export interface UserSettings {
  userId: string;
  theme: ThemeMode;
  language: string;
  notifications: {
    emailDigest: boolean;
    sessionReminders: boolean;
    aiFeedbackAlerts: boolean;
    productUpdates: boolean;
  };
  privacy: {
    shareAnonymousData: boolean;
    publicProfile: boolean;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'feedback' | 'achievement' | 'reminder' | 'system';
  link?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'AI & Feedback' | 'Pricing' | 'Privacy';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  outcome: string;
}

export * from './readiness';
export * from './subscription';
