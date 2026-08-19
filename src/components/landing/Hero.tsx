import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion
} from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  Bot,
  User,
  Sparkles,
  BarChart3
} from 'lucide-react';

interface HeroProps {
  onStartFree: () => void;
  onWatchDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartFree, onWatchDemo }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // 3D Tilt calculation with smooth interpolation
  const [tilt, setTilt] = useState<{ rx: number; ry: number; s: number }>({ rx: 0, ry: 0, s: 1 });
  const [counts, setCounts] = useState({ clarity: 82, structure: 76, depth: 91 });

  // Scroll effect on Hero visualization
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30
  });

  const heroVisualScale = useTransform(smoothProgress, [0, 0.8], [1, 0.96]);
  const heroVisualY = useTransform(smoothProgress, [0, 1], [0, 20]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTilt({ rx: rotateX, ry: rotateY, s: 1.015 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, s: 1 });
  };

  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      onWatchDemo();
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative pt-12 sm:pt-20 pb-20 sm:pb-32 px-4 sm:px-8 max-w-[1280px] mx-auto w-full overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Hero Left: Editorial Content (Stitch Spec) */}
        <div className="flex flex-col z-10 space-y-6">
          <div className="inline-flex items-center gap-2">
            <span className="text-[12px] sm:text-[13px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
              AI-POWERED INTERVIEW PREPARATION
            </span>
          </div>

          <h1 className="text-[34px] sm:text-[46px] lg:text-[48px] font-bold text-[#191c1d] dark:text-white leading-[1.18] tracking-[-0.02em] text-balance">
            Practice interviews like your next one actually matters.
          </h1>

          <p className="text-[17px] sm:text-[18px] text-[#464555] dark:text-[#8b949e] leading-[1.55] max-w-xl text-balance">
            InterviewPilot runs realistic interviews, adapts to your performance, and shows you exactly what to improve before the real thing.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <button
              onClick={onStartFree}
              className="bg-[#3525cd] hover:bg-[#2a1da6] text-white text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              id="hero-start-practicing-btn"
            >
              <span>Start Practicing Free</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={scrollToHowItWorks}
              className="bg-white dark:bg-[#161b22] text-[#191c1d] dark:text-white border border-[#c7c4d8] dark:border-[#30363d] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 flex items-center justify-center cursor-pointer"
              id="hero-see-how-it-works-btn"
            >
              See How It Works
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#464555] dark:text-[#8b949e] font-medium pt-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
              Practice at your own pace
            </span>
          </div>
        </div>

        {/* Hero Right: Authentic Interactive Product Visualization (Stitch Design) */}
        <motion.div
          style={shouldReduceMotion ? {} : { scale: heroVisualScale, y: heroVisualY, opacity: heroOpacity }}
          className="relative w-full aspect-auto lg:h-[580px] z-10 tilt-wrapper"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Base Mockup Window Frame */}
          <div
            ref={cardRef}
            className="tilt-element relative w-full h-full bg-white dark:bg-[#161b22] rounded-xl border border-[#c7c4d8] dark:border-[#30363d] shadow-sm overflow-hidden flex flex-col transition-all duration-150"
            style={
              shouldReduceMotion
                ? {}
                : {
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${tilt.s}, ${tilt.s}, ${tilt.s})`,
                    boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.03)'
                  }
            }
          >
            {/* Window Header Bar */}
            <div className="h-12 border-b border-[#e5e7eb] dark:border-[#30363d] flex items-center px-4 bg-[#f3f4f5] dark:bg-[#21262d]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#c7c4d8] dark:bg-[#484f58] hover:bg-[#ba1a1a] transition-colors" />
                <div className="w-3 h-3 rounded-full bg-[#c7c4d8] dark:bg-[#484f58] hover:bg-[#f59e0b] transition-colors" />
                <div className="w-3 h-3 rounded-full bg-[#c7c4d8] dark:bg-[#484f58] hover:bg-[#10b981] transition-colors" />
              </div>
              <div className="mx-auto text-[13px] font-medium text-[#464555] dark:text-[#8b949e]">
                Technical Interview Session
              </div>
            </div>

            {/* Window Interactive Body */}
            <div className="flex-grow p-6 flex flex-col justify-between relative bg-[#f8f9fa] dark:bg-[#0d1117]/80">
              <div className="space-y-4">
                {/* 1. AI Message Bubble */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#e2dfff] dark:bg-[#3525cd]/30 text-[#3525cd] dark:text-[#c3c0ff] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-lg rounded-tl-none p-4 max-w-[88%] shadow-xs">
                    <p className="text-[14px] text-[#191c1d] dark:text-slate-100 leading-relaxed">
                      Tell me about a time you had to solve a difficult technical problem.
                    </p>
                  </div>
                </div>

                {/* 2. User Message Snippet */}
                <div className="flex gap-3.5 items-start flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-[#3525cd] text-white flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="bg-[#3525cd] text-white rounded-lg rounded-tr-none p-4 max-w-[88%] shadow-xs">
                    <p className="text-[14px] leading-relaxed">
                      I was leading a frontend migration to a new framework, and we hit a major performance bottleneck with our main data table rendering...
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Floating Real-time Analysis Overlay Card (Stitch Spec) */}
              <div
                className="mt-6 bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-lg p-5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)] relative z-20"
                style={{ transform: 'translateZ(30px)' }}
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#e5e7eb] dark:border-[#30363d]">
                  <span className="text-[14px] font-semibold text-[#191c1d] dark:text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
                    Real-time Analysis
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#e2dfff] dark:bg-[#3525cd]/40 text-[#3525cd] dark:text-[#c3c0ff]">
                    AI Calibrated
                  </span>
                </div>

                {/* 3 Metric Scores */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <div className="text-[12px] font-medium text-[#464555] dark:text-[#8b949e] mb-0.5">Clarity</div>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-[24px] font-bold text-[#3525cd] dark:text-[#c3c0ff]">
                        {counts.clarity}
                      </span>
                      <span className="text-[12px] text-[#596374] dark:text-[#8b949e]">/100</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] font-medium text-[#464555] dark:text-[#8b949e] mb-0.5">Structure</div>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-[24px] font-bold text-[#191c1d] dark:text-white">
                        {counts.structure}
                      </span>
                      <span className="text-[12px] text-[#596374] dark:text-[#8b949e]">/100</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] font-medium text-[#464555] dark:text-[#8b949e] mb-0.5">Technical Depth</div>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-[24px] font-bold text-[#3525cd] dark:text-[#c3c0ff]">
                        {counts.depth}
                      </span>
                      <span className="text-[12px] text-[#596374] dark:text-[#8b949e]">/100</span>
                    </div>
                  </div>
                </div>

                {/* Actionable Insight Box */}
                <div className="bg-[#f3f4f5] dark:bg-[#21262d] p-3 rounded-md border border-[#e5e7eb] dark:border-[#30363d] shimmer">
                  <p className="text-[13px] text-[#464555] dark:text-[#c7c4d8] leading-snug">
                    <span className="font-semibold text-[#3525cd] dark:text-[#c3c0ff]">Insight:</span> Your technical explanation was strong. Try giving a more specific measurable result next time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


