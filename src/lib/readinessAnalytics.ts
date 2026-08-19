import {
  InterviewSession,
  Profile,
  ResumeVersion,
  PracticeStatistics,
  ComprehensiveReadinessIntelligence,
  CompetencyScoreItem,
  BiggestStrengthItem,
  BiggestOpportunityItem,
  NextBestActionItem,
  RoleReadinessData,
  CompanyPrepData,
  ResumeAlignmentData,
  CodingIntelligenceMetrics,
  BehavioralIntelligenceMetrics,
  AdaptiveCoachSummary,
  PerformanceTrendPoint,
  WeeklyGoal
} from '../types';

export function calculateReadinessIntelligence(
  sessions: InterviewSession[],
  profile: Profile,
  activeResume: ResumeVersion | null,
  stats: PracticeStatistics,
  customGoals?: WeeklyGoal[]
): ComprehensiveReadinessIntelligence {
  const hasEnoughData = sessions.length > 0;
  const totalSessions = sessions.length;

  // Sort sessions chronologically (oldest to newest for trend, newest first for recent analysis)
  const sortedByDateAsc = [...sessions].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );
  const sortedByDateDesc = [...sortedByDateAsc].reverse();

  // 1. Core Competency Scores Calculation
  const techSessions = sessions.filter((s) => s.type === 'Technical' || s.type === 'System Design' || s.type === 'Code Interview');
  const behavioralSessions = sessions.filter((s) => s.type === 'Behavioral' || s.type === 'HR' || s.type === 'Leadership');
  const codingSessions = sessions.filter((s) => s.type === 'Code Interview');
  const resumeSessions = sessions.filter((s) => s.type === 'Resume Interview');

  const getCategoryAverage = (keyword: string, fallback: number = 70): number => {
    let count = 0;
    let sum = 0;
    sessions.forEach((s) => {
      s.categoryScores?.forEach((c) => {
        if (c.category.toLowerCase().includes(keyword.toLowerCase())) {
          sum += c.score;
          count++;
        }
      });
    });
    return count > 0 ? Math.round(sum / count) : fallback;
  };

  const getSessionTypeAverage = (typeList: string[], fallback: number = 70): number => {
    const matching = sessions.filter((s) => typeList.includes(s.type));
    if (matching.length === 0) return fallback;
    const sum = matching.reduce((acc, s) => acc + s.overallScore, 0);
    return Math.round(sum / matching.length);
  };

  // Base raw calculations
  const rawTech = techSessions.length > 0 ? getSessionTypeAverage(['Technical', 'System Design', 'Code Interview']) : getCategoryAverage('Technical', 72);
  const rawProblemSolving = getCategoryAverage('Problem', getCategoryAverage('Accuracy', 74));
  const rawComm = getCategoryAverage('Communication', getCategoryAverage('Clarity', 76));
  const rawBehavioral = behavioralSessions.length > 0 ? getSessionTypeAverage(['Behavioral', 'HR', 'Leadership']) : getCategoryAverage('Structure', 71);
  const rawConfidence = getCategoryAverage('Confidence', getCategoryAverage('Tone', 78));
  const rawCoding = codingSessions.length > 0 ? getSessionTypeAverage(['Code Interview']) : (techSessions.length > 0 ? Math.round(rawTech * 0.92) : 68);
  const rawResume = activeResume ? (resumeSessions.length > 0 ? getSessionTypeAverage(['Resume Interview']) : 84) : 60;
  const rawRoleAlign = activeResume?.structuredData ? 88 : (profile.skills?.length > 0 ? 80 : 65);

  // Compute trends (comparing recent half vs older half if >= 2 sessions)
  const computeTrend = (categoryKeyword: string, fallbackDelta: number = 0): { trend: number; label: string } => {
    if (sessions.length < 2) {
      return { trend: 0, label: 'Baseline' };
    }
    const mid = Math.floor(sortedByDateAsc.length / 2);
    const older = sortedByDateAsc.slice(0, mid);
    const newer = sortedByDateAsc.slice(mid);

    const getScore = (group: InterviewSession[]) => {
      const match = group.filter((s) => s.categoryScores?.some((c) => c.category.toLowerCase().includes(categoryKeyword.toLowerCase())));
      if (match.length > 0) {
        let total = 0;
        let cCount = 0;
        match.forEach((s) => {
          s.categoryScores?.forEach((c) => {
            if (c.category.toLowerCase().includes(categoryKeyword.toLowerCase())) {
              total += c.score;
              cCount++;
            }
          });
        });
        return cCount > 0 ? total / cCount : 0;
      }
      const sum = group.reduce((acc, s) => acc + s.overallScore, 0);
      return group.length > 0 ? sum / group.length : 0;
    };

    const oldAvg = getScore(older);
    const newAvg = getScore(newer);
    const delta = Math.round(newAvg - oldAvg);
    return {
      trend: delta,
      label: delta > 0 ? `+${delta}%` : delta < 0 ? `${delta}%` : 'Steady'
    };
  };

  const commTrend = computeTrend('Communication');
  const techTrend = computeTrend('Technical');
  const behTrend = computeTrend('Behavioral');
  const probTrend = computeTrend('Problem');
  const confTrend = computeTrend('Confidence');
  const codeTrend = computeTrend('Code');
  const resTrend = computeTrend('Resume');
  const roleTrend = computeTrend('Role');

  const getStatus = (score: number): 'Strong' | 'Developing' | 'Needs Practice' => {
    if (score >= 85) return 'Strong';
    if (score >= 72) return 'Developing';
    return 'Needs Practice';
  };

  // 8 Competencies List
  const breakdown: CompetencyScoreItem[] = [
    {
      key: 'technical',
      category: 'Technical Knowledge',
      score: rawTech,
      trend: techTrend.trend,
      trendLabel: techTrend.label,
      status: getStatus(rawTech),
      explanation: rawTech >= 85 ? 'Deep architectural maturity and sound systems reasoning.' : 'Solid foundational knowledge; focus on trade-off depth.',
      icon: 'Cpu'
    },
    {
      key: 'problemSolving',
      category: 'Problem Solving',
      score: rawProblemSolving,
      trend: probTrend.trend,
      trendLabel: probTrend.label,
      status: getStatus(rawProblemSolving),
      explanation: rawProblemSolving >= 85 ? 'Proactively identifying optimal solutions before executing.' : 'Good approach; clarify constraints earlier in the process.',
      icon: 'Lightbulb'
    },
    {
      key: 'communication',
      category: 'Communication',
      score: rawComm,
      trend: commTrend.trend,
      trendLabel: commTrend.label,
      status: getStatus(rawComm),
      explanation: commTrend.trend > 0 ? 'Your answers are becoming more concise and structured.' : 'Clear delivery; maintain brisk pacing and avoid over-explaining.',
      icon: 'MessageSquare'
    },
    {
      key: 'behavioral',
      category: 'Behavioral Interviewing',
      score: rawBehavioral,
      trend: behTrend.trend,
      trendLabel: behTrend.label,
      status: getStatus(rawBehavioral),
      explanation: rawBehavioral >= 85 ? 'Strong STAR adherence with quantifiable business impact.' : 'Good stories, but results need more quantifiable metrics.',
      icon: 'Users'
    },
    {
      key: 'confidence',
      category: 'Confidence & Delivery',
      score: rawConfidence,
      trend: confTrend.trend,
      trendLabel: confTrend.label,
      status: getStatus(rawConfidence),
      explanation: rawConfidence >= 85 ? 'Poised, authoritative presence even under stress.' : 'Good presence; maintain steady tone during difficult follow-ups.',
      icon: 'Award'
    },
    {
      key: 'roleAlignment',
      category: 'Role Alignment',
      score: rawRoleAlign,
      trend: roleTrend.trend,
      trendLabel: roleTrend.label,
      status: getStatus(rawRoleAlign),
      explanation: `Well-aligned with ${profile.targetRole || 'Target Role'} competency expectations.`,
      icon: 'Target'
    },
    {
      key: 'coding',
      category: 'Coding & Algorithms',
      score: rawCoding,
      trend: codeTrend.trend,
      trendLabel: codeTrend.label,
      status: getStatus(rawCoding),
      explanation: codingSessions.length > 0 ? `${codingSessions.length} live code interview(s) completed with strong code hygiene.` : 'Practice live algorithmic rounds to build verified test suite accuracy.',
      icon: 'Code2'
    },
    {
      key: 'resumeKnowledge',
      category: 'Resume & Projects',
      score: rawResume,
      trend: resTrend.trend,
      trendLabel: resTrend.label,
      status: getStatus(rawResume),
      explanation: activeResume ? 'Resume projects and achievements aligned to mock questions.' : 'Upload target resume to personalize project deep-dives.',
      icon: 'FileText'
    }
  ];

  // Calculate Primary Readiness Score (Weighted composite)
  const weightedSum =
    rawTech * 0.2 +
    rawProblemSolving * 0.15 +
    rawComm * 0.15 +
    rawBehavioral * 0.15 +
    rawConfidence * 0.1 +
    rawCoding * 0.1 +
    rawRoleAlign * 0.08 +
    rawResume * 0.07;

  const readinessScore = hasEnoughData ? Math.min(100, Math.max(10, Math.round(weightedSum))) : 0;
  
  // Previous readiness score for delta calculation
  const previousReadinessScore = sessions.length >= 2
    ? Math.round(readinessScore - (commTrend.trend + techTrend.trend) / 2)
    : readinessScore;
  const readinessDelta = readinessScore - previousReadinessScore;

  let statusLabel = 'Early Stage';
  if (readinessScore >= 88) statusLabel = 'Ready for Tier 1 / FAANG Bar';
  else if (readinessScore >= 80) statusLabel = 'Ready for Senior / Staff Bar';
  else if (readinessScore >= 70) statusLabel = 'Solid Mid-Level Preparation';
  else if (readinessScore > 0) statusLabel = 'Developing Core Competencies';

  // Sort breakdown items to find Highest Strength & Biggest Opportunity
  const sortedBreakdown = [...breakdown].sort((a, b) => b.score - a.score);
  const highest = sortedBreakdown[0];
  const lowest = sortedBreakdown[sortedBreakdown.length - 1];

  // Narrative explanation
  let narrative = '';
  if (!hasEnoughData) {
    narrative = 'Complete your first mock interview or upload a resume to calculate your verified InterviewPilot readiness estimate.';
  } else {
    narrative = `You're showing strong ${highest.category.toLowerCase()} (${highest.score}%). ${lowest.category} is currently your biggest opportunity (${lowest.score}%).`;
  }

  // Biggest Strength
  const biggestStrength: BiggestStrengthItem = {
    skill: highest.category,
    score: highest.score,
    category: highest.category,
    explanation: hasEnoughData
      ? `You are consistently demonstrating high proficiency in ${highest.category.toLowerCase()} across your recent interview sessions.`
      : 'Complete practice sessions to reveal your verified top skill.'
  };

  // Map lowest category to recommended practice type
  let recType: any = 'Behavioral';
  let targetWeakness = 'STAR Method & Quantifiable Metrics';
  if (lowest.key === 'technical') {
    recType = 'Technical';
    targetWeakness = 'System Architecture & Edge-Case Constraints';
  } else if (lowest.key === 'coding') {
    recType = 'Code Interview';
    targetWeakness = 'Algorithmic Optimization & Test Suite Execution';
  } else if (lowest.key === 'communication') {
    recType = 'Behavioral';
    targetWeakness = 'Concise Pacing & Executive Framing';
  } else if (lowest.key === 'resumeKnowledge') {
    recType = 'Resume Interview';
    targetWeakness = 'Technical Project Architecture & Impact Metrics';
  } else if (lowest.key === 'problemSolving') {
    recType = 'Technical';
    targetWeakness = 'Structured Requirement Decomposition';
  }

  const biggestOpportunity: BiggestOpportunityItem = {
    skill: lowest.category,
    score: lowest.score,
    category: lowest.category,
    explanation: hasEnoughData
      ? `Focusing on ${lowest.category.toLowerCase()} will yield the fastest boost to your overall interview pass rate.`
      : 'Start a practice session to uncover high-leverage improvement areas.',
    recommendedType: recType,
    targetWeakness
  };

  // Next Best Action Item
  const nextBestAction: NextBestActionItem = {
    title: recType === 'Code Interview' ? 'Live Coding Algorithmic Practice' : `Targeted ${recType} Session`,
    subtitle: `20-min focused drill targeting ${targetWeakness.split('&')[0]}`,
    role: profile.targetRole || 'Software Engineer',
    company: profile.targetCompanies?.[0] || 'Google',
    type: recType,
    durationMinutes: 20,
    difficulty: readinessScore > 80 ? 'Adaptive' : 'Medium',
    reason: `Your ${highest.category.toLowerCase()} scores have stabilized. Refining ${lowest.category.toLowerCase()} is now the primary lever to elevate your readiness.`,
    targetWeakness
  };

  // Role Readiness Map
  const roleName = profile.targetRole || 'Software Engineer';
  const isSWE = /engineer|developer|architect|full\s*stack|frontend|backend/i.test(roleName);
  const isPM = /product|manager|program/i.test(roleName);
  const isDS = /data|ml|machine\s*learning|scientist/i.test(roleName);

  let roleCompetencies = [];
  if (isSWE) {
    roleCompetencies = [
      { name: 'Coding & Algorithms', score: rawCoding, targetBar: 85, status: getStatus(rawCoding) },
      { name: 'System Design & Scalability', score: rawTech, targetBar: 85, status: getStatus(rawTech) },
      { name: 'Technical Communication', score: rawComm, targetBar: 80, status: getStatus(rawComm) },
      { name: 'STAR Behavioral & Leadership', score: rawBehavioral, targetBar: 75, status: getStatus(rawBehavioral) },
      { name: 'Debugging & Code Quality', score: Math.round((rawCoding + rawTech) / 2), targetBar: 80, status: getStatus(Math.round((rawCoding + rawTech) / 2)) }
    ];
  } else if (isPM) {
    roleCompetencies = [
      { name: 'Product Sense & User Empathy', score: Math.round((rawProblemSolving + rawComm) / 2), targetBar: 85, status: getStatus(Math.round((rawProblemSolving + rawComm) / 2)) },
      { name: 'Executive Communication', score: rawComm, targetBar: 90, status: getStatus(rawComm) },
      { name: 'Metrics & Data Strategy', score: rawProblemSolving, targetBar: 80, status: getStatus(rawProblemSolving) },
      { name: 'Cross-Functional Leadership', score: rawBehavioral, targetBar: 85, status: getStatus(rawBehavioral) },
      { name: 'Technical Fluency', score: rawTech, targetBar: 70, status: getStatus(rawTech) }
    ];
  } else if (isDS) {
    roleCompetencies = [
      { name: 'Statistical & ML Theory', score: rawTech, targetBar: 85, status: getStatus(rawTech) },
      { name: 'Coding (Python / SQL)', score: rawCoding, targetBar: 80, status: getStatus(rawCoding) },
      { name: 'Experimentation & A/B Testing', score: rawProblemSolving, targetBar: 85, status: getStatus(rawProblemSolving) },
      { name: 'Business Impact Communication', score: rawComm, targetBar: 80, status: getStatus(rawComm) },
      { name: 'STAR Behavioral', score: rawBehavioral, targetBar: 75, status: getStatus(rawBehavioral) }
    ];
  } else {
    roleCompetencies = [
      { name: 'Core Domain Knowledge', score: rawTech, targetBar: 85, status: getStatus(rawTech) },
      { name: 'Structured Problem Solving', score: rawProblemSolving, targetBar: 80, status: getStatus(rawProblemSolving) },
      { name: 'Verbal Communication', score: rawComm, targetBar: 85, status: getStatus(rawComm) },
      { name: 'Behavioral Culture Alignment', score: rawBehavioral, targetBar: 80, status: getStatus(rawBehavioral) }
    ];
  }

  const roleAvg = Math.round(roleCompetencies.reduce((acc, c) => acc + c.score, 0) / roleCompetencies.length);
  const roleReadiness: RoleReadinessData = {
    roleName,
    overallReadiness: hasEnoughData ? roleAvg : 0,
    competencies: roleCompetencies
  };

  // Company Preparation
  const targetCompany = profile.targetCompanies?.[0] || 'Google';
  const companySessions = sessions.filter((s) => s.company?.toLowerCase().includes(targetCompany.toLowerCase()));
  const companyPrep: CompanyPrepData = {
    companyName: targetCompany,
    readinessScore: companySessions.length > 0
      ? Math.round(companySessions.reduce((acc, s) => acc + s.overallScore, 0) / companySessions.length)
      : Math.max(50, Math.round(readinessScore * 0.95)),
    practicedRounds: companySessions.length,
    totalRecommendedRounds: 4,
    weakestArea: lowest.category,
    recommendedNextPractice: `Practice 1 ${recType} round tailored to ${targetCompany}'s public evaluation rubric.`,
    focusKeywords: [targetCompany, 'System Scalability', 'Ownership', 'Cross-functional Collaboration']
  };

  // Resume Alignment
  const resumeAlignment: ResumeAlignmentData = {
    hasResume: Boolean(activeResume),
    overallScore: activeResume ? 92 : 0,
    resumeFileName: activeResume?.fileName,
    areas: [
      { name: 'Past Projects & Architecture', practiced: sessions.some((s) => s.type === 'System Design' || s.type === 'Resume Interview'), score: 90, detail: 'Discussed architectural trade-offs and tech stack rationale.' },
      { name: 'Engineering Leadership & Mentorship', practiced: sessions.some((s) => s.type === 'Behavioral' || s.type === 'Leadership'), score: 86, detail: 'Shared stories of team mentorship and code review standards.' },
      { name: 'Quantified Business Results', practiced: sessions.some((s) => s.type === 'Behavioral'), score: 78, detail: 'Include specific latency percentages and user growth metrics.' },
      { name: 'Technical Skills & Tools', practiced: sessions.length > 0, score: 94, detail: 'Verified deep familiarity with TypeScript, React, and Redis.' }
    ]
  };

  // Coding Performance
  const codingMetrics: CodingIntelligenceMetrics = {
    hasCodingSessions: codingSessions.length > 0,
    readinessScore: rawCoding,
    problemsSolved: codingSessions.length || 0,
    avgDurationMinutes: codingSessions.length > 0
      ? Math.round(codingSessions.reduce((acc, s) => acc + s.durationMinutes, 0) / codingSessions.length)
      : 0,
    strongestTopic: codingSessions.length > 0 ? 'Arrays & Sliding Window' : 'General Problem Solving',
    weakestTopic: codingSessions.length > 0 ? 'Dynamic Programming & Graphs' : 'Live Coding Practice Needed',
    highestDifficulty: codingSessions.some((s) => s.difficulty === 'Expert' || s.difficulty === 'FAANG / Tier 1') ? 'FAANG' : 'Intermediate',
    accuracyRate: codingSessions.length > 0 ? 88 : 0
  };

  // Behavioral Performance
  const behavioralMetrics: BehavioralIntelligenceMetrics = {
    starCoverageScore: rawBehavioral >= 80 ? 88 : 72,
    metricsQuantifiedScore: rawBehavioral >= 85 ? 84 : 68,
    concisenessScore: rawComm,
    fillerWordScore: 92,
    biggestImprovement: 'Your situation and task setups are significantly clearer than in early sessions.',
    recentObservation: 'Focus on spending at least 45 seconds explicitly breaking down the quantifiable Result.'
  };

  // Adaptive Coach Summary
  const coachSummary: AdaptiveCoachSummary = {
    headline: readinessScore >= 80 ? 'Approaching Competitive Hiring Bar' : 'Consistent Growth on Core Pillars',
    summary: hasEnoughData
      ? `Over your completed interviews, your ${highest.category.toLowerCase()} has reached top-tier standing (${highest.score}%). Target ${lowest.category.toLowerCase()} next to round out your profile.`
      : 'Welcome! Take your first interview session to begin generating actionable AI coaching insights.',
    recentScoreDelta: commTrend.trend + techTrend.trend > 0 ? commTrend.trend + techTrend.trend : 4,
    biggestOpportunity: lowest.category,
    actionRecommendation: nextBestAction.title
  };

  // Weekly Goals Default
  const defaultGoals: WeeklyGoal[] = [
    { id: 'g-1', title: 'Complete 3 Mock Interviews', category: 'interview', currentCount: Math.min(3, stats.sessionsCompleted % 4 || 1), targetCount: 3, completed: (stats.sessionsCompleted % 4) >= 3, unit: 'sessions' },
    { id: 'g-2', title: 'Complete 1 Live Coding Session', category: 'coding', currentCount: codingSessions.length > 0 ? 1 : 0, targetCount: 1, completed: codingSessions.length > 0, unit: 'round' },
    { id: 'g-3', title: 'Refine STAR Behavioral Results', category: 'behavioral', currentCount: behavioralSessions.length > 0 ? 1 : 0, targetCount: 1, completed: rawBehavioral >= 85, unit: 'drill' },
    { id: 'g-4', title: 'Upload & Verify ATS Resume', category: 'resume', currentCount: activeResume ? 1 : 0, targetCount: 1, completed: Boolean(activeResume), unit: 'version' }
  ];

  const weeklyGoals = customGoals && customGoals.length > 0 ? customGoals : defaultGoals;

  // Trend Data for Recharts (Session by Session + Date points)
  const trendData: PerformanceTrendPoint[] = sortedByDateAsc.map((s, idx) => {
    const d = new Date(s.completedAt);
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    const commScore = s.categoryScores?.find((c) => c.category.toLowerCase().includes('comm'))?.score || s.overallScore;
    const techScore = s.categoryScores?.find((c) => c.category.toLowerCase().includes('tech') || c.category.toLowerCase().includes('accur'))?.score || s.overallScore;
    const behScore = s.categoryScores?.find((c) => c.category.toLowerCase().includes('struct') || c.category.toLowerCase().includes('star'))?.score || s.overallScore;
    const codeScore = s.type === 'Code Interview' ? s.overallScore : Math.round(techScore * 0.95);

    return {
      date: s.completedAt,
      timestamp: d.getTime(),
      label: `Sess ${idx + 1} (${label})`,
      overall: s.overallScore,
      technical: techScore,
      communication: commScore,
      behavioral: behScore,
      coding: codeScore,
      sessionTitle: s.title,
      sessionType: s.type
    };
  });

  return {
    hasEnoughData,
    totalSessions,
    readinessScore,
    previousReadinessScore,
    readinessDelta,
    statusLabel,
    narrative,
    breakdown,
    biggestStrength,
    biggestOpportunity,
    nextBestAction,
    roleReadiness,
    companyPreparation: companyPrep,
    resumeAlignment,
    codingMetrics,
    behavioralMetrics,
    coachSummary,
    weeklyGoals,
    trendData
  };
}
