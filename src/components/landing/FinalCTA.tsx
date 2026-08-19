import React from 'react';
import { ArrowRight, CheckCircle2, Gauge } from 'lucide-react';
import { ScrollSectionReveal } from './ScrollReveal';

interface FinalCTAProps {
  onStartFree: () => void;
  onWatchDemo: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartFree, onWatchDemo }) => {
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
    <ScrollSectionReveal
      id="cta"
      className="py-20 md:py-28 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="rounded-2xl bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] p-8 sm:p-14 text-center space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-2">
            <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
              Ready for Your Next Career Move
            </span>
          </div>

          <h2 className="text-[30px] sm:text-[42px] font-bold tracking-tight text-[#191c1d] dark:text-white leading-[1.2] max-w-2xl mx-auto text-balance">
            Walk into your next interview prepared.
          </h2>

          <p className="text-[16px] sm:text-[17px] text-[#464555] dark:text-[#8b949e] max-w-xl mx-auto leading-relaxed">
            Practice realistic interviews, understand your weaknesses, and improve before it matters.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <button
              onClick={onStartFree}
              className="w-full sm:w-auto bg-[#3525cd] hover:bg-[#2a1da6] text-white text-[15px] font-semibold px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              id="cta-start-practicing-btn"
            >
              <span>Start Practicing Free</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={scrollToHowItWorks}
              className="w-full sm:w-auto bg-white dark:bg-[#161b22] text-[#191c1d] dark:text-white border border-[#c7c4d8] dark:border-[#30363d] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] text-[15px] font-semibold px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 flex items-center justify-center cursor-pointer"
              id="cta-see-showcase-btn"
            >
              <span>See How It Works</span>
            </button>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-[13px] text-[#464555] dark:text-[#8b949e] font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff]" />
              <span>Practice at your own pace</span>
            </div>
          </div>
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

