import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';
import { ScrollSectionReveal } from './ScrollReveal';

export const Testimonials: React.FC = () => {
  return (
    <ScrollSectionReveal
      id="testimonials"
      className="py-20 md:py-28 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
            Verified Outcomes
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#191c1d] dark:text-white tracking-[-0.02em] leading-tight">
            Trusted by Software Engineers & Product Managers
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#464555] dark:text-[#8b949e] leading-relaxed">
            Candidates use InterviewPilot to build structure, quantify achievements, and communicate clearly under pressure.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-xl p-6 shadow-xs flex flex-col justify-between hover:border-[#3525cd] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#c7c4d8] dark:text-[#484f58]" />
                </div>

                <p className="text-[14px] text-[#464555] dark:text-[#c7c4d8] leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#e5e7eb] dark:border-[#30363d] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-9 h-9 rounded-full object-cover border border-[#e5e7eb] dark:border-[#30363d]"
                  />
                  <div>
                    <h4 className="text-[13px] font-bold text-[#191c1d] dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-[12px] text-[#596374] dark:text-[#8b949e]">
                      {item.role}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-[#3525cd] dark:text-[#c3c0ff] bg-[#e2dfff] dark:bg-[#3525cd]/30 px-2 py-0.5 rounded">
                  {item.outcome}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

