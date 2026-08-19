import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Bot,
  Pause,
  Play,
  X,
  Radio,
  ArrowRight,
  Sparkles,
  Lightbulb,
  HelpCircle,
  Activity,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Compass,
  Layers,
  Zap,
  ChevronRight,
  BookOpen,
  Check
} from 'lucide-react';
import {
  InterviewSetupConfig,
  InterviewMessage,
  AdaptivePerformanceModel,
  AnswerDetailedAnalysis
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { VoiceInterviewEngine } from './VoiceInterviewEngine';

interface Props {
  config: InterviewSetupConfig;
  initialSessionData?: {
    messages: InterviewMessage[];
    currentIndex: number;
    elapsedSeconds: number;
    performanceModel?: AdaptivePerformanceModel;
  };
  onComplete: (transcript: InterviewMessage[], durationMinutes: number) => void;
  onCancel: () => void;
}

export const ActiveInterviewEngine: React.FC<Props> = ({
  config,
  initialSessionData,
  onComplete,
  onCancel
}) => {
  const { activeResume } = useAuth();

  if (config.mode === 'voice') {
    return (
      <VoiceInterviewEngine
        config={config}
        initialSessionData={initialSessionData}
        onComplete={onComplete}
        onCancel={onCancel}
      />
    );
  }

  const totalQuestions = Math.max(3, Math.round(config.lengthMinutes / 4));
  const estimatedSecondsPerQuestion = Math.round((config.lengthMinutes * 60) / totalQuestions);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    initialSessionData?.currentIndex || 0
  );
  const [messages, setMessages] = useState<InterviewMessage[]>(
    initialSessionData?.messages || []
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialSessionData?.elapsedSeconds || 0
  );

  // Adaptive Performance Model state
  const [performanceModel, setPerformanceModel] = useState<AdaptivePerformanceModel>(
    initialSessionData?.performanceModel || {
      communication: 80,
      clarity: 80,
      confidence: 80,
      technicalKnowledge: 80,
      problemSolving: 80,
      structure: 80,
      conciseness: 80,
      reasoning: 80,
      behavioralStorytelling: 80,
      roleSpecificSkills: 80,
      companySpecificSkills: 80,
      resumeKnowledge: 80,
      overallPerformance: 80,
      detectedStrengths: [],
      detectedWeaknesses: config.targetWeakness ? [config.targetWeakness] : [],
      currentPhase: 'Warm-up',
      currentDifficulty: config.difficulty || 'Adaptive',
      adaptiveActionReason: 'Establishing baseline performance & communication caliber'
    }
  );

  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [currentCategory, setCurrentCategory] = useState<string>('General');
  const [interviewerPersona, setInterviewerPersona] = useState<string>(
    `${config.company || 'Tier-1 Tech'} Hiring Manager`
  );
  const [currentPhase, setCurrentPhase] = useState<string>('Warm-up');
  const [adaptiveReason, setAdaptiveReason] = useState<string>('');
  const [coachHint, setCoachHint] = useState<string>('');

  const [userAnswerText, setUserAnswerText] = useState<string>('');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [aiThinkingStep, setAiThinkingStep] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);

  // Coach Mode Step Review State
  const [stepReview, setStepReview] = useState<{
    score: number;
    feedback: string;
    strengths: string[];
    improvements: string[];
    recruiterExpectation?: string;
    modelAnswer?: string;
    detailedAnalysis?: AnswerDetailedAnalysis;
    nextQuestion?: string;
  } | null>(null);

  // Clarification / Hint state
  const [clarificationData, setClarificationData] = useState<{
    type: 'rephrase' | 'hint' | 'example';
    text: string;
    title: string;
  } | null>(null);
  const [isClarifying, setIsClarifying] = useState<boolean>(false);

  // Web Speech Recognition ref
  const recognitionRef = useRef<any>(null);

  // Timer Effect
  useEffect(() => {
    if (isPaused || isAiThinking || Boolean(stepReview)) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, isAiThinking, stepReview]);

  // Auto-save local storage state
  useEffect(() => {
    const activeState = {
      config,
      messages,
      currentIndex: currentQuestionIndex,
      elapsedSeconds,
      performanceModel
    };
    localStorage.setItem('interviewpilot_active_session', JSON.stringify(activeState));
  }, [config, messages, currentQuestionIndex, elapsedSeconds, performanceModel]);

  // Load first / next question
  useEffect(() => {
    fetchNextQuestion();
  }, [currentQuestionIndex]);

  const fetchNextQuestion = async () => {
    setIsAiThinking(true);
    setClarificationData(null);

    const steps = [
      "Evaluating previous responses & performance signals...",
      `Calibrating ${config.company || 'Tier-1'} interview rubric...`,
      "Selecting optimal difficulty & domain topic...",
      "Synthesizing adaptive interviewer question..."
    ];

    let stepIdx = 0;
    setAiThinkingStep(steps[0]);
    const stepInterval = setInterval(() => {
      stepIdx = (stepIdx + 1) % steps.length;
      setAiThinkingStep(steps[stepIdx]);
    }, 600);

    try {
      const response = await fetch('/api/interview/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: config.role,
          industry: config.industry,
          experienceLevel: config.experienceLevel,
          type: config.type,
          company: config.company,
          difficulty: config.difficulty,
          lengthMinutes: config.lengthMinutes,
          jobDescription: config.jobDescription,
          questionNumber: currentQuestionIndex + 1,
          totalQuestions,
          resumeContext: activeResume,
          performanceModel,
          currentPhase,
          targetWeakness: config.targetWeakness,
          coachMode: config.coachMode || 'coach',
          history: messages.map((m) => ({
            question: m.question,
            answer: m.userAnswer,
            category: m.category
          }))
        })
      });

      const data = await response.json();
      clearInterval(stepInterval);
      setIsAiThinking(false);

      if (data.success && data.question) {
        setCurrentQuestion(data.question);
        setCurrentCategory(data.category || `${config.type} Focus`);
        if (data.interviewerPersona) {
          setInterviewerPersona(data.interviewerPersona);
        }
        if (data.phase) {
          setCurrentPhase(data.phase);
        }
        if (data.adaptiveReason) {
          setAdaptiveReason(data.adaptiveReason);
        }
        if (data.coachHint) {
          setCoachHint(data.coachHint);
        }
        if (data.performanceModel) {
          setPerformanceModel(data.performanceModel);
        }

        if (config.voiceEnabled && 'speechSynthesis' in window) {
          speakText(data.question);
        }
      } else {
        throw new Error(data.error || 'Failed to fetch question');
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      setIsAiThinking(false);
      console.warn("API fetch fallback triggered:", err);
      const fallbackQ = `As a ${config.experienceLevel} ${config.role} at ${config.company}, tell me about a critical engineering challenge you led under high pressure. How did you handle tradeoffs?`;
      setCurrentQuestion(fallbackQ);
      setCurrentCategory(`${config.type} Focus`);
    }
  };

  // Clarification / Hint Handler
  const handleRequestClarification = async (clarifyType: 'rephrase' | 'hint' | 'example') => {
    setIsClarifying(true);
    try {
      const res = await fetch('/api/interview/clarify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion,
          category: currentCategory,
          type: clarifyType,
          role: config.role,
          company: config.company
        })
      });
      const data = await res.json();
      if (data.success && data.clarification) {
        const titleMap = {
          hint: '💡 Strategic Coach Hint',
          rephrase: '🔄 Simplified Question Explanation',
          example: '📋 Real-World Example Context'
        };
        setClarificationData({
          type: clarifyType,
          text: data.clarification,
          title: titleMap[clarifyType]
        });
      }
    } catch (e) {
      console.warn("Clarification error:", e);
      setClarificationData({
        type: clarifyType,
        text: "Focus on structured reasoning: state your high-level approach first, mention tradeoffs, and support your claims with a concrete example.",
        title: "💡 Coach Tip"
      });
    } finally {
      setIsClarifying(false);
    }
  };

  // Text-to-Speech handler
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speakText(currentQuestion);
    }
  };

  // Web Speech API Voice Dictation
  const toggleListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Browser speech recognition is not supported in this browser. You can type your answer directly.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
    } else {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
          let transcript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setUserAnswerText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        };
        recognition.onerror = (event: any) => {
          if (event?.error !== 'not-allowed') {
            console.warn("Speech recognition notice:", event?.error);
          }
          setIsListening(false);
        };
        recognition.onend = () => setIsListening(false);

        recognitionRef.current = recognition;
        recognition.start();
      } catch (e: any) {
        console.warn("Speech recognition notice:", e?.message || e);
        setIsListening(false);
      }
    }
  };

  // Submit current answer & evaluate step
  const handleNextSubmit = async () => {
    if (!userAnswerText.trim()) {
      alert("Please enter or speak your answer before submitting.");
      return;
    }

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (recognitionRef.current) recognitionRef.current.stop();

    const submittedAnswer = userAnswerText.trim();
    setUserAnswerText('');
    setIsAiThinking(true);
    setAiThinkingStep("Analyzing response caliber & updating skill model...");

    try {
      const response = await fetch('/api/interview/step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: config.role,
          industry: config.industry,
          experienceLevel: config.experienceLevel,
          type: config.type,
          company: config.company,
          difficulty: config.difficulty,
          questionNumber: currentQuestionIndex + 1,
          totalQuestions,
          currentQuestion,
          currentCategory,
          interviewerPersona,
          userAnswer: submittedAnswer,
          resumeContext: activeResume,
          jobDescription: config.jobDescription,
          performanceModel,
          currentPhase,
          targetWeakness: config.targetWeakness,
          history: messages.map((m) => ({
            question: m.question,
            answer: m.userAnswer,
            category: m.category
          }))
        })
      });

      const data = await response.json();
      setIsAiThinking(false);

      const newMessage: InterviewMessage = {
        questionNumber: currentQuestionIndex + 1,
        question: currentQuestion,
        category: currentCategory,
        interviewerPersona,
        userAnswer: submittedAnswer,
        timestamp: new Date().toLocaleTimeString(),
        feedback: data.feedback,
        score: data.score,
        strengths: data.strengths,
        improvements: data.improvements,
        recruiterExpectation: data.recruiterExpectation,
        modelAnswer: data.modelAnswer,
        adaptiveReason: data.adaptiveReason,
        detailedAnalysis: data.detailedAnalysis,
        coachHint: data.coachHint,
        phase: currentPhase
      };

      const updatedMessages = [...messages, newMessage];
      setMessages(updatedMessages);

      if (data.performanceModel) {
        setPerformanceModel(data.performanceModel);
      }

      // If Coach Mode is active, show the interactive step review card
      if (config.coachMode === 'coach') {
        setStepReview({
          score: data.score || 85,
          feedback: data.feedback || "Solid response with clear logical reasoning.",
          strengths: data.strengths || ["Structured reasoning"],
          improvements: data.improvements || ["Quantify specific business impact"],
          recruiterExpectation: data.recruiterExpectation,
          modelAnswer: data.modelAnswer,
          detailedAnalysis: data.detailedAnalysis,
          nextQuestion: data.nextQuestion
        });
      } else {
        advanceNext(updatedMessages);
      }
    } catch (err: any) {
      setIsAiThinking(false);
      console.warn("Step submission fallback:", err);
      const newMessage: InterviewMessage = {
        questionNumber: currentQuestionIndex + 1,
        question: currentQuestion,
        category: currentCategory,
        interviewerPersona,
        userAnswer: submittedAnswer,
        timestamp: new Date().toLocaleTimeString()
      };
      const updatedMessages = [...messages, newMessage];
      setMessages(updatedMessages);
      advanceNext(updatedMessages);
    }
  };

  const advanceNext = (updatedMessages: InterviewMessage[]) => {
    setStepReview(null);
    setClarificationData(null);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      localStorage.removeItem('interviewpilot_active_session');
      const durationMins = Math.max(1, Math.round(elapsedSeconds / 60));
      onComplete(updatedMessages, durationMins);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const remainingSeconds = Math.max(0, totalQuestions * estimatedSecondsPerQuestion - elapsedSeconds);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-8">
      {/* Top Control Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 text-white space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 text-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-100 text-sm">
                {config.company} • {config.type} Round
              </span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
                Phase: {currentPhase}
              </span>
              {config.coachMode === 'coach' && (
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Coach Mode Active
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Role: <strong className="text-white">{config.role}</strong> ({config.experienceLevel})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>Elapsed: {formatTime(elapsedSeconds)}</span>
              <span className="text-slate-700">|</span>
              <span className="text-slate-400">Est. Left: {formatTime(remainingSeconds)}</span>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              title={isPaused ? "Resume Session" : "Pause Session"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
            </button>

            <button
              onClick={() => setShowExitModal(true)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Exit Session"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Progress Bar & Adaptive Skill Status */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-blue-400">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="text-slate-400">Live Skill Caliber:</span>
              <span className="font-bold text-emerald-400">{performanceModel.overallPerformance}%</span>
            </div>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 rounded-full"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Paused Banner */}
      {isPaused && (
        <div className="bg-amber-950/40 border border-amber-800/80 rounded-2xl p-4 text-center space-y-2 animate-fade-in">
          <p className="text-xs font-semibold text-amber-400 flex items-center justify-center gap-1.5">
            <Pause className="w-3.5 h-3.5" /> Session Paused
          </p>
          <button
            onClick={() => setIsPaused(false)}
            className="px-4 py-1.5 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-amber-400 cursor-pointer"
          >
            Resume Interview
          </button>
        </div>
      )}

      {/* Adaptive Reason Pill */}
      {adaptiveReason && (
        <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-2.5 text-xs text-indigo-700 dark:text-indigo-300">
          <TrendingUp className="w-4 h-4 text-indigo-500 shrink-0" />
          <span>
            <strong>Adaptive Trajectory:</strong> {adaptiveReason}
          </span>
        </div>
      )}

      {/* AI Question Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 dark:text-white block">{interviewerPersona}</span>
              <span className="text-xs text-slate-500">Domain: {currentCategory}</span>
            </div>
          </div>

          <button
            onClick={toggleSpeech}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              isSpeaking
                ? 'bg-blue-50 dark:bg-blue-950 border-blue-300 dark:border-blue-800 text-blue-600 dark:text-blue-400'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isSpeaking ? 'Mute Audio' : 'Read Question'}</span>
          </button>
        </div>

        {/* AI Question Content / Thinking State */}
        {isAiThinking ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-7 h-7 mx-auto border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-semibold text-slate-500">{aiThinkingStep}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
              "{currentQuestion}"
            </p>

            {/* Coach Hint Callout (in Coach Mode) */}
            {config.coachMode === 'coach' && coachHint && (
              <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 flex items-start gap-2.5 text-xs text-blue-900 dark:text-blue-200">
                <Lightbulb className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-blue-600 dark:text-blue-400">Coach Guidance:</strong>
                  {coachHint}
                </div>
              </div>
            )}

            {/* Clarification & Hint Toolbar (Coach Mode) */}
            {config.coachMode === 'coach' && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-400">Need guidance?</span>
                <button
                  type="button"
                  onClick={() => handleRequestClarification('hint')}
                  disabled={isClarifying}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>Give a Hint</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestClarification('rephrase')}
                  disabled={isClarifying}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                  <span>Explain Simpler</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestClarification('example')}
                  disabled={isClarifying}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Give Example</span>
                </button>
              </div>
            )}

            {/* Clarification Display */}
            {clarificationData && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    {clarificationData.title}
                  </span>
                  <button
                    onClick={() => setClarificationData(null)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {clarificationData.text}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Answer Input & Voice Dictation Box */}
      {!stepReview && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-blue-500" />
              Your Response:
            </label>

            <button
              onClick={toggleListening}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isListening
                  ? 'bg-rose-50 dark:bg-rose-950 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 animate-pulse'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {isListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              <span>{isListening ? 'Stop Recording' : 'Voice Dictation'}</span>
            </button>
          </div>

          <textarea
            rows={5}
            value={userAnswerText}
            onChange={(e) => setUserAnswerText(e.target.value)}
            placeholder="Structure your answer (Situation, Task, Action, Result) or type your architectural proposal..."
            className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
          />

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{userAnswerText.trim().split(/\s+/).filter(Boolean).length} words</span>
            <span>Auto-saving draft locally</span>
          </div>

          {/* Action Controls */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
            <button
              onClick={() => setUserAnswerText('')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
            >
              Clear Draft
            </button>

            <button
              onClick={handleNextSubmit}
              disabled={isAiThinking || !userAnswerText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-lg shadow-blue-500/25"
            >
              <span>{currentQuestionIndex < totalQuestions - 1 ? 'Submit & Evaluate' : 'Submit & Finish Session'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Interactive Coach Mode Step Review Card */}
      {stepReview && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white space-y-6 shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Question {currentQuestionIndex + 1} Coach Evaluation</h3>
                <p className="text-xs text-slate-400">Immediate feedback & structural breakdown before next question</p>
              </div>
            </div>

            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Question Score</span>
              <span className="text-xl font-black text-emerald-400">{stepReview.score}/100</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/20 text-xs sm:text-sm text-blue-100 leading-relaxed">
            <strong className="text-blue-400 block font-bold mb-1">Feedback:</strong>
            "{stepReview.feedback}"
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase">
                <CheckCircle2 className="w-4 h-4" /> Strong Elements
              </span>
              <ul className="space-y-1 text-xs text-slate-200">
                {stepReview.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase">
                <AlertTriangle className="w-4 h-4" /> Recommended Improvement
              </span>
              <ul className="space-y-1 text-xs text-slate-200">
                {stepReview.improvements.map((imp, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recruiter Expectation */}
          {stepReview.recruiterExpectation && (
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
              <span className="font-bold text-indigo-400 uppercase tracking-wider block">
                Recruiter Expectation Bar:
              </span>
              <p className="text-slate-300 leading-relaxed">
                {stepReview.recruiterExpectation}
              </p>
            </div>
          )}

          {/* Action button to proceed */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => advanceNext(messages)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-blue-500/25 cursor-pointer"
            >
              <span>{currentQuestionIndex < totalQuestions - 1 ? 'Proceed to Next Question' : 'Complete & Generate Report'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Exit Active Interview?</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Your session progress will be preserved in draft history so you can resume anytime.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Continue
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
