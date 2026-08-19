import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ScrollSectionReveal } from './ScrollReveal';

export const SocialProof: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center']
  });

  const badgeY = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const badgeOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  const companies = [
    { name: 'Google Style Rubrics' },
    { name: 'Meta Architectural Bar' },
    { name: 'Stripe API Design' },
    { name: 'Amazon Leadership Principles' },
    { name: 'Apple Technical Rigor' },
    { name: 'Netflix High-Scale Systems' }
  ];

  const metrics = [
    {
      value: 'STAR & Tech',
      label: '100-Point Scoring Rubrics',
      subtext: 'Calibrated to senior hiring benchmarks with actionable feedback'
    },
    {
      value: 'Live Voice & Code',
      label: 'Real-Time Speech Telemetry',
      subtext: 'Pacing WPM, pause intervals, and filler word detection'
    },
    {
      value: 'ATS & Skills',
      label: 'Resume-Linked Context',
      subtext: 'Personalized questions drawn directly from your projects'
    },
    {
      value: '100% Private',
      label: 'Confidential Workspace',
      subtext: 'Your transcripts, resumes, and scores remain strictly private'
    }
  ];

  return (
    <ScrollSectionReveal
      id="credibility"
      className="py-14 sm:py-20 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div ref={containerRef} className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Top Company Calibration Bar */}
        <div className="text-center space-y-4">
          <p className="text-[12px] font-bold text-[#596374] dark:text-[#8b949e] uppercase tracking-widest">
            CALIBRATED AGAINST INDUSTRY-STANDARD HIRING CRITERIA
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            {companies.map((company) => (
              <div
                key={company.name}
                className="px-3.5 py-1.5 bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-lg text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc] hover:border-[#3525cd] dark:hover:border-[#c3c0ff] transition-all shadow-2xs"
              >
                {company.name}
              </div>
            ))}
          </div>
        </div>

        {/* Quantitative Preparation Metrics */}
        <motion.div
          style={shouldReduceMotion ? {} : { y: badgeY, opacity: badgeOpacity }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6"
        >
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-xl p-6 text-center shadow-2xs flex flex-col justify-between hover:border-[#3525cd] transition-colors"
            >
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#3525cd] dark:text-[#c3c0ff] tracking-tight block">
                  {metric.value}
                </span>
                <span className="text-sm font-bold text-[#191c1d] dark:text-white mt-1.5 block">
                  {metric.label}
                </span>
              </div>
              <p className="text-xs text-[#596374] dark:text-[#8b949e] mt-3">
                {metric.subtext}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </ScrollSectionReveal>
  );
};

