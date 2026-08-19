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
  ChevronRight,
  BookOpen,
  Check,
  Maximize2,
  Minimize2,
  RotateCcw,
  Command,
  Hourglass
} from 'lucide-react';
import {
  InterviewSetupConfig,
  InterviewMessage,
  AdaptivePerformanceModel,
  AnswerDetailedAnalysis
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { VoiceInterviewEngine } from './VoiceInterviewEngine';
import { InterviewStateBadge, InterviewVisualState } from './InterviewStateBadge';
import { STARCoachingVisualizer } from './STARCoachingVisualizer';
import { InterviewContextSidebar } from './InterviewContextSidebar';
import { WaveformVisualizer } from './WaveformVisualizer';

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
    `${config.company || 'Tier-1 Tech'} Hiring Bar Lead`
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
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);

  // Thinking / Prep Timer
  const [prepTimeRemaining, setPrepTimeRemaining] = useState<number | null>(null);
  const prepTimerRef = useRef<any>(null);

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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Timer Effect
  useEffect(() => {
    if (isPaused || isAiThinking || Boolean(stepReview)) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, isAiThinking, stepReview]);

  // Prep Timer Countdown Effect
  useEffect(() => {
    if (prepTimeRemaining === null) return;
    if (prepTimeRemaining <= 0) {
      setPrepTimeRemaining(null);
      return;
    }
    const timer = setInterval(() => {
      setPrepTimeRemaining((prev) => (prev !== null && prev > 0 ? prev - 1 : null));
    }, 1000);
    return () => clearInterval(timer);
  }, [prepTimeRemaining]);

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

  // Global Keyboard Shortcuts (⌘+Enter / Ctrl+Enter to submit, Esc to toggle focus)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!isAiThinking && userAnswerText.trim() && !stepReview) {
          handleNextSubmit();
        }
      } else if (e.key === 'Escape') {
        setIsFocusMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [userAnswerText, isAiThinking, stepReview]);

  const fetchNextQuestion = async () => {
    setIsAiThinking(true);
    setClarificationData(null);
    setPrepTimeRemaining(null);

    const steps = [
      "Analyzing previous responses...",
      `Calibrating ${config.company || 'Tier-1'} interview rubric...`,
      "Selecting target difficulty & category...",
      "Generating tailored interview question..."
    ];

    let stepIdx = 0;
    setAiThinkingStep(steps[0]);
    const stepInterval = setInterval(() => {
      stepIdx = (stepIdx + 1) % steps.length;
      setAiThinkingStep(steps[stepIdx]);
    }, 500);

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

      clearInterval(stepInterval);
      const data = await response.json();
      setIsAiThinking(false);

      if (data.success && data.question) {
        setCurrentQuestion(data.question);
        setCurrentCategory(data.category || `${config.type} Focus`);
        if (data.interviewerPersona) setInterviewerPersona(data.interviewerPersona);
        if (data.phase) setCurrentPhase(data.phase);
        if (data.adaptiveReason) setAdaptiveReason(data.adaptiveReason);
        if (data.coachHint) setCoachHint(data.coachHint);
        if (data.performanceModel) setPerformanceModel(data.performanceModel);
      } else {
        throw new Error(data.error || 'Failed to fetch question');
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      setIsAiThinking(false);
      console.warn("Question fetch fallback:", err);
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
          hint: 'Strategic Coach Hint',
          rephrase: 'Clarified Question Explanation',
          example: 'Example Context'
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
        text: "Focus on structured reasoning: state your high-level approach first, articulate tradeoffs, and ground your points with a concrete example.",
        title: "Coach Guidance"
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
      alert("Please enter or dictate your answer before submitting.");
      return;
    }

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (recognitionRef.current) recognitionRef.current.stop();

    const submittedAnswer = userAnswerText.trim();
    setUserAnswerText('');
    setIsAiThinking(true);
    setAiThinkingStep("Evaluating response caliber against rubric...");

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

  const visualState: InterviewVisualState = isAiThinking
    ? 'analyzing'
    : isSpeaking
    ? 'asking'
    : isListening
    ? 'listening'
    : stepReview
    ? 'feedback'
    : 'ready';

  return (
    <div className={`w-full ${isFocusMode ? 'max-w-4xl' : 'max-w-7xl'} mx-auto transition-all duration-300`}>
      {/* Top Workspace Bar */}
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#e5e7eb] dark:border-[#30363d]">
        <div className="flex items-center gap-3">
          <InterviewStateBadge
            state={visualState}
            personaTitle={interviewerPersona}
            isSpeaking={isSpeaking}
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Audio read-aloud toggle */}
          <button
            onClick={toggleSpeech}
            className={`p-2 rounded-lg border transition-colors cursor-pointer text-xs flex items-center gap-1.5 ${
              isSpeaking
                ? 'bg-[#e2dfff] dark:bg-[#3525cd]/25 border-[#3525cd]/40 text-[#3525cd] dark:text-[#c3c0ff]'
                : 'bg-white dark:bg-[#161b22] border-[#e5e7eb] dark:border-[#30363d] text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d]'
            }`}
            title={isSpeaking ? 'Stop Audio' : 'Listen to Question'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isSpeaking ? 'Mute' : 'Audio'}</span>
          </button>

          {/* Pause / Resume */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-2 rounded-lg bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
            title={isPaused ? "Resume Session" : "Pause Session"}
          >
            {isPaused ? <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-500" />}
          </button>

          {/* Focus Mode Toggle */}
          <button
            onClick={() => setIsFocusMode(!isFocusMode)}
            className="p-2 rounded-lg bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] text-[#596374] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
            title={isFocusMode ? "Exit Focus Mode (Esc)" : "Focus Mode (Esc)"}
          >
            {isFocusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Exit Modal Trigger */}
          <button
            onClick={() => setShowExitModal(true)}
            className="p-2 rounded-lg bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] text-[#596374] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
            title="Exit Session"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Workspace Layout (2 Columns on Desktop when not in Focus Mode) */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left / Center Dominant Arena */}
        <div className="flex-1 w-full space-y-6">
          {/* Paused Session Notice */}
          {isPaused && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-800 dark:text-amber-300 animate-fade-in">
              <span className="font-semibold flex items-center gap-2">
                <Pause className="w-4 h-4" /> Session paused. Timers and recording are temporarily on hold.
              </span>
              <button
                onClick={() => setIsPaused(false)}
                className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 cursor-pointer"
              >
                Resume
              </button>
            </div>
          )}

          {/* Interviewer & Question Area */}
          <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 sm:p-8 space-y-5 shadow-2xs">
            {/* Category & Step Header */}
            <div className="flex items-center justify-between text-xs pb-3 border-b border-[#e5e7eb] dark:border-[#30363d]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] font-semibold text-[11px]">
                  {currentCategory}
                </span>
                <span className="text-[#596374] dark:text-[#8b949e]">•</span>
                <span className="text-[#596374] dark:text-[#8b949e] font-medium">
                  Round: <strong className="text-[#191c1d] dark:text-white">{config.type}</strong>
                </span>
              </div>

              {/* Prep Timer Action */}
              <div className="flex items-center gap-2">
                {prepTimeRemaining !== null ? (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-mono">
                    <Hourglass className="w-3.5 h-3.5 animate-pulse" />
                    <span>Prep Time: {prepTimeRemaining}s</span>
                    <button
                      onClick={() => setPrepTimeRemaining(null)}
                      className="ml-1 text-[10px] underline hover:text-amber-900 cursor-pointer"
                    >
                      Skip
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setPrepTimeRemaining(30)}
                    className="text-xs text-[#596374] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors cursor-pointer flex items-center gap-1"
                    title="Take 30 seconds to structure your thoughts"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>30s Thinking Time</span>
                  </button>
                )}
              </div>
            </div>

            {/* Question Text / Thinking State */}
            {isAiThinking ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-8 h-8 mx-auto border-2 border-[#3525cd] border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-semibold text-[#596374] dark:text-[#8b949e]">
                  {aiThinkingStep}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-lg sm:text-2xl font-bold text-[#191c1d] dark:text-white leading-relaxed tracking-tight">
                  "{currentQuestion}"
                </p>

                {/* Coach Mode Hint Pill */}
                {config.coachMode === 'coach' && coachHint && (
                  <div className="p-3.5 rounded-lg bg-[#e2dfff]/30 dark:bg-[#3525cd]/10 border border-[#c7c4d8] dark:border-[#3525cd]/25 flex items-start gap-2.5 text-xs text-[#191c1d] dark:text-[#c3c0ff]">
                    <Lightbulb className="w-4 h-4 text-[#3525cd] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-[#3525cd] dark:text-[#c3c0ff]">Coach Prompt Guidance:</strong>
                      <span className="text-[#464555] dark:text-[#8b949e]">{coachHint}</span>
                    </div>
                  </div>
                )}

                {/* Coach Guidance Tools */}
                {config.coachMode === 'coach' && !stepReview && (
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#596374] dark:text-[#8b949e]">
                      Need assistance?
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRequestClarification('hint')}
                      disabled={isClarifying}
                      className="px-2.5 py-1 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>Give a Hint</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRequestClarification('rephrase')}
                      disabled={isClarifying}
                      className="px-2.5 py-1 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-[#3525cd]" />
                      <span>Simplify Question</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRequestClarification('example')}
                      disabled={isClarifying}
                      className="px-2.5 py-1 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Real-World Context</span>
                    </button>
                  </div>
                )}

                {/* Clarification Output */}
                {clarificationData && (
                  <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] space-y-1.5 text-xs animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#191c1d] dark:text-white flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#3525cd]" />
                        {clarificationData.title}
                      </span>
                      <button
                        onClick={() => setClarificationData(null)}
                        className="text-[#596374] hover:text-[#191c1d] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[#464555] dark:text-[#8b949e] leading-relaxed">
                      {clarificationData.text}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Response Box (When not in step review) */}
          {!stepReview ? (
            <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5e7eb] dark:border-[#30363d]">
                <div className="flex items-center gap-2">
                  <Radio className={`w-3.5 h-3.5 ${isListening ? 'text-emerald-500 animate-pulse' : 'text-[#3525cd]'}`} />
                  <label className="text-xs font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
                    Candidate Response
                  </label>
                </div>

                {/* Voice Dictation Toggle */}
                <button
                  onClick={toggleListening}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isListening
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 animate-pulse'
                      : 'bg-[#f3f4f5] dark:bg-[#21262d] border-[#e5e7eb] dark:border-[#30363d] text-[#191c1d] dark:text-[#f0f6fc]'
                  }`}
                >
                  {isListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                  <span>{isListening ? 'Recording (Click to stop)' : 'Voice Dictation'}</span>
                </button>
              </div>

              {/* Text Area */}
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  rows={6}
                  value={userAnswerText}
                  onChange={(e) => setUserAnswerText(e.target.value)}
                  placeholder="Structure your answer clearly (Situation, Task, Action, Result) or outline your architectural proposal..."
                  className="w-full p-4 rounded-lg border border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-[#191c1d] dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#3525cd] leading-relaxed transition-all resize-y min-h-[140px]"
                />
              </div>

              {/* Status and Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#596374] dark:text-[#8b949e]">
                <div className="flex items-center gap-4">
                  <span>
                    Words: <strong className="text-[#191c1d] dark:text-white">{userAnswerText.trim().split(/\s+/).filter(Boolean).length}</strong>
                  </span>
                  <span>
                    Characters: <strong className="text-[#191c1d] dark:text-white">{userAnswerText.length}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  {userAnswerText && (
                    <button
                      onClick={() => setUserAnswerText('')}
                      className="text-xs text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  )}

                  <button
                    onClick={handleNextSubmit}
                    disabled={isAiThinking || !userAnswerText.trim()}
                    className="btn-stitch-primary px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
                  >
                    <span>
                      {currentQuestionIndex < totalQuestions - 1 ? 'Submit & Evaluate' : 'Submit & Finish Interview'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Turn-by-Turn STAR Coaching Feedback Card */
            <STARCoachingVisualizer
              score={stepReview.score}
              feedback={stepReview.feedback}
              strengths={stepReview.strengths}
              improvements={stepReview.improvements}
              recruiterExpectation={stepReview.recruiterExpectation}
              modelAnswer={stepReview.modelAnswer}
              detailedAnalysis={stepReview.detailedAnalysis}
              isBehavioral={config.type === 'Behavioral' || config.type === 'Leadership'}
              questionNumber={currentQuestionIndex + 1}
              onProceed={() => advanceNext(messages)}
              isLastQuestion={currentQuestionIndex >= totalQuestions - 1}
            />
          )}
        </div>

        {/* Right Collapsible Interview Context Sidebar (Hidden in Focus Mode) */}
        {!isFocusMode && (
          <InterviewContextSidebar
            config={config}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={totalQuestions}
            elapsedSeconds={elapsedSeconds}
            remainingSeconds={remainingSeconds}
            performanceModel={performanceModel}
            currentPhase={currentPhase}
            adaptiveReason={adaptiveReason}
            isFocusMode={isFocusMode}
            onToggleFocusMode={() => setIsFocusMode(!isFocusMode)}
            formatTime={formatTime}
          />
        )}
      </div>

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl p-6 max-w-sm w-full space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-[#191c1d] dark:text-white">
              Exit Active Interview?
            </h3>
            <p className="text-xs text-[#596374] dark:text-[#8b949e] leading-relaxed">
              Your interview draft and progress have been saved locally. You can resume anytime from your practice arena.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc] hover:bg-[#e5e7eb] cursor-pointer"
              >
                Continue Interview
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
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
