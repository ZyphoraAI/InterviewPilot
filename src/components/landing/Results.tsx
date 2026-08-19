import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { CheckCircle2, XCircle, TrendingUp, Zap, Target, Sparkles } from 'lucide-react';
import { ScrollSectionReveal, ScrollTextReveal } from './ScrollReveal';

export const Results: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center']
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  return (
    <ScrollSectionReveal
      id="results"
      className="py-16 md:py-24 bg-slate-50/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800/80 transition-colors"
    >
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Measurable Candidate Impact
          </span>

          <ScrollTextReveal as="h2" className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Transform How You Communicate Under Pressure
          </ScrollTextReveal>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Eliminate rambling and vague claims. Build answers structured around actionable business and technical impact.
          </p>
        </div>

        {/* Comparison: Before vs. After */}
        <motion.div
          style={shouldReduceMotion ? {} : { y: contentY, opacity: contentOpacity }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
        >
          {/* Unstructured Practice */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                Unstructured Preparation
              </span>
              <span className="text-xs text-slate-400">Without Rubrics</span>
            </div>

            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>Rambling narratives that miss the interviewer's core competency criteria.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>Vague outcome claims without quantified metrics (e.g. "it was much faster").</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>Excessive filler words and pacing drop-offs during complex architecture questions.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>No visibility into company-specific L5/L6 bar raiser evaluation standards.</span>
              </li>
            </ul>
          </div>

          {/* With InterviewPilot */}
          <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl p-6 sm:p-8 space-y-5 shadow-md flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 dark:border-slate-200">
                <span className="text-xs font-bold text-emerald-400 dark:text-emerald-600 uppercase tracking-wider">
                  With InterviewPilot
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-600">Calibrated Feedback</span>
              </div>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300 dark:text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0 mt-0.5" />
                  <span>Crisp STAR structure highlighting Situation, Task, Action, and Result in under 3 minutes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0 mt-0.5" />
                  <span>Quantified metrics and explicit system trade-offs tailored to target job descriptions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0 mt-0.5" />
                  <span>Real-time voice pacing cues and filler word reduction to project calm authority.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0 mt-0.5" />
                  <span>100-point rubric breakdown benchmarked directly against top tech employer hiring bars.</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 dark:border-slate-200 flex items-center justify-between text-xs text-slate-400 dark:text-slate-600">
              <span>Average candidate outcome</span>
              <span className="font-bold text-emerald-400 dark:text-emerald-600">+22 Pt Score Increase</span>
            </div>
          </div>
        </motion.div>
      </div>
    </ScrollSectionReveal>
  );
};
