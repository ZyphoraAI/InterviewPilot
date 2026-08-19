import React, { useState } from 'react';
import {
  Sparkles,
  Building2,
  Briefcase,
  Layers,
  Clock,
  Gauge,
  Volume2,
  Play,
  UserCheck,
  Check,
  Mic,
  MessageSquare,
  Radio,
  FileText,
  Eye,
  GraduationCap,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import {
  InterviewSetupConfig,
  InterviewType,
  InterviewDifficulty,
  ExperienceLevel,
  InterviewCoachMode
} from '../../types';
import { CompanySearchSelector } from './CompanySearchSelector';
import { CompanyPrepBriefCard } from './CompanyPrepBriefCard';
import { CustomCompanyDetails } from '../../types/company';
import { useAuth } from '../../context/AuthContext';

interface Props {
  initialRole?: string;
  initialWeakness?: string;
  initialType?: InterviewType;
  initialCoachMode?: InterviewCoachMode;
  onStart: (config: InterviewSetupConfig) => void;
}

export const InterviewSetupForm: React.FC<Props> = ({
  initialRole,
  initialWeakness,
  initialType,
  initialCoachMode,
  onStart
}) => {
  const { activeResume, isPro, usage, planLimits, checkFeatureAllowed, openUpgradeModal } = useAuth();
  const [mode, setMode] = useState<'voice' | 'text'>('voice');
  const [coachMode, setCoachMode] = useState<InterviewCoachMode>(initialCoachMode || 'coach');
  const [role, setRole] = useState(initialRole || activeResume?.targetRole || 'Senior Full Stack Engineer');
  const [industry, setIndustry] = useState('Technology');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(activeResume?.experienceLevel || 'Senior');
  const [type, setType] = useState<InterviewType>(initialType || 'Mixed');
  const [codingLanguage, setCodingLanguage] = useState<'javascript' | 'typescript' | 'python' | 'java' | 'cpp' | 'go'>('javascript');
  const [codingTopic, setCodingTopic] = useState<string>('Any Topic');
  const [company, setCompany] = useState('Google');
  const [customDetails, setCustomDetails] = useState<CustomCompanyDetails | undefined>();
  const [jobDescription, setJobDescription] = useState(activeResume?.jobDescription || '');
  const [difficulty, setDifficulty] = useState<InterviewDifficulty>('Adaptive');
  const [targetWeakness, setTargetWeakness] = useState<string>(initialWeakness || '');
  const [lengthMinutes, setLengthMinutes] = useState<10 | 20 | 30 | 45 | 60>(20);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showPrepBrief, setShowPrepBrief] = useState(false);

  const roleSuggestions = [
    'Senior Full Stack Engineer',
    'Frontend Tech Lead',
    'Product Manager',
    'Data Scientist & ML Engineer',
    'Backend Systems Engineer',
    'DevOps / SRE Manager',
    'Solution Architect'
  ];

  const handleSelectCompany = (compName: string, details?: CustomCompanyDetails) => {
    setCompany(compName);
    if (details) {
      setCustomDetails(details);
      if (details.jobDescription) setJobDescription(details.jobDescription);
      if (details.industry) setIndustry(details.industry);
    }
  };

  const handleLaunch = () => {
    // 1. Check AI Interview usage allowance
    const interviewCheck = checkFeatureAllowed('ai_interview');
    if (!interviewCheck.allowed) {
      openUpgradeModal({
        featureName: 'AI Mock Interviews',
        reason: interviewCheck.reason || 'You have reached the monthly limit of 5 free mock sessions.',
        limit: interviewCheck.limit,
        currentUsage: interviewCheck.currentUsage
      });
      return;
    }

    const finalCompany = company === 'General Interview' ? 'General Tech Firm' : company;
    onStart({
      mode,
      coachMode,
      role: role || 'Software Engineer',
      industry,
      experienceLevel,
      type,
      company: finalCompany,
      difficulty,
      lengthMinutes,
      voiceEnabled,
      jobDescription,
      targetCompany: finalCompany,
      targetWeakness: targetWeakness || undefined,
      isTargetedPractice: Boolean(targetWeakness),
      codingLanguage,
      codingTopic
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (company && company !== 'General Interview') {
      setShowPrepBrief(true);
    } else {
      handleLaunch();
    }
  };

  if (showPrepBrief && company && company !== 'General Interview') {
    return (
      <CompanyPrepBriefCard
        companyName={company}
        targetRole={role}
        experienceLevel={experienceLevel}
        interviewType={type}
        difficulty={difficulty}
        industry={industry}
        jobDescription={jobDescription}
        hasResume={Boolean(activeResume)}
        onStartInterview={handleLaunch}
        onModifySetup={() => setShowPrepBrief(false)}
      />
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8 animate-fade-in">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            Configure Your AI Mock Interview
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Customize role, company bar, and domain parameters for a realistic tier-1 interview experience.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* TARGETED WEAKNESS ALERT IF PRACTICING A SPECIFIC SKILL */}
        {targetWeakness && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-500">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Targeted Skill Practice Mode
                </span>
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  Focus Area: <strong>{targetWeakness}</strong>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTargetWeakness('')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline cursor-pointer"
            >
              Clear Focus
            </button>
          </div>
        )}

        {/* INTERVIEW COACHING MODE SELECTION */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-blue-500" />
            Interview Evaluation & Coaching Experience
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Adaptive Coach Mode */}
            <button
              type="button"
              onClick={() => setCoachMode('coach')}
              className={`p-5 rounded-2xl border text-left transition-all relative cursor-pointer ${
                coachMode === 'coach'
                  ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl ${coachMode === 'coach' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">Adaptive AI Coach Mode</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 text-white uppercase tracking-wider">
                  Recommended
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Dynamic interviewer that listens, challenges weaknesses, suggests STAR structures, and provides real-time coaching hints between questions.
              </p>
            </button>

            {/* Realistic Interview Mode */}
            <button
              type="button"
              onClick={() => setCoachMode('interview')}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                coachMode === 'interview'
                  ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`p-2 rounded-xl ${coachMode === 'interview' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Realistic Simulation Mode</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Simulates real-world hiring manager interviews without mid-session hints or interruptions. Full scorecard provided at the end.
              </p>
            </button>
          </div>
        </div>

        {/* INTERVIEW MODE SELECTION */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-blue-500" />
            Voice vs. Text Modality
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Voice Interview Card */}
            <button
              type="button"
              onClick={() => {
                setMode('voice');
                setVoiceEnabled(true);
              }}
              className={`p-5 rounded-2xl border text-left transition-all relative cursor-pointer ${
                mode === 'voice'
                  ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl ${mode === 'voice' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                    <Mic className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">Voice Interview</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500 text-white uppercase tracking-wider">
                  Recommended
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Realistic hands-free AI voice conversation. Speak naturally with the interviewer, featuring real-time speech recognition, natural TTS, filler word detection, and pace analysis.
              </p>
            </button>

            {/* Text Interview Card */}
            <button
              type="button"
              onClick={() => setMode('text')}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                mode === 'text'
                  ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`p-2 rounded-xl ${mode === 'text' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Text Interview</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Traditional typed responses with optional speech-to-text dictation assistance. Ideal for quiet environments or drafting written responses.
              </p>
            </button>
          </div>
        </div>

        {/* TARGET COMPANY SEARCH & SELECTION */}
        <CompanySearchSelector
          selectedCompanyName={company}
          onSelectCompany={handleSelectCompany}
          targetRole={role}
          onTargetRoleChange={setRole}
          jobDescription={jobDescription}
          onJobDescriptionChange={setJobDescription}
        />

        {/* Role & Quick Suggestions */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-blue-500" />
            Target Job Title / Role
          </label>
          <input
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Senior Frontend Engineer, Product Manager, Data Scientist..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {roleSuggestions.map((sug) => (
              <button
                type="button"
                key={sug}
                onClick={() => setRole(sug)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  role === sug
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {sug}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Parameters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Industry */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              Industry Sector
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Technology">Technology & Software</option>
              <option value="Finance / Fintech">Finance / Fintech</option>
              <option value="Healthcare & Biotech">Healthcare & Biotech</option>
              <option value="E-Commerce & Retail">E-Commerce & Retail</option>
              <option value="Consulting & Strategy">Consulting & Strategy</option>
              <option value="Gaming & Entertainment">Gaming & Entertainment</option>
              <option value="Hardware & Semiconductors">Hardware & Semiconductors</option>
              <option value="AI & Robotics">AI & Robotics</option>
            </select>
          </div>

          {/* Experience Level */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-blue-500" />
              Experience Level
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Student">Student</option>
              <option value="Internship">Internship</option>
              <option value="Entry Level">Entry Level (0-2 YOE)</option>
              <option value="Mid Level">Mid Level (2-5 YOE)</option>
              <option value="Senior">Senior (5-8 YOE)</option>
              <option value="Executive">Executive / Director (8+ YOE)</option>
            </select>
          </div>

          {/* Interview Type */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-500" />
              Interview Domain
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as InterviewType)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Behavioral">Behavioral (STAR Method)</option>
              <option value="Technical">Technical & System Architecture</option>
              <option value="Code Interview">Coding Interview (Algorithms, Data Structures & Sandbox Execution)</option>
              <option value="Resume Interview">Resume Interview (Deep-Dive into Candidate Resume)</option>
              <option value="Mixed">Mixed (Comprehensive Round)</option>
              <option value="HR">HR & Cultural Alignment</option>
              <option value="Leadership">Leadership & Executive Vision</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-blue-500" />
              Difficulty Bar
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as InterviewDifficulty)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Adaptive">Adaptive (Dynamic Auto-Calibrating Bar - Recommended)</option>
              <option value="Easy">Easy (Foundational & Warm-Up)</option>
              <option value="Medium">Medium (Standard Industry Bar)</option>
              <option value="Hard">Hard (Senior Rigorous Bar)</option>
              <option value="Expert">Expert (FAANG / Tier 1 Staff Bar)</option>
            </select>
          </div>
        </div>

        {/* CODING-SPECIFIC CONFIGURATION WHEN CODE INTERVIEW IS SELECTED */}
        {type === 'Code Interview' && (
          <div className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/20 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
              <h3 className="font-bold text-xs uppercase tracking-wider">
                Coding Round Configuration
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Programming Language
                </label>
                <select
                  value={codingLanguage}
                  onChange={(e) => setCodingLanguage(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="javascript">JavaScript (ES2022)</option>
                  <option value="typescript">TypeScript (5.0+)</option>
                  <option value="python">Python 3 (3.11+)</option>
                  <option value="java">Java (OpenJDK 17)</option>
                  <option value="cpp">C++ (GCC / Clang)</option>
                  <option value="go">Go (Golang)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Target Topic / Algorithmic Pattern
                </label>
                <select
                  value={codingTopic}
                  onChange={(e) => setCodingTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="Any Topic">Any Topic (Comprehensive Algorithm Match)</option>
                  <option value="Arrays & Hashing">Arrays & Hashing</option>
                  <option value="Two Pointers">Two Pointers</option>
                  <option value="Sliding Window">Sliding Window</option>
                  <option value="Stack & Queues">Stack & Queues</option>
                  <option value="Binary Search">Binary Search</option>
                  <option value="Trees & BST">Trees & BST</option>
                  <option value="Graphs & BFS/DFS">Graphs & BFS/DFS</option>
                  <option value="Dynamic Programming">Dynamic Programming</option>
                  <option value="Heap / Priority Queue">Heap / Priority Queue</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Optional Job Description Area */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            Paste Target Job Description (Optional)
          </label>
          <textarea
            rows={3}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste target job requirements, tech stack, or responsibilities to prioritize interview questions around exact team needs..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Interview Length Picker */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            Interview Duration
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { mins: 10, qs: '~3 Questions' },
              { mins: 20, qs: '~5 Questions' },
              { mins: 30, qs: '~7 Questions' },
              { mins: 45, qs: '~10 Questions' },
              { mins: 60, qs: '~12 Questions' }
            ].map((opt) => (
              <button
                type="button"
                key={opt.mins}
                onClick={() => setLengthMinutes(opt.mins as any)}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  lengthMinutes === opt.mins
                    ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                <div className="text-sm font-extrabold">{opt.mins} Mins</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.qs}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Voice & Launch Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="voiceToggle"
              checked={voiceEnabled}
              onChange={(e) => setVoiceEnabled(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
            />
            <label htmlFor="voiceToggle" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-blue-500" />
              <span>Enable AI Voice Speech Synthesis & Browser Dictation</span>
            </label>
          </div>

          <div className="flex items-center gap-2">
            {company && company !== 'General Interview' && (
              <button
                type="button"
                onClick={() => setShowPrepBrief(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>View Prep Brief</span>
              </button>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all transform active:scale-98 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch {company || 'Mock'} Interview Engine</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

