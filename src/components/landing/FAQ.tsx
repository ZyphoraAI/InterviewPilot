import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../../data/mockData';
import { ScrollSectionReveal } from './ScrollReveal';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <ScrollSectionReveal
      id="faq"
      className="py-20 md:py-28 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
            Common Questions
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#191c1d] dark:text-white tracking-[-0.02em] leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#464555] dark:text-[#8b949e] leading-relaxed">
            Everything you need to know about practicing, scoring rubrics, and privacy.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className={`bg-white dark:bg-[#161b22] border rounded-xl overflow-hidden shadow-xs transition-colors ${
                  isOpen
                    ? 'border-[#3525cd] dark:border-[#c3c0ff]'
                    : 'border-[#c7c4d8] dark:border-[#30363d] hover:border-[#3525cd]'
                }`}
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className={`font-semibold text-[15px] ${isOpen ? 'text-[#3525cd] dark:text-[#c3c0ff]' : 'text-[#191c1d] dark:text-white'}`}>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-[#3525cd] dark:text-[#c3c0ff]' : 'text-[#596374] dark:text-[#8b949e]'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-[14px] text-[#464555] dark:text-[#c7c4d8] leading-relaxed border-t border-[#e5e7eb] dark:border-[#30363d] pt-3.5">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

