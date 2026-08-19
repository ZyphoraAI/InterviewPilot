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
    { name: 'Google', domain: 'google.com' },
    { name: 'Meta', domain: 'meta.com' },
    { name: 'Stripe', domain: 'stripe.com' },
    { name: 'Amazon', domain: 'amazon.com' },
    { name: 'Apple', domain: 'apple.com' },
    { name: 'Netflix', domain: 'netflix.com' },
    { name: 'Airbnb', domain: 'airbnb.com' },
    { name: 'Uber', domain: 'uber.com' }
  ];

  const metrics = [
    {
      value: '120,000+',
      label: 'Mock Interviews Completed',
      subtext: 'Across System Design, Coding & Behavioral'
    },
    {
      value: '100-Point',
      label: 'Objective Scoring Rubrics',
      subtext: 'Calibrated to senior hiring benchmarks'
    },
    {
      value: '84%',
      label: 'Report Greater Confidence',
      subtext: 'Within 3 practice iterations'
    },
    {
      value: '100%',
      label: 'Private Practice Sessions',
      subtext: 'Your voice and resume data remain confidential'
    }
  ];

  return (
    <ScrollSectionReveal
      id="credibility"
      className="py-14 sm:py-20 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div ref={containerRef} className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Top Company Calibration Bar (Stitch Spec) */}
        <div className="text-center space-y-4">
          <p className="text-[12px] font-bold text-[#596374] dark:text-[#8b949e] uppercase tracking-widest">
            TRUSTED BY CANDIDATES FROM WORLD-CLASS COMPANIES
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
            {companies.map((company) => (
              <div
                key={company.name}
                className="px-4 py-2 bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-lg text-[14px] font-semibold text-[#191c1d] dark:text-[#f0f6fc] hover:border-[#3525cd] dark:hover:border-[#c3c0ff] hover:-translate-y-0.5 transition-all shadow-xs"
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
              className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-xl p-6 text-center shadow-xs flex flex-col justify-between hover:border-[#3525cd] transition-colors"
            >
              <div>
                <span className="text-[28px] sm:text-[32px] font-extrabold text-[#3525cd] dark:text-[#c3c0ff] tracking-tight block">
                  {metric.value}
                </span>
                <span className="text-[14px] font-bold text-[#191c1d] dark:text-white mt-1.5 block">
                  {metric.label}
                </span>
              </div>
              <p className="text-[12px] text-[#596374] dark:text-[#8b949e] mt-3">
                {metric.subtext}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </ScrollSectionReveal>
  );
};

