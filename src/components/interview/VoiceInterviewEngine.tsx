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
  Target
} from 'lucide-react';
import {
  InterviewSetupConfig,
  InterviewMessage,
  AdaptivePerformanceModel,
  AnswerDetailedAnalysis
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { detectFillerWords, countWords } from '../../lib/voiceAnalysis';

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
      adaptiveActionReason: 'Starting voice conversation to establish cadence and core domain grasp'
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

  // Core Flow State
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [aiSpeechStatus, setAiSpeechStatus] = useState<'idle' | 'speaking'>('idle');
  const [apiError, setApiError] = useState<string | null>(null);

  // Per-step AI Feedback state
  const [currentStepFeedback, setCurrentStepFeedback] = useState<{
    feedback: string;
    score: number;
    strengths: string[];
    improvements: string[];
    recruiterExpectation?: string;
    modelAnswer?: string;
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
    if (isPaused || isAiThinking) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, isAiThinking]);

  // 3. Auto-save session state to local storage
  useEffect(() => {
    const activeState = {
      config,
      messages,
      currentIndex: currentQuestionIndex,
      elapsedSeconds
    };
    localStorage.setItem('interviewpilot_active_session', JSON.stringify(activeState));
  }, [config, messages, currentQuestionIndex, elapsedSeconds]);

  // 4. Resource cleanup on unmount or tab hidden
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

  // 5. Initial question load
  useEffect(() => {
    fetchFirstQuestion();
  }, []);

  // Load first question on session startup
  const fetchFirstQuestion = async () => {
    setIsAiThinking(true);
    setApiError(null);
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

      utterance.onstart = () => {
        setAiSpeechStatus('speaking');
      };
      utterance.onend = () => {
        setAiSpeechStatus('idle');
      };
      utterance.onerror = () => {
        setAiSpeechStatus('idle');
      };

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

  // START ANSWER (Requested ONLY on user button click)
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
      // 1. Request microphone permission explicitly upon click
      let stream: MediaStream | null = null;
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;
          setMicPermissionState('granted');
          setShowPermissionHelp(false);
          setupAudioContext(stream);

          // Setup MediaRecorder for playback if supported
          try {
            audioChunksRef.current = [];
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.ondataavailable = (e) => {
              if (e.data.size > 0) {
                audioChunksRef.current.push(e.data);
              }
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
            console.warn("MediaRecorder optional notice:", recErr);
          }
        } catch (micErr: any) {
          console.warn("Microphone access denied or error:", micErr);
          setMicPermissionState('denied');
          setShowPermissionHelp(true);
          setUseTextModeFallback(true);
          setAnswerState('reviewing');
          return;
        }
      }

      // 2. Initialize Speech Recognition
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

      // Pristine transcript accumulation: accurately extracts full accumulated final + current interim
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
        // If candidate is still listening and hasn't clicked stop, seamlessly keep listening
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
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
    }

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
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
    }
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

  // SUBMIT ANSWER to AI Step Evaluator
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
        if (data.performanceModel) {
          setPerformanceModel(data.performanceModel);
        }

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
      setApiError("We couldn't analyze that answer right now. Your transcript is preserved locally.");
      setAnswerState('reviewing');
    }
  };

  // ADVANCE TO NEXT QUESTION (Or Finish Interview)
  const handleProceedNext = () => {
    if (!currentStepFeedback) return;

    if (currentStepFeedback.interviewComplete) {
      localStorage.removeItem('interviewpilot_active_session');
      const durationMins = Math.max(1, Math.round(elapsedSeconds / 60));
      onComplete(messages, durationMins);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setCurrentQuestion(currentStepFeedback.nextQuestion || `As a ${config.role} at ${config.company}, walk me through another core technical challenge.`);
      if (currentStepFeedback.nextCategory) {
        setCurrentCategory(currentStepFeedback.nextCategory);
      }
      if (currentStepFeedback.nextPersona) {
        setInterviewerPersona(currentStepFeedback.nextPersona);
      }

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

  const currentActiveTranscript = isEditingManually
    ? editableTranscript
    : (finalTranscript + (interimTranscript ? ` ${interimTranscript}` : '')).trim();

  const detectedFillers = detectFillerWords(currentActiveTranscript);
  const liveWords = countWords(currentActiveTranscript);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Top Header Bar */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-4 sm:p-6 text-white shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  {config.company} AI Voice Interview
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
                  {config.difficulty}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Role: <strong className="text-white">{config.role}</strong> ({config.experienceLevel})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>Elapsed: {formatTimer(elapsedSeconds)}</span>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
              title={isPaused ? "Resume Session" : "Pause Session"}
              aria-label={isPaused ? "Resume Interview Session" : "Pause Interview Session"}
            >
              {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => setShowExitModal(true)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/50 border border-slate-800 text-slate-400 hover:text-rose-400 cursor-pointer"
              title="Exit Session"
              aria-label="Exit Interview Session"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Progress & Live Connection Info */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-blue-400">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Real-Time Voice Channel
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Permission Denied / Browser Instructions Banner */}
      {showPermissionHelp && (
        <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-3 animate-fade-in shadow-xl">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="block font-bold text-amber-300 text-sm">
                Microphone access is optional — or easily enabled in your browser settings.
              </strong>
              <p className="text-amber-200/90 leading-relaxed">
                To allow voice recording: click the <strong>lock / site settings icon</strong> in your browser's address bar, set <strong>Microphone to "Allow"</strong>, and click retry below. Or simply type your responses anytime!
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => {
                setShowPermissionHelp(false);
                setMicPermissionState('prompt');
                handleStartAnswer();
              }}
              className="px-4 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 text-xs cursor-pointer"
            >
              Retry Microphone
            </button>
            <button
              onClick={() => {
                setUseTextModeFallback(true);
                setShowPermissionHelp(false);
                setAnswerState('reviewing');
              }}
              className="px-4 py-1.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-300 font-semibold hover:bg-slate-800 text-xs cursor-pointer"
            >
              Use text mode instead
            </button>
          </div>
        </div>
      )}

      {/* AI INTERVIEWER CARD */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-white shadow-2xl text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* Avatar Ring */}
          <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full transition-all duration-500 ${
                aiSpeechStatus === 'speaking'
                  ? 'bg-blue-500/30 animate-ping scale-110'
                  : answerState === 'listening'
                  ? 'bg-emerald-500/30 animate-pulse scale-105'
                  : 'bg-slate-800/40'
              }`}
            />
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-2xl relative border border-blue-400/40">
              <Bot className="w-8 h-8" />
            </div>
          </div>

          <div>
            <h3 className="font-bold text-base text-white">{interviewerPersona}</h3>
            <span className="text-xs text-blue-400 font-semibold">{currentCategory}</span>
          </div>

          {/* AI Voice State Indicator */}
          {aiSpeechStatus === 'speaking' && (
            <div className="flex items-center justify-center gap-1.5 h-5">
              <div className="w-1 bg-blue-400 rounded-full animate-bounce h-full" />
              <div className="w-1 bg-blue-500 rounded-full animate-bounce h-3/4 delay-100" />
              <div className="w-1 bg-indigo-400 rounded-full animate-bounce h-full delay-200" />
              <div className="w-1 bg-blue-400 rounded-full animate-bounce h-1/2 delay-150" />
            </div>
          )}

          {/* Audio Output Controls Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <button
              onClick={() => speakQuestionAloud(currentQuestion)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer flex items-center gap-1.5"
              title="Replay Question Aloud"
              aria-label="Replay Question"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Question</span>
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
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer flex items-center gap-1.5"
              aria-label={isAiMuted ? "Unmute AI Voice" : "Mute AI Voice"}
            >
              {isAiMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-blue-400" />}
              <span>{isAiMuted ? 'Unmute Voice' : 'Mute Voice'}</span>
            </button>

            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-xl">
              <Volume1 className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                title="Voice Volume"
                aria-label="Volume Slider"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CURRENT QUESTION DISPLAY */}
      <div className="bg-slate-950 border border-blue-500/30 rounded-3xl p-6 sm:p-8 space-y-3 text-white shadow-xl relative">
        <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
          Interviewer Question #{currentQuestionIndex + 1}:
        </span>
        <p className="text-lg sm:text-2xl font-bold text-slate-100 leading-relaxed">
          "{currentQuestion}"
        </p>
      </div>

      {/* STEP FEEDBACK CARD (When AI returns critique for this step) */}
      {answerState === 'feedback_step' && currentStepFeedback && (
        <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 text-white space-y-6 shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">Answer Evaluation & AI Critique</h4>
                <p className="text-xs text-slate-400">Immediate recruiter feedback for this response</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block">Score</span>
              <span className="text-xl font-extrabold text-emerald-400">{currentStepFeedback.score}/100</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
              "{currentStepFeedback.feedback}"
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Strengths:</span>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                  {currentStepFeedback.strengths.map((str, idx) => (
                    <li key={idx}>{str}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/20 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Areas to Polish:</span>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                  {currentStepFeedback.improvements.map((imp, idx) => (
                    <li key={idx}>{imp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
            <button
              onClick={handleProceedNext}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-500/20 cursor-pointer flex items-center gap-2"
              aria-label="Proceed to next question"
            >
              <span>
                {currentStepFeedback.interviewComplete
                  ? 'View Full Comprehensive Scorecard'
                  : currentStepFeedback.shouldFollowUp
                  ? 'Proceed to Adaptive Follow-Up'
                  : 'Proceed to Next Question'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* VOICE INTERACTIVE CONTROLLER BOX */}
      {answerState !== 'feedback_step' && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-white shadow-2xl">
          {/* Header & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${answerState === 'listening' ? 'text-emerald-400 animate-pulse' : 'text-blue-400'}`} />
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Candidate Response:
              </label>
            </div>

            {/* State Indicator Pill */}
            <div className="flex items-center gap-2">
              {answerState === 'listening' && (
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Listening... {formatTimer(recordingSeconds)}</span>
                </div>
              )}
              {answerState === 'reviewing' && (
                <div className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                  Review Answer
                </div>
              )}
              {answerState === 'analyzing' && (
                <div className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>Analyzing with AI...</span>
                </div>
              )}
            </div>
          </div>

          {/* API Error Box with local transcript preservation */}
          {apiError && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{apiError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleSubmitAnswer}
                  className="px-3 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-[11px] cursor-pointer"
                >
                  Retry Analysis
                </button>
                <button
                  onClick={() => setIsEditingManually(true)}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-300 font-semibold text-[11px] cursor-pointer"
                >
                  Edit Answer
                </button>
              </div>
            </div>
          )}

          {/* WEB AUDIO API VISUALIZER */}
          {answerState === 'listening' && (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-center animate-fade-in">
              <div className="flex items-center justify-center gap-1.5 h-8">
                {[4, 8, 14, 20, 28, 35, 28, 20, 14, 8, 4].map((baseHeight, idx) => {
                  const scale = Math.max(0.2, audioLevel / 100);
                  const dynamicHeight = Math.min(32, Math.max(4, Math.round(baseHeight * scale * 1.5)));
                  return (
                    <div
                      key={idx}
                      className="w-1.5 bg-emerald-400 rounded-full transition-all duration-75"
                      style={{ height: `${dynamicHeight}px` }}
                    />
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Microphone active • Speak naturally into your mic
              </p>
            </div>
          )}

          {/* LIVE TRANSCRIPT / EDITABLE TEXT AREA */}
          <div className="space-y-3">
            {isEditingManually || useTextModeFallback ? (
              <textarea
                rows={6}
                value={editableTranscript}
                onChange={(e) => setEditableTranscript(e.target.value)}
                placeholder="Type your response here..."
                className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                aria-label="Editable Answer Transcript"
              />
            ) : (
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 min-h-[140px] text-slate-200 text-sm leading-relaxed space-y-2">
                {finalTranscript || interimTranscript ? (
                  <p className="leading-relaxed">
                    <span className="text-white">{finalTranscript}</span>
                    {interimTranscript && (
                      <span className="text-slate-400 italic font-light"> {interimTranscript}</span>
                    )}
                  </p>
                ) : (
                  <p className="text-slate-500 text-xs italic">
                    {answerState === 'listening'
                      ? "Listening... Your transcribed speech will appear here in real time as you speak."
                      : "Click 'Start Answer' below to begin speaking, or switch to text mode to type."}
                  </p>
                )}
              </div>
            )}

            {/* Transcript Helper Toolbar */}
            <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
              <div className="flex items-center gap-4">
                <span>
                  Words: <strong className="text-white">{liveWords}</strong>
                </span>
                <span>
                  Filler Words Detected:{' '}
                  <strong className={detectedFillers.length > 0 ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                    {detectedFillers.length}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                {answerState === 'reviewing' && (
                  <button
                    onClick={() => {
                      if (!isEditingManually) {
                        setEditableTranscript((finalTranscript + ' ' + interimTranscript).trim());
                      }
                      setIsEditingManually(!isEditingManually);
                    }}
                    className="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer flex items-center gap-1"
                    aria-label="Toggle editing transcript"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditingManually ? 'Done Editing' : 'Edit Transcript'}</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setUseTextModeFallback(!useTextModeFallback);
                    setIsEditingManually(true);
                    setEditableTranscript((finalTranscript + ' ' + interimTranscript).trim());
                  }}
                  className="text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {useTextModeFallback ? 'Show Live Voice Mode' : 'Switch to Text Mode'}
                </button>
              </div>
            </div>
          </div>

          {/* AUDIO RECORDING PLAYBACK (If recorded locally) */}
          {recordedAudioUrl && answerState === 'reviewing' && (
            <div className="flex items-center gap-3 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-xs text-slate-400">
              <span>Review Recorded Audio:</span>
              <audio src={recordedAudioUrl} controls className="h-7 w-48" />
              <button
                onClick={() => setRecordedAudioUrl(null)}
                className="text-slate-400 hover:text-rose-400 p-1 cursor-pointer"
                title="Delete Audio Recording"
                aria-label="Delete Audio Recording"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* MAIN INTERACTION BUTTON CONTROLS */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            {/* Left helper actions */}
            <div>
              {answerState === 'reviewing' && (
                <button
                  onClick={handleRecordAgain}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                  aria-label="Record answer again"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Record Again</span>
                </button>
              )}
            </div>

            {/* Right main action buttons */}
            <div className="flex items-center gap-3">
              {answerState === 'idle' && (
                <button
                  onClick={handleStartAnswer}
                  disabled={isAiThinking}
                  className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-500/20 cursor-pointer flex items-center gap-2 transition-all"
                  aria-label="Start recording answer"
                >
                  <Mic className="w-4 h-4" />
                  <span>Start Answer</span>
                </button>
              )}

              {answerState === 'listening' && (
                <button
                  onClick={handleStopAnswer}
                  className="px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-xl shadow-rose-500/20 cursor-pointer flex items-center gap-2 animate-pulse"
                  aria-label="Stop recording answer"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>Finish Answer</span>
                </button>
              )}

              {answerState === 'reviewing' && (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={!currentActiveTranscript.trim()}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2 transition-all"
                  aria-label="Submit answer"
                >
                  <span>Submit Answer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {answerState === 'analyzing' && (
                <button
                  disabled
                  className="px-8 py-3.5 rounded-2xl bg-slate-800 text-slate-400 font-bold text-sm cursor-not-allowed flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 animate-spin text-blue-400" />
                  <span>Analyzing with AI...</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* EXIT CONFIRMATION MODAL */}
      {showExitModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 text-white">
            <h3 className="text-lg font-bold">Exit Active Voice Interview?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your transcript and answers are stored in local draft history so you can resume anytime from your practice arena.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Continue Interview
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold cursor-pointer"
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
