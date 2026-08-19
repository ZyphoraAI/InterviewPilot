import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Mic, Search, TrendingUp, RotateCcw } from 'lucide-react';
import { ScrollSectionReveal } from './ScrollReveal';

export const HowItWorks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center']
  });

  const cardsY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  const steps = [
    {
      step: '1',
      title: '1. Practice',
      icon: Mic,
      description: 'Speak naturally in a simulated environment.'
    },
    {
      step: '2',
      title: '2. Get Feedback',
      icon: Search,
      description: 'Receive instant, actionable analysis.'
    },
    {
      step: '3',
      title: '3. Improve',
      icon: TrendingUp,
      description: 'Refine your answers and delivery.'
    },
    {
      step: '4',
      title: '4. Practice Again',
      icon: RotateCcw,
      description: 'Build confidence through repetition.'
    }
  ];

  return (
    <ScrollSectionReveal
      id="how-it-works"
      className="py-20 md:py-28 bg-white dark:bg-[#161b22] border-y border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div ref={containerRef} className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-16">
        {/* Section Header (Stitch Spec) */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#191c1d] dark:text-white tracking-[-0.02em] leading-tight">
            From practice to interview-ready.
          </h2>
        </div>

        {/* 4 Connected Process Nodes (Stitch Design) */}
        <motion.div
          style={shouldReduceMotion ? {} : { y: cardsY, opacity: cardsOpacity }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-[32px] left-[12%] right-[12%] h-[1px] bg-[#e5e7eb] dark:bg-[#30363d] z-0" />

          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center relative z-10 group cursor-default"
              >
                {/* Circular Icon Node */}
                <div className="w-16 h-16 rounded-full bg-white dark:bg-[#21262d] border border-[#c7c4d8] dark:border-[#30363d] flex items-center justify-center mb-6 shadow-xs group-hover:border-[#3525cd] group-hover:scale-105 group-hover:shadow-sm transition-all duration-200">
                  <Icon className="w-6 h-6 text-[#3525cd] dark:text-[#c3c0ff] transition-transform group-hover:scale-110" />
                </div>

                <h3 className="text-[16px] font-semibold text-[#191c1d] dark:text-white mb-1.5">
                  {item.title}
                </h3>

                <p className="text-[14px] text-[#464555] dark:text-[#8b949e] leading-relaxed max-w-[220px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </ScrollSectionReveal>
  );
};

