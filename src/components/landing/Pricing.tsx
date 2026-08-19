import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { pricingTiers } from '../../data/mockData';
import { ScrollSectionReveal } from './ScrollReveal';

interface PricingProps {
  onSelectTier: (tierId: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectTier }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <ScrollSectionReveal
      id="pricing"
      className="py-20 md:py-28 bg-white dark:bg-[#161b22] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
            Plans & Pricing
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#191c1d] dark:text-white tracking-[-0.02em] leading-tight">
            Transparent, Predictable Pricing
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#464555] dark:text-[#8b949e] leading-relaxed">
            Start with our free tier or upgrade for full access to company prep briefs and voice practice sessions.
          </p>

          {/* Billing Switcher */}
          <div className="pt-3 flex items-center justify-center gap-3">
            <span className={`text-[13px] font-medium ${!isAnnual ? 'text-[#191c1d] dark:text-white font-bold' : 'text-[#596374] dark:text-[#8b949e]'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-11 h-6 rounded-full bg-[#edeeef] dark:bg-[#30363d] transition-colors p-0.5 cursor-pointer border border-[#c7c4d8] dark:border-[#484f58]"
              aria-label="Toggle annual billing"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#3525cd] shadow-xs transform transition-transform ${
                  isAnnual ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-[13px] font-medium flex items-center gap-1.5 ${isAnnual ? 'text-[#191c1d] dark:text-white font-bold' : 'text-[#596374] dark:text-[#8b949e]'}`}>
              <span>Yearly</span>
              <span className="text-[11px] font-semibold text-[#3525cd] dark:text-[#c3c0ff] bg-[#e2dfff] dark:bg-[#3525cd]/30 px-2 py-0.5 rounded">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingTiers.map((tier) => {
            const price = isAnnual ? tier.priceYearly : tier.priceMonthly;
            return (
              <div
                key={tier.id}
                className={`relative rounded-xl p-7 flex flex-col justify-between transition-all ${
                  tier.highlighted
                    ? 'bg-[#f8f9fa] dark:bg-[#0d1117] border-2 border-[#3525cd] dark:border-[#c3c0ff] shadow-md'
                    : 'bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] shadow-xs hover:border-[#3525cd]'
                }`}
              >
                {/* Popular Badge */}
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#3525cd] text-white text-[11px] font-bold tracking-wide uppercase shadow-xs">
                    {tier.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-[20px] font-bold text-[#191c1d] dark:text-white">
                      {tier.name}
                    </h3>
                    <p className="text-[13px] text-[#596374] dark:text-[#8b949e] mt-1 min-h-[36px]">
                      {tier.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-[36px] font-extrabold text-[#191c1d] dark:text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="text-[13px] text-[#596374] dark:text-[#8b949e] font-medium">
                      {price === 0 ? 'forever' : `/ mo ${isAnnual ? '(billed annually)' : ''}`}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="text-[12px] font-bold text-[#191c1d] dark:text-slate-200 uppercase tracking-wider">
                      Included:
                    </p>
                    <ul className="space-y-2.5">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-[#464555] dark:text-[#f0f6fc]">
                          <Check className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#e5e7eb] dark:border-[#30363d]">
                  <button
                    onClick={() => onSelectTier(tier.id)}
                    className={`w-full py-3 rounded-lg text-[14px] font-semibold transition-all cursor-pointer ${
                      tier.highlighted
                        ? 'bg-[#3525cd] hover:bg-[#2a1da6] text-white shadow-xs hover:shadow-sm'
                        : 'bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#edeeef] dark:hover:bg-[#30363d] text-[#191c1d] dark:text-white border border-[#c7c4d8] dark:border-[#484f58]'
                    }`}
                  >
                    {tier.ctaText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

