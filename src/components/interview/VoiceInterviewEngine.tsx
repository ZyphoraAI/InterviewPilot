import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Volume1,
  Play,
  Pause,
  RotateCcw,
  Clock,
  Sparkles,
  Bot,
  X,
  ArrowRight,
  AlertCircle,
  Radio,
  Edit3,
  Check,
  RefreshCw,
  Trash2,
  Square,
  Activity,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  TrendingUp,
  Target,
  Maximize2,
  Minimize2,
  Hourglass
} from 'lucide-react';
import {
  InterviewSetupConfig,
  InterviewMessage,
  AdaptivePerformanceModel,
  AnswerDetailedAnalysis
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { detectFillerWords, countWords } from '../../lib/voiceAnalysis';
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

type AnswerState = 'idle' | 'listening' | 'reviewing' | 'analyzing' | 'feedback_step';

export const VoiceInterviewEngine: React.FC<Props> = ({
  config,
  initialSessionData,
  onComplete,
  onCancel
}) => {
  const { activeResume } = useAuth();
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
      adaptiveActionReason: 'Calibrating voice cadence and communication baseline'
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

  // Core Flow State
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [aiSpeechStatus, setAiSpeechStatus] = useState<'idle' | 'speaking'>('idle');
  const [apiError, setApiError] = useState<string | null>(null);
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);

  // Prep Time Remaining
  const [prepTimeRemaining, setPrepTimeRemaining] = useState<number | null>(null);

  // Per-step AI Feedback state
  const [currentStepFeedback, setCurrentStepFeedback] = useState<{
    feedback: string;
    score: number;
    strengths: string[];
    improvements: string[];
    recruiterExpectation?: string;
    modelAnswer?: string;
    detailedAnalysis?: AnswerDetailedAnalysis;
    shouldFollowUp?: boolean;
    nextQuestion?: string;
    nextCategory?: string;
    nextPersona?: string;
    interviewComplete?: boolean;
  } | null>(null);

  // Transcript states
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [editableTranscript, setEditableTranscript] = useState<string>('');
  const [isEditingManually, setIsEditingManually] = useState<boolean>(false);
  const [useTextModeFallback, setUseTextModeFallback] = useState<boolean>(false);

  // Recording Timer State
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const recordingTimerRef = useRef<any>(null);

  // Permissions & Compatibility
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [micPermissionState, setMicPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [showPermissionHelp, setShowPermissionHelp] = useState<boolean>(false);

  // Web Audio API Activity visualizer state
  const [audioLevel, setAudioLevel] = useState<number>(0); // 0 to 100
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Audio Playback / Audio URL
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Speech Recognition & Synthesis refs
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef<boolean>(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Audio output controls
  const [volume, setVolume] = useState<number>(1);
  const [isAiMuted, setIsAiMuted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);

  // 1. Check Browser Speech Recognition support on mount
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setUseTextModeFallback(true);
    }
  }, []);

  // 2. Global Interview Timer
  useEffect(() => {
    if (isPaused || isAiThinking || answerState === 'feedback_step') return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, isAiThinking, answerState]);

  // 3. Prep Timer countdown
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

  // 4. Auto-save session state to local storage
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

  // 5. Cleanup on unmount or tab hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopListening();
        stopAiSpeech();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopListening();
      stopAiSpeech();
      cleanupAudioContext();
    };
  }, []);

  // 6. Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFocusMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 7. Initial question load
  useEffect(() => {
    fetchFirstQuestion();
  }, []);

  const fetchFirstQuestion = async () => {
    setIsAiThinking(true);
    setApiError(null);
    setPrepTimeRemaining(null);
    stopAiSpeech();
    stopListening();
    resetAnswerState();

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
      setIsAiThinking(false);

      if (data.success && data.question) {
        setCurrentQuestion(data.question);
        setCurrentCategory(data.category || `${config.type} Focus`);
        if (data.interviewerPersona) setInterviewerPersona(data.interviewerPersona);
        if (data.phase) setCurrentPhase(data.phase);
        if (data.adaptiveReason) setAdaptiveReason(data.adaptiveReason);
        if (data.coachHint) setCoachHint(data.coachHint);
        if (data.performanceModel) setPerformanceModel(data.performanceModel);
        speakQuestionAloud(data.question);
      } else {
        throw new Error(data.error || 'Failed to fetch question');
      }
    } catch (err: any) {
      setIsAiThinking(false);
      console.warn("Initial question fallback:", err);
      const fallbackQ = `Welcome to your ${config.type} interview for the ${config.role} position at ${config.company}. To begin, tell me about a critical engineering or leadership challenge you tackled recently. How did you formulate your strategy and measure success?`;
      setCurrentQuestion(fallbackQ);
      setCurrentCategory(`${config.type} Focus`);
      speakQuestionAloud(fallbackQ);
    }
  };

  const resetAnswerState = () => {
    setAnswerState('idle');
    setFinalTranscript('');
    setInterimTranscript('');
    setEditableTranscript('');
    setIsEditingManually(false);
    setRecordingSeconds(0);
    setRecordedAudioUrl(null);
    setCurrentStepFeedback(null);
    isListeningRef.current = false;
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
    }
  };

  // Text-To-Speech for AI Interviewer
  const speakQuestionAloud = (text: string) => {
    if (!('speechSynthesis' in window) || isAiMuted) {
      setAiSpeechStatus('idle');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.volume = volume;
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      utterance.onstart = () => setAiSpeechStatus('speaking');
      utterance.onend = () => setAiSpeechStatus('idle');
      utterance.onerror = () => setAiSpeechStatus('idle');

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      setAiSpeechStatus('idle');
    }
  };

  const stopAiSpeech = () => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    setAiSpeechStatus('idle');
  };

  // Web Audio API volume visualizer
  const setupAudioContext = (stream: MediaStream) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const audioCtx = new AudioCtx();
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = audioCtx;
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        const normalized = Math.min(100, Math.round((avg / 128) * 100));
        setAudioLevel(normalized);

        animationFrameRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (e) {
      console.warn("Web Audio API visualizer notice:", e);
    }
  };

  const cleanupAudioContext = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
    analyserRef.current = null;
    setAudioLevel(0);
  };

  // START ANSWER
  const handleStartAnswer = async () => {
    stopAiSpeech();
    setApiError(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setUseTextModeFallback(true);
      setAnswerState('reviewing');
      return;
    }

    try {
      let stream: MediaStream | null = null;
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;
          setMicPermissionState('granted');
          setShowPermissionHelp(false);
          setupAudioContext(stream);

          try {
            audioChunksRef.current = [];
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.ondataavailable = (e) => {
              if (e.data.size > 0) audioChunksRef.current.push(e.data);
            };
            mediaRecorder.onstop = () => {
              const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
              if (audioBlob.size > 0) {
                const url = URL.createObjectURL(audioBlob);
                setRecordedAudioUrl(url);
              }
            };
            mediaRecorder.start();
            mediaRecorderRef.current = mediaRecorder;
          } catch (recErr) {
            console.warn("MediaRecorder notice:", recErr);
          }
        } catch (micErr: any) {
          console.warn("Microphone access denied:", micErr);
          setMicPermissionState('denied');
          setShowPermissionHelp(true);
          setUseTextModeFallback(true);
          setAnswerState('reviewing');
          return;
        }
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      isListeningRef.current = true;

      recognition.onstart = () => {
        setAnswerState('listening');
        setRecordingSeconds(0);
        if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1);
        }, 1000);
      };

      recognition.onresult = (event: any) => {
        let accumulatedFinal = '';
        let currentInterim = '';

        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript || '';
          if (result.isFinal) {
            accumulatedFinal += text + ' ';
          } else {
            currentInterim += text;
          }
        }

        setFinalTranscript(accumulatedFinal.trim());
        setInterimTranscript(currentInterim);
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicPermissionState('denied');
          setShowPermissionHelp(true);
          setUseTextModeFallback(true);
          setAnswerState('reviewing');
        } else {
          console.warn("Speech recognition notice:", event.error);
        }
      };

      recognition.onend = () => {
        if (isListeningRef.current) {
          try {
            recognition.start();
          } catch (e) {}
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn("Speech recognition initialization notice:", err);
      setMicPermissionState('denied');
      setShowPermissionHelp(true);
      setUseTextModeFallback(true);
      setAnswerState('reviewing');
      stopListening();
    }
  };

  // STOP ANSWER
  const handleStopAnswer = () => {
    isListeningRef.current = false;
    stopListening();
    if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);

    const fullText = (finalTranscript + (interimTranscript ? ' ' + interimTranscript : '')).trim();
    setFinalTranscript(fullText);
    setInterimTranscript('');
    setEditableTranscript(fullText);
    setAnswerState('reviewing');
  };

  const stopListening = () => {
    isListeningRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    cleanupAudioContext();
    if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
  };

  // RECORD AGAIN
  const handleRecordAgain = () => {
    stopListening();
    setFinalTranscript('');
    setInterimTranscript('');
    setEditableTranscript('');
    setRecordedAudioUrl(null);
    setRecordingSeconds(0);
    setAnswerState('idle');
  };

  // SUBMIT ANSWER
  const handleSubmitAnswer = async () => {
    const finalAnswerToSubmit = (isEditingManually ? editableTranscript : (editableTranscript || finalTranscript)).trim();

    if (!finalAnswerToSubmit) {
      alert("Please provide an answer before submitting.");
      return;
    }

    stopAiSpeech();
    stopListening();
    setAnswerState('analyzing');
    setApiError(null);

    const durationSec = Math.max(1, recordingSeconds || 25);
    const wordCount = countWords(finalAnswerToSubmit);
    const fillers = detectFillerWords(finalAnswerToSubmit);
    const wpm = Math.round((wordCount / durationSec) * 60);

    const currentMessage: InterviewMessage = {
      questionNumber: currentQuestionIndex + 1,
      question: currentQuestion,
      category: currentCategory,
      interviewerPersona,
      userAnswer: finalAnswerToSubmit,
      timestamp: new Date().toLocaleTimeString(),
      audioDurationSec: durationSec,
      audioUrl: recordedAudioUrl || undefined,
      wordsPerMinute: wpm,
      fillerCount: fillers.length
    };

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
          userAnswer: finalAnswerToSubmit,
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

      if (data.success) {
        if (data.performanceModel) setPerformanceModel(data.performanceModel);

        const enrichedMessage: InterviewMessage = {
          ...currentMessage,
          feedback: data.feedback,
          score: data.score,
          strengths: data.strengths,
          improvements: data.improvements,
          recruiterExpectation: data.recruiterExpectation,
          modelAnswer: data.modelAnswer,
          detailedAnalysis: data.detailedAnalysis,
          coachHint: data.coachHint,
          phase: currentPhase,
          adaptiveReason: data.adaptiveReason
        };

        const updatedHistory = [...messages, enrichedMessage];
        setMessages(updatedHistory);

        setCurrentStepFeedback({
          feedback: data.feedback,
          score: data.score,
          strengths: data.strengths || [],
          improvements: data.improvements || [],
          recruiterExpectation: data.recruiterExpectation,
          modelAnswer: data.modelAnswer,
          detailedAnalysis: data.detailedAnalysis,
          shouldFollowUp: data.shouldFollowUp,
          nextQuestion: data.nextQuestion,
          nextCategory: data.nextCategory,
          nextPersona: data.nextPersona,
          interviewComplete: data.interviewComplete || (currentQuestionIndex + 1 >= totalQuestions && !data.shouldFollowUp)
        });

        setAnswerState('feedback_step');
      } else {
        throw new Error(data.error || 'Failed to analyze answer');
      }
    } catch (err: any) {
      console.error("Step evaluation error:", err);
      setApiError("We couldn't reach the AI analysis model right now. Your transcript has been preserved locally.");
      setAnswerState('reviewing');
    }
  };

  // ADVANCE TO NEXT QUESTION
  const handleProceedNext = () => {
    if (!currentStepFeedback) return;

    if (currentStepFeedback.interviewComplete) {
      localStorage.removeItem('interviewpilot_active_session');
      const durationMins = Math.max(1, Math.round(elapsedSeconds / 60));
      onComplete(messages, durationMins);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setCurrentQuestion(currentStepFeedback.nextQuestion || `As a ${config.role} at ${config.company}, walk me through another core technical challenge.`);
      if (currentStepFeedback.nextCategory) setCurrentCategory(currentStepFeedback.nextCategory);
      if (currentStepFeedback.nextPersona) setInterviewerPersona(currentStepFeedback.nextPersona);

      resetAnswerState();
      if (currentStepFeedback.nextQuestion) {
        speakQuestionAloud(currentStepFeedback.nextQuestion);
      }
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const remainingSeconds = Math.max(0, totalQuestions * estimatedSecondsPerQuestion - elapsedSeconds);

  const currentActiveTranscript = isEditingManually
    ? editableTranscript
    : (finalTranscript + (interimTranscript ? ` ${interimTranscript}` : '')).trim();

  const detectedFillers = detectFillerWords(currentActiveTranscript);
  const liveWords = countWords(currentActiveTranscript);

  const visualState: InterviewVisualState =
    answerState === 'analyzing'
      ? 'analyzing'
      : aiSpeechStatus === 'speaking'
      ? 'asking'
      : answerState === 'listening'
      ? 'listening'
      : answerState === 'reviewing'
      ? 'reviewing'
      : answerState === 'feedback_step'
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
            isSpeaking={aiSpeechStatus === 'speaking'}
            audioLevel={audioLevel}
          />
        </div>

        <div className="flex items-center gap-2">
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

      {/* Main Workspace Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left / Center Dominant Area */}
        <div className="flex-1 w-full space-y-6">
          {/* Paused Banner */}
          {isPaused && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-800 dark:text-amber-300 animate-fade-in">
              <span className="font-semibold flex items-center gap-2">
                <Pause className="w-4 h-4" /> Session paused. Timers and audio stream are on hold.
              </span>
              <button
                onClick={() => setIsPaused(false)}
                className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 cursor-pointer"
              >
                Resume
              </button>
            </div>
          )}

          {/* Permission Help Alert (if mic blocked) */}
          {showPermissionHelp && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-3 text-amber-900 dark:text-amber-200 animate-fade-in shadow-2xs">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="block font-semibold">
                    Microphone access optional
                  </strong>
                  <p className="leading-relaxed text-[#464555] dark:text-[#8b949e]">
                    To enable live speech, click the lock icon in your browser URL bar and allow microphone access. You can also switch to text mode at any time.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => {
                    setShowPermissionHelp(false);
                    setMicPermissionState('prompt');
                    handleStartAnswer();
                  }}
                  className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 cursor-pointer"
                >
                  Retry Microphone
                </button>
                <button
                  onClick={() => {
                    setUseTextModeFallback(true);
                    setShowPermissionHelp(false);
                    setAnswerState('reviewing');
                  }}
                  className="px-3 py-1 rounded-lg bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] text-[#191c1d] dark:text-white font-medium text-xs cursor-pointer"
                >
                  Type text response
                </button>
              </div>
            </div>
          )}

          {/* AI Interviewer & Question Area */}
          <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 sm:p-8 space-y-5 shadow-2xs">
            {/* Category & Audio Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#e5e7eb] dark:border-[#30363d] text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] font-semibold text-[11px]">
                  {currentCategory}
                </span>
                <span className="text-[#596374] dark:text-[#8b949e]">•</span>
                <span className="text-[#596374] dark:text-[#8b949e]">
                  Voice Round: <strong className="text-[#191c1d] dark:text-white">{config.type}</strong>
                </span>
              </div>

              {/* Audio Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => speakQuestionAloud(currentQuestion)}
                  className="px-2.5 py-1 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-medium flex items-center gap-1 cursor-pointer"
                  title="Replay question"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Replay</span>
                </button>

                <button
                  onClick={() => {
                    if (isAiMuted) {
                      setIsAiMuted(false);
                      speakQuestionAloud(currentQuestion);
                    } else {
                      setIsAiMuted(true);
                      stopAiSpeech();
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-medium flex items-center gap-1 cursor-pointer"
                >
                  {isAiMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5 text-[#3525cd]" />}
                  <span>{isAiMuted ? 'Muted' : 'Sound'}</span>
                </button>
              </div>
            </div>

            {/* Question Display & AI Waveform */}
            {isAiThinking ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-8 h-8 mx-auto border-2 border-[#3525cd] border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-semibold text-[#596374] dark:text-[#8b949e]">
                  Evaluating voice response & formulating next question...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-lg sm:text-2xl font-bold text-[#191c1d] dark:text-white leading-relaxed tracking-tight">
                  "{currentQuestion}"
                </p>

                {/* AI Speaking Waveform indicator */}
                {aiSpeechStatus === 'speaking' && (
                  <div className="flex items-center gap-2 pt-1 text-xs text-[#3525cd] dark:text-[#c3c0ff]">
                    <WaveformVisualizer isActive={true} audioLevel={75} mode="speaker" />
                    <span className="font-semibold">Interviewer speaking...</span>
                  </div>
                )}
              </div>
            )}
          </div>

            {/* Step Feedback or Voice Recording Arena */}
          {answerState === 'feedback_step' && currentStepFeedback ? (
            <STARCoachingVisualizer
              score={currentStepFeedback.score}
              feedback={currentStepFeedback.feedback}
              strengths={currentStepFeedback.strengths}
              improvements={currentStepFeedback.improvements}
              recruiterExpectation={currentStepFeedback.recruiterExpectation}
              modelAnswer={currentStepFeedback.modelAnswer}
              detailedAnalysis={currentStepFeedback.detailedAnalysis}
              isBehavioral={config.type === 'Behavioral' || config.type === 'Leadership'}
              questionNumber={currentQuestionIndex + 1}
              onProceed={handleProceedNext}
              isLastQuestion={currentStepFeedback.interviewComplete}
            />
          ) : (
            <div className="rounded-xl bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-6 space-y-5 shadow-2xs">
              {/* Header & Status Indicator */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e7eb] dark:border-[#30363d]">
                <div className="flex items-center gap-2">
                  <Radio className={`w-3.5 h-3.5 ${answerState === 'listening' ? 'text-emerald-500 animate-pulse' : 'text-[#3525cd]'}`} />
                  <label className="text-xs font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
                    Voice Response Channel
                  </label>
                </div>

                {answerState === 'listening' && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Recording: {formatTimer(recordingSeconds)}</span>
                  </div>
                )}
              </div>

              {/* Real-Time Live Waveform during Recording */}
              {answerState === 'listening' && (
                <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] text-center space-y-2 animate-fade-in">
                  <WaveformVisualizer isActive={true} audioLevel={audioLevel} barCount={18} mode="mic" />
                  <p className="text-[11px] text-[#596374] dark:text-[#8b949e]">
                    Microphone active • Speak naturally at your normal pace
                  </p>
                </div>
              )}

              {/* Transcript Display / Manual Edit Mode */}
              <div className="space-y-3">
                {isEditingManually || useTextModeFallback ? (
                  <textarea
                    rows={5}
                    value={editableTranscript}
                    onChange={(e) => setEditableTranscript(e.target.value)}
                    placeholder="Type or edit your response here..."
                    className="w-full p-4 rounded-lg border border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-[#191c1d] dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#3525cd] leading-relaxed"
                  />
                ) : (
                  <div className="p-4 rounded-lg bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] min-h-[120px] text-xs sm:text-sm text-[#191c1d] dark:text-white leading-relaxed">
                    {finalTranscript || interimTranscript ? (
                      <p>
                        <span>{finalTranscript}</span>
                        {interimTranscript && (
                          <span className="text-[#596374] dark:text-[#8b949e] italic"> {interimTranscript}</span>
                        )}
                      </p>
                    ) : (
                      <p className="text-[#596374] dark:text-[#8b949e] italic text-xs">
                        {answerState === 'listening'
                          ? "Listening... Your words will appear here in real time as you speak."
                          : "Click 'Start Voice Response' below to begin, or switch to typing."}
                      </p>
                    )}
                  </div>
                )}

                {/* Transcript Helper Toolbar */}
                <div className="flex flex-wrap items-center justify-between text-xs text-[#596374] dark:text-[#8b949e] gap-2 pt-1">
                  <div className="flex items-center gap-4">
                    <span>
                      Words: <strong className="text-[#191c1d] dark:text-white">{liveWords}</strong>
                    </span>
                    <span>
                      Fillers: <strong className={detectedFillers.length > 0 ? 'text-amber-500 font-semibold' : 'text-emerald-600 dark:text-emerald-400 font-semibold'}>{detectedFillers.length}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {answerState === 'reviewing' && (
                      <button
                        onClick={() => {
                          if (!isEditingManually) {
                            setEditableTranscript((finalTranscript + ' ' + interimTranscript).trim());
                          }
                          setIsEditingManually(!isEditingManually);
                        }}
                        className="text-[#3525cd] dark:text-[#c3c0ff] hover:underline font-semibold cursor-pointer flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{isEditingManually ? 'Save Edits' : 'Edit Text'}</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setUseTextModeFallback(!useTextModeFallback);
                        setIsEditingManually(true);
                        setEditableTranscript((finalTranscript + ' ' + interimTranscript).trim());
                      }}
                      className="hover:text-[#191c1d] dark:hover:text-white cursor-pointer"
                    >
                      {useTextModeFallback ? 'Show Voice Mode' : 'Switch to Text Mode'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#e5e7eb] dark:border-[#30363d] flex flex-wrap items-center justify-between gap-3">
                <div>
                  {answerState === 'reviewing' && (
                    <button
                      onClick={handleRecordAgain}
                      className="px-3.5 py-2 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#e5e7eb] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-[#f0f6fc] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Re-record</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {answerState === 'idle' && (
                    <button
                      onClick={handleStartAnswer}
                      disabled={isAiThinking}
                      className="btn-stitch-primary px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-2xs"
                    >
                      <Mic className="w-4 h-4" />
                      <span>Start Voice Response</span>
                    </button>
                  )}

                  {answerState === 'listening' && (
                    <button
                      onClick={handleStopAnswer}
                      className="px-6 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer shadow-2xs animate-pulse"
                    >
                      <Square className="w-4 h-4 fill-white" />
                      <span>Complete Response</span>
                    </button>
                  )}

                  {answerState === 'reviewing' && (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={!currentActiveTranscript.trim()}
                      className="btn-stitch-primary px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
                    >
                      <span>Submit Answer</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  {answerState === 'analyzing' && (
                    <button
                      disabled
                      className="px-6 py-2.5 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] text-[#596374] dark:text-[#8b949e] font-semibold text-xs flex items-center gap-2 cursor-not-allowed"
                    >
                      <Sparkles className="w-4 h-4 animate-spin text-[#3525cd]" />
                      <span>Analyzing with AI...</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Collapsible Interview Context Sidebar */}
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
            formatTime={formatTimer}
          />
        )}
      </div>

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl p-6 max-w-sm w-full space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-[#191c1d] dark:text-white">
              Exit Voice Interview?
            </h3>
            <p className="text-xs text-[#596374] dark:text-[#8b949e] leading-relaxed">
              Your transcript and answers have been saved in draft history so you can resume anytime.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc] hover:bg-[#e5e7eb] cursor-pointer"
              >
                Continue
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
