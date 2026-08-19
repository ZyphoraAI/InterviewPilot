import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'motion/react';
import {
  Bot,
  CheckCircle2,
  Radio,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Award,
  BarChart3,
  MessageSquare,
  Sliders,
  FileText,
  Building2,
  Sparkles,
  ArrowRight,
  Play,
  RotateCcw,
  Check,
  AlertCircle,
  Clock,
  Mic,
  Volume2
} from 'lucide-react';
import { useMouse3DParallax } from '../../hooks/useMouse3DParallax';

interface InteractiveProductShowcaseProps {
  onStartFree?: () => void;
  onWatchDemo?: () => void;
}

interface StorySection {
  id: number;
  stepNumber: string;
  badge: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  highlights: string[];
}

export const InteractiveProductShowcase: React.FC<InteractiveProductShowcaseProps> = ({
  onStartFree
}) => {
  const showcaseContainerRef = useRef<HTMLDivElement>(null);
  const storyCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  // Active Story Stage (0 through 5)
  const [activeStage, setActiveStage] = useState<number>(0);
  const activeStageRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  // Interactive micro-states for in-mockup interactivity
  const [activeTabPractice, setActiveTabPractice] = useState<'system' | 'behavioral' | 'coding'>('system');
  const [activeRubricMetric, setActiveRubricMetric] = useState<string>('overall');
  const [activeDrillIndex, setActiveDrillIndex] = useState<number>(0);
  const [isAudioSimPlaying, setIsAudioSimPlaying] = useState<boolean>(true);

  // 3D Mouse Parallax on the sticky product container
  const {
    containerRef: mouseContainerRef,
    targetRef: productCardRef,
    refreshLayers
  } = useMouse3DParallax<HTMLDivElement, HTMLDivElement>({
    maxRotateX: 3.5,
    maxRotateY: 4.5,
    maxTranslateX: 6,
    maxTranslateY: 6,
    perspective: 1200,
    lerpFactor: 0.08,
    hoverScale: 1.012,
    layerTranslationFactor: 10,
    enableMultiLayer: true,
    disabled: Boolean(shouldReduceMotion)
  });

  // Refresh cached parallax layer elements when stage transitions complete
  useEffect(() => {
    const timer = setTimeout(() => {
      refreshLayers();
    }, 60);
    return () => clearTimeout(timer);
  }, [activeStage, refreshLayers]);

  // The 6-Stage Core Story:
  // PRACTICE -> ANSWER -> ANALYZE -> IMPROVE -> TRACK -> RESUME & TARGET ROLE
  const storySections: StorySection[] = [
    {
      id: 0,
      stepNumber: '01',
      badge: 'Practice Setup',
      icon: Sliders,
      title: 'Practice like it’s the real thing.',
      subtitle:
        'Choose a role, difficulty, interview style, and experience level. InterviewPilot builds a realistic interview around your goals.',
      highlights: [
        'Calibrate to specific seniority bars (Intern, Junior, Mid, Senior L5, Staff)',
        'Choose from System Design, Coding, Full-Stack, or Behavioral loops',
        'Target tier-1 tech bars like Stripe, Google, Meta, and Amazon'
      ]
    },
    {
      id: 1,
      stepNumber: '02',
      badge: 'Voice Interaction',
      icon: MessageSquare,
      title: 'Answer naturally.',
      subtitle:
        'Speak your answers using voice recognition or type your responses. The AI interviewer listens, responds, and probes for clarification like a real hiring manager.',
      highlights: [
        'Realistic conversational cadence with live audio activity waveform',
        'Real-time STAR structure tagging (Situation, Task, Action, Result)',
        'Adaptive follow-ups probing edge cases and architectural trade-offs'
      ]
    },
    {
      id: 2,
      stepNumber: '03',
      badge: 'Scorecard Evaluation',
      icon: Award,
      title: 'Know what went wrong.',
      subtitle:
        'The moment you finish, receive a comprehensive evaluation breaking down your delivery, technical precision, and structure against genuine hiring bars.',
      highlights: [
        'Granular 100-point rubric breakdown with hiring recommendation',
        'Multi-axis scoring: Communication, Technical Depth, Clarity & Problem Solving',
        'Line-by-line highlights of strong technical claims and missing details'
      ]
    },
    {
      id: 3,
      stepNumber: '04',
      badge: 'Personalized Coaching',
      icon: Sparkles,
      title: 'Turn feedback into a plan.',
      subtitle:
        'Don’t just see a score—get an actionable roadmap for your next session with pinpointed weak spots and tailored practice drills.',
      highlights: [
        'Targeted "Needs Work" diagnostics covering technical gaps and structure',
        'Personalized drill recommendations for behavioral storytelling & trade-offs',
        'Concrete model answers illustrating what senior hiring managers expect'
      ]
    },
    {
      id: 4,
      stepNumber: '05',
      badge: 'Progress Tracking',
      icon: TrendingUp,
      title: 'Watch yourself improve.',
      subtitle:
        'Track your score trajectory over time across multiple loops. Identify your strongest and weakest skills so you know when you’re ready for the real loop.',
      highlights: [
        'Historical score curves tracking growth session-by-session',
        'Clear visibility into your strongest and weakest competency pillars',
        'Target company readiness scores to benchmark before scheduling onsites'
      ]
    },
    {
      id: 5,
      stepNumber: '06',
      badge: 'Experience & Target Role',
      icon: FileText,
      title: 'Practice around your actual experience.',
      subtitle:
        'Upload your resume and paste the target job description. InterviewPilot crafts custom interview questions specifically probing your past projects and matching the exact requirements of the job.',
      highlights: [
        'Resume parser extracts key projects, metrics, and architecture decisions',
        'Job description matcher calibrates questions to the specific role duties',
        'Experience-grounded prompts that test genuine project depth without generic theory'
      ]
    }
  ];

  // Precision focal-point sync: simultaneously detects which story card is at the focal line
  const updateActiveSectionOnScroll = useCallback(() => {
    const focalY = window.innerHeight * 0.42;
    let closestIndex = 0;
    let minDistance = Infinity;

    storyCardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const rect = cardEl.getBoundingClientRect();
      const cardCenterY = rect.top + rect.height / 2;
      const distance = Math.abs(cardCenterY - focalY);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeStageRef.current) {
      activeStageRef.current = closestIndex;
      setActiveStage(closestIndex);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        updateActiveSectionOnScroll();
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateActiveSectionOnScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [updateActiveSectionOnScroll]);

  // Jump smoothly to a specific stage on click
  const scrollToStage = (idx: number) => {
    const targetElement = storyCardRefs.current[idx];
    if (targetElement) {
      const focalY = window.innerHeight * 0.42;
      const rect = targetElement.getBoundingClientRect();
      const cardCenterY = rect.top + rect.height / 2;
      const targetScrollY = window.pageYOffset + (cardCenterY - focalY);

      activeStageRef.current = idx;
      setActiveStage(idx);

      window.scrollTo({ top: Math.max(0, targetScrollY), behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={showcaseContainerRef}
      id="product-showcase"
      className="relative w-full bg-slate-50/70 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 py-16 md:py-24 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span>Interactive Product Walkthrough</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            See How InterviewPilot Works
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Scroll to follow a complete interview cycle: setup, voice response, rubric breakdown, coaching plan, and long-term progress.
          </p>

          {/* Clean 6-Section Desktop Pill Navigation */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-3 overflow-x-auto pb-1 scrollbar-none">
            {storySections.map((sec, idx) => (
              <button
                key={sec.id}
                onClick={() => scrollToStage(idx)}
                id={`showcase-nav-${sec.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeStage === idx
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{sec.stepNumber}</span>
                <span>{sec.badge}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollytelling Layout: Left Sticky Visual on Desktop, Right Story Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Editorial Story Cards */}
          <div className="lg:col-span-5 space-y-24 md:space-y-40 py-4 lg:py-8">
            {storySections.map((sec, idx) => {
              const Icon = sec.icon;
              const isActive = activeStage === idx;

              return (
                <div
                  key={sec.id}
                  ref={(el) => {
                    storyCardRefs.current[idx] = el;
                  }}
                  onClick={() => scrollToStage(idx)}
                  id={`story-card-${sec.id}`}
                  className={`min-h-[40vh] flex flex-col justify-center p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 shadow-md ring-1 ring-slate-900/5 dark:ring-white/10'
                      : 'bg-transparent border-transparent opacity-40 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {sec.stepNumber} • {sec.badge}
                      </span>
                    </div>

                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                        Active View
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2.5">
                    {sec.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {sec.subtitle}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-3.5">
                    {sec.highlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                          }`}
                        />
                        <span className={isActive ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-500'}>
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Sticky Real Product UI Simulator */}
          <div className="lg:col-span-7 lg:sticky lg:top-20 z-20 pb-8">
            <div
              ref={mouseContainerRef}
              className="perspective-1400 relative w-full"
            >
              <div
                ref={productCardRef}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
              >
                {/* Top Window Navigation Chrome */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs select-none">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                    </div>
                    <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400 hidden sm:inline">
                      interviewpilot.ai / demo / {storySections[activeStage].badge.toLowerCase().replace(/\s+/g, '-')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
                      Interactive Demo Sandbox
                    </span>
                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                      <span>Stage {activeStage + 1} of 6</span>
                    </div>
                  </div>
                </div>

                {/* Main Dynamic Stage Display */}
                <div className="p-5 sm:p-6 bg-slate-950 text-white min-h-[460px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {/* ========================================================================= */}
                    {/* STAGE 0: PRACTICE SETUP INTERFACE */}
                    {/* ========================================================================= */}
                    {activeStage === 0 && (
                      <motion.div
                        key="stage-0-setup"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 my-auto [transform-style:preserve-3d]"
                      >
                        <div
                          data-depth="0.3"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                              <Sliders className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">Interview Configuration</h4>
                              <p className="text-[11px] text-slate-400">Configure target role, difficulty, and interview track</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-900 text-slate-300 font-mono border border-slate-800 shadow-sm">
                            Fictional Demo Setup
                          </span>
                        </div>

                        {/* Setup Controls Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          {/* Role Track */}
                          <div
                            data-depth="0.6"
                            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 shadow-sm"
                          >
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                              Target Role
                            </span>
                            <div className="flex items-center justify-between font-bold text-white text-xs">
                              <span>Software Engineer Intern</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-normal">
                                Backend Track
                              </span>
                            </div>
                          </div>

                          {/* Seniority / Difficulty */}
                          <div
                            data-depth="0.6"
                            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 shadow-sm"
                          >
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                              Difficulty & Seniority
                            </span>
                            <div className="flex items-center justify-between font-bold text-white text-xs">
                              <span>Hard • Standard Hiring Bar</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-normal">
                                Calibrated
                              </span>
                            </div>
                          </div>

                          {/* Interview Style */}
                          <div
                            data-depth="0.6"
                            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 shadow-sm"
                          >
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                              Interview Track
                            </span>
                            <div className="flex items-center justify-between font-bold text-white text-xs">
                              <span>System Architecture & APIs</span>
                              <span className="text-[10px] text-slate-400">4 Questions</span>
                            </div>
                          </div>

                          {/* Target Company */}
                          <div
                            data-depth="0.6"
                            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 shadow-sm"
                          >
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                              Company Persona
                            </span>
                            <div className="flex items-center justify-between font-bold text-white text-xs">
                              <span className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-blue-400" />
                                Stripe
                              </span>
                              <span className="text-[10px] text-emerald-400">High Reliability</span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Track Selector Demo */}
                        <div
                          data-depth="0.8"
                          className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2 shadow-sm"
                        >
                          <span className="text-[10px] text-slate-400 block font-medium">
                            Select Module Focus:
                          </span>
                          <div className="grid grid-cols-3 gap-2 text-[11px]">
                            {[
                              { key: 'system', label: 'System Design' },
                              { key: 'coding', label: 'Algorithms' },
                              { key: 'behavioral', label: 'STAR Behavioral' }
                            ].map((track) => (
                              <button
                                key={track.key}
                                onClick={() => setActiveTabPractice(track.key as any)}
                                className={`py-1.5 px-2 rounded-lg font-medium transition-all text-center cursor-pointer ${
                                  activeTabPractice === track.key
                                    ? 'bg-blue-600 text-white font-semibold shadow-xs'
                                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                                }`}
                              >
                                {track.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Action CTA within Setup */}
                        <div
                          data-depth="1.0"
                          className="pt-2 flex items-center justify-between"
                        >
                          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-blue-400" />
                            Estimated 20-30 Mins
                          </span>

                          <button
                            onClick={() => scrollToStage(1)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 cursor-pointer flex items-center gap-1.5 transition-all"
                          >
                            <span>Start Interview</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* ========================================================================= */}
                    {/* STAGE 1: LIVE VOICE & TEXT ANSWER INTERFACE */}
                    {/* ========================================================================= */}
                    {activeStage === 1 && (
                      <motion.div
                        key="stage-1-answer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 my-auto [transform-style:preserve-3d]"
                      >
                        {/* Interviewer Header */}
                        <div
                          data-depth="0.3"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold shadow-md border border-blue-400/30">
                              <Bot className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-xs text-white">Stripe Staff Hiring Manager</h4>
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 font-semibold">
                                  AI Persona
                                </span>
                              </div>
                              <span className="text-[11px] text-slate-400">Question 01 of 04 • System Architecture</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 text-xs font-mono bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-emerald-400 shadow-sm">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                              <span>01:42</span>
                            </div>
                          </div>
                        </div>

                        {/* Interviewer Question Box */}
                        <div
                          data-depth="0.85"
                          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1 shadow-sm"
                        >
                          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                            Interviewer Prompt:
                          </span>
                          <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                            "How would you architect a distributed rate limiter that handles 150,000 req/sec with zero stale edge reads?"
                          </p>
                        </div>

                        {/* Real-Time Audio Activity Waveform */}
                        <div
                          data-depth="0.65"
                          className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 shadow-sm"
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                              <Radio className="w-3.5 h-3.5 animate-pulse" />
                              Live Candidate Voice Stream
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              Web Audio API Visualizer
                            </span>
                          </div>

                          {/* Waveform Bars */}
                          <div className="flex items-center justify-center gap-1 h-7">
                            {[12, 24, 18, 36, 48, 62, 45, 30, 52, 40, 22, 14, 28, 44, 32].map((height, i) => (
                              <div
                                key={i}
                                className="w-1.5 bg-emerald-400 rounded-full transition-all duration-150 animate-pulse"
                                style={{
                                  height: isAudioSimPlaying ? `${Math.max(6, (height * 0.45))}px` : '4px',
                                  animationDelay: `${i * 60}ms`
                                }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Real-time Streaming Transcript with STAR Tags */}
                        <div
                          data-depth="0.95"
                          className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-1.5 text-xs text-slate-300 leading-relaxed shadow-sm"
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-slate-800/60">
                            <span>Transcribed Speech (Real-Time)</span>
                            <span className="text-blue-400 font-semibold">STAR Structuring Active</span>
                          </div>
                          <p className="text-[11px] text-slate-200 leading-relaxed">
                            <span className="bg-blue-600/30 text-blue-300 px-1 py-0.5 rounded font-bold text-[10px] mr-1.5 border border-blue-500/40">
                              [Action]
                            </span>
                            "I decoupled token bucket evaluation at the edge using Redis cluster instances paired with local in-memory sliding windows..."
                          </p>
                        </div>

                        {/* Bottom Interaction Control */}
                        <div
                          data-depth="1.0"
                          className="pt-1 flex items-center justify-between"
                        >
                          <button
                            onClick={() => setIsAudioSimPlaying(!isAudioSimPlaying)}
                            className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                            <span>{isAudioSimPlaying ? 'Simulating Mic Input' : 'Resume Visualizer'}</span>
                          </button>

                          <button
                            onClick={() => scrollToStage(2)}
                            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 cursor-pointer flex items-center gap-1.5"
                          >
                            <span>Finish Answer & Score</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* ========================================================================= */}
                    {/* STAGE 2: SCORECARD & RUBRIC EVALUATION (TRANSFORMATION MOMENT) */}
                    {/* ========================================================================= */}
                    {activeStage === 2 && (
                      <motion.div
                        key="stage-2-analyze"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5 my-auto [transform-style:preserve-3d]"
                      >
                        {/* Overall Score Badge */}
                        <div
                          data-depth="0.9"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold shadow-sm">
                              <Award className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">Performance Scorecard</h4>
                              <span className="text-[10px] text-slate-400">Candidate: Alex Morgan (Demo Profile)</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="flex items-baseline gap-1 justify-end">
                              <span className="text-2xl font-extrabold text-emerald-400">84</span>
                              <span className="text-xs text-slate-400 font-bold">/ 100</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 shadow-xs">
                              Strong Hire Bar
                            </span>
                          </div>
                        </div>

                        {/* Multi-axis Rubric Bars */}
                        <div
                          data-depth="0.6"
                          className="space-y-2 text-xs"
                        >
                          {[
                            { name: 'Communication & Delivery', score: 88, color: 'bg-blue-500' },
                            { name: 'Technical Accuracy', score: 86, color: 'bg-indigo-500' },
                            { name: 'Clarity & Structure', score: 82, color: 'bg-sky-500' },
                            { name: 'Problem Solving Depth', score: 85, color: 'bg-emerald-500' },
                            { name: 'Confidence & Poise', score: 80, color: 'bg-amber-500' }
                          ].map((metric, idx) => (
                            <div
                              key={idx}
                              onClick={() => setActiveRubricMetric(metric.name)}
                              className={`p-2 rounded-lg transition-all cursor-pointer ${
                                activeRubricMetric === metric.name
                                  ? 'bg-slate-900 border border-slate-700'
                                  : 'bg-slate-900/50 hover:bg-slate-900 border border-transparent'
                              }`}
                            >
                              <div className="flex justify-between text-[11px] mb-1">
                                <span className="text-slate-300 font-medium">{metric.name}</span>
                                <span className="font-bold text-white font-mono">{metric.score}%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className={`${metric.color} h-full rounded-full transition-all duration-500`}
                                  style={{ width: `${metric.score}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Key Strengths & Areas to Polish */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                          <div
                            data-depth="0.85"
                            className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                              Strengths:
                            </span>
                            <p className="text-slate-300 leading-snug">
                              Clear decoupling of rate limiter tiers; strong explanation of eventual consistency.
                            </p>
                          </div>

                          <div
                            data-depth="0.85"
                            className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/20 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                              Area to Polish:
                            </span>
                            <p className="text-slate-300 leading-snug">
                              Explicitly state Redis cluster failover latency and fallback queueing.
                            </p>
                          </div>
                        </div>

                        {/* Footer Action */}
                        <div
                          data-depth="1.0"
                          className="pt-1 flex justify-end"
                        >
                          <button
                            onClick={() => scrollToStage(3)}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                          >
                            <span>View Improvement Plan</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* ========================================================================= */}
                    {/* STAGE 3: IMPROVEMENT ROADMAP & TAILORED DRILLS */}
                    {/* ========================================================================= */}
                    {activeStage === 3 && (
                      <motion.div
                        key="stage-3-improve"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5 my-auto [transform-style:preserve-3d]"
                      >
                        <div
                          data-depth="0.3"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">Targeted Improvement Plan</h4>
                              <p className="text-[11px] text-slate-400">Actionable drills to eliminate specific scoring gaps</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30 shadow-xs">
                            3 Recommended Drills
                          </span>
                        </div>

                        {/* Diagnostic Highlight */}
                        <div
                          data-depth="0.8"
                          className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs shadow-sm"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-rose-400 flex items-center gap-1 text-[11px]">
                              <AlertCircle className="w-3.5 h-3.5" /> Identified Weakness
                            </span>
                            <span className="text-[10px] text-slate-400">Pacing & Failover Depth</span>
                          </div>
                          <p className="text-slate-300 text-[11px] leading-relaxed">
                            "Your action section was too brief on failure recovery mechanisms. Senior evaluators look for resilience trade-offs under high write spikes."
                          </p>
                        </div>

                        {/* Interactive Drill Cards */}
                        <div
                          data-depth="0.9"
                          className="space-y-2"
                        >
                          {[
                            {
                              title: 'Drill 1: Failure Mode Edge Cases',
                              time: '12 mins',
                              focus: 'System Resilience',
                              benefit: '+6 pts Technical Accuracy'
                            },
                            {
                              title: 'Drill 2: STAR Structure Conciseness',
                              time: '8 mins',
                              focus: 'Behavioral Pacing',
                              benefit: '+8 pts Communication'
                            },
                            {
                              title: 'Drill 3: Distributed Partition Trade-Offs',
                              time: '15 mins',
                              focus: 'CAP Theorem Architecture',
                              benefit: '+5 pts Problem Solving'
                            }
                          ].map((drill, dIdx) => (
                            <div
                              key={dIdx}
                              onClick={() => setActiveDrillIndex(dIdx)}
                              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                                activeDrillIndex === dIdx
                                  ? 'bg-indigo-950/40 border-indigo-500/40 text-white shadow-xs'
                                  : 'bg-slate-900/50 hover:bg-slate-900 border-slate-800 text-slate-300'
                              }`}
                            >
                              <div className="space-y-0.5">
                                <span className="font-bold text-[11px] block text-white">{drill.title}</span>
                                <span className="text-[10px] text-slate-400">{drill.focus} • {drill.time}</span>
                              </div>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                                {drill.benefit}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Footer Action */}
                        <div
                          data-depth="1.0"
                          className="pt-2 flex items-center justify-between"
                        >
                          <span className="text-[11px] text-slate-400 font-medium">
                            Interview → Feedback → Plan
                          </span>
                          <button
                            onClick={() => scrollToStage(4)}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                          >
                            <span>View Progress Tracker</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* ========================================================================= */}
                    {/* STAGE 4: PROGRESS DASHBOARD & SKILL TRAJECTORY */}
                    {/* ========================================================================= */}
                    {activeStage === 4 && (
                      <motion.div
                        key="stage-4-track"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5 my-auto [transform-style:preserve-3d]"
                      >
                        <div
                          data-depth="0.4"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400">
                              <TrendingUp className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">Progress & Trajectory</h4>
                              <p className="text-[11px] text-slate-400">Growth trajectory over your last 6 practice loops</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-bold text-emerald-400">+16 Points</span>
                            <span className="text-[9px] text-slate-400 block">Overall Growth</span>
                          </div>
                        </div>

                        {/* Historical Score Progression Curve (Simple & Crisp) */}
                        <div
                          data-depth="0.75"
                          className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 shadow-sm"
                        >
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>Score Growth by Session</span>
                            <span className="text-slate-300 font-mono">68 → 72 → 78 → 81 → 84 → 88</span>
                          </div>

                          <div className="flex items-end justify-between h-14 pt-2 border-t border-slate-800 px-2">
                            {[
                              { s: 'S1', val: 68 },
                              { s: 'S2', val: 72 },
                              { s: 'S3', val: 78 },
                              { s: 'S4', val: 81 },
                              { s: 'S5', val: 84 },
                              { s: 'S6', val: 88 }
                            ].map((bar, bIdx) => (
                              <div key={bIdx} className="flex flex-col items-center gap-1">
                                <div
                                  className={`w-6 rounded-t transition-all duration-300 ${
                                    bIdx === 5 ? 'bg-emerald-500 shadow-md shadow-emerald-500/30' : 'bg-blue-600'
                                  }`}
                                  style={{ height: `${(bar.val / 100) * 44}px` }}
                                />
                                <span className="text-[9px] font-mono text-slate-400">{bar.s}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Strongest vs Weakest Skills */}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div
                            data-depth="0.85"
                            className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                              Strongest Skill
                            </span>
                            <p className="font-bold text-white text-[11px]">System Architecture</p>
                            <span className="text-[10px] text-emerald-300 font-mono">92% Average</span>
                          </div>

                          <div
                            data-depth="0.85"
                            className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                              Weakest Skill
                            </span>
                            <p className="font-bold text-white text-[11px]">Time Management</p>
                            <span className="text-[10px] text-amber-300 font-mono">76% Average</span>
                          </div>
                        </div>

                        {/* Company Readiness Match */}
                        <div
                          data-depth="0.6"
                          className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs shadow-sm"
                        >
                          <span className="text-[11px] text-slate-300 font-medium">Stripe Hiring Bar:</span>
                          <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 94% Match (Interview Ready)
                          </span>
                        </div>

                        {/* Footer Action */}
                        <div
                          data-depth="1.0"
                          className="pt-1 flex justify-end"
                        >
                          <button
                            onClick={() => scrollToStage(5)}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                          >
                            <span>See Resume & Role Tailoring</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* ========================================================================= */}
                    {/* STAGE 5: RESUME ANALYZER & TARGET ROLE INTEGRATION */}
                    {/* ========================================================================= */}
                    {activeStage === 5 && (
                      <motion.div
                        key="stage-5-resume"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3.5 my-auto [transform-style:preserve-3d]"
                      >
                        <div
                          data-depth="0.35"
                          className="flex items-center justify-between pb-3 border-b border-slate-800"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">Experience-Grounded Tailoring</h4>
                              <p className="text-[11px] text-slate-400">Your Resume + Job Description → Tailored Questions</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30 shadow-xs">
                            Zero Generic Theory
                          </span>
                        </div>

                        {/* Split Inputs: Resume Snippet + Target Job Description */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {/* Resume Context */}
                          <div
                            data-depth="0.8"
                            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              1. Candidate Resume
                            </span>
                            <p className="text-[11px] text-slate-200 leading-snug">
                              <strong>Alex Morgan</strong>: Led distributed payment orchestration project handling idempotent webhook events.
                            </p>
                          </div>

                          {/* Target Job Description */}
                          <div
                            data-depth="0.8"
                            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1 shadow-sm"
                          >
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              2. Target Job Description
                            </span>
                            <p className="text-[11px] text-slate-200 leading-snug">
                              <strong>Stripe Infrastructure</strong>: Requires fault-tolerant API pipelines and network partition resilience.
                            </p>
                          </div>
                        </div>

                        {/* Resulting Tailored Question */}
                        <div
                          data-depth="0.95"
                          className="p-3 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950/50 border border-indigo-500/30 space-y-1.5 text-xs shadow-md"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Generated Custom Question
                            </span>
                            <span className="text-slate-400 font-mono">Calibrated to Stripe</span>
                          </div>
                          <p className="text-white text-xs font-semibold leading-relaxed">
                            "In your payment orchestration service, how did you enforce idempotency keys during third-party gateway network timeouts without locking customer accounts?"
                          </p>
                        </div>

                        {/* Privacy Assurance & CTA */}
                        <div
                          data-depth="1.0"
                          className="pt-2 flex items-center justify-between"
                        >
                          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            Private & Encrypted
                          </span>

                          <button
                            onClick={onStartFree}
                            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 cursor-pointer flex items-center gap-1.5 transition-all"
                            id="showcase-cta-start-btn"
                          >
                            <span>Start Practicing Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
