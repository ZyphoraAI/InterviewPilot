import React from 'react';
import { Target, Mic, FileText, CheckCircle2, Zap, Shield, Sparkles, Award } from 'lucide-react';
import { ScrollSectionReveal } from './ScrollReveal';

export const Testimonials: React.FC = () => {
  const pillars = [
    {
      icon: Target,
      title: 'Objective 100-Point Rubrics',
      description:
        'Eliminate subjective guesswork with calibrated rubrics evaluating technical depth, structured STAR methodology, edge-case mitigation, and clarity.',
      tag: 'Scoring Precision'
    },
    {
      icon: Mic,
      title: 'Live Speech & Pacing Intelligence',
      description:
        'Track words-per-minute pacing, pause hesitation, and filler word frequency in real time so you stay calm and concise under interview pressure.',
      tag: 'Communication Telemetry'
    },
    {
      icon: FileText,
      title: 'Resume & Project Deep Dives',
      description:
        'Upload your resume to extract candidate context. The AI interviewer asks probing follow-ups directly on the architectures and projects you built.',
      tag: 'ATS & Context'
    }
  ];

  return (
    <ScrollSectionReveal
      id="methodology"
      className="py-20 md:py-28 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3525cd]/10 dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The InterviewPilot Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#191c1d] dark:text-white tracking-tight leading-tight">
            How Calibrated Practice Accelerates Readiness
          </h2>
          <p className="text-sm sm:text-base text-[#464555] dark:text-[#8b949e] leading-relaxed">
            Engineered to simulate realistic engineering, systems, and leadership hiring loops with targeted feedback.
          </p>
        </div>

        {/* Methodology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-2xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between hover:border-[#3525cd] transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#3525cd]/10 dark:bg-[#3525cd]/25 text-[#3525cd] dark:text-[#c3c0ff] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#3525cd] dark:text-[#c3c0ff] bg-[#e2dfff] dark:bg-[#3525cd]/30 px-2.5 py-1 rounded-md border border-[#c7c4d8]/50 dark:border-[#3525cd]/30">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#191c1d] dark:text-white group-hover:text-[#3525cd] dark:group-hover:text-[#c3c0ff] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#464555] dark:text-[#8b949e] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#e5e7eb] dark:border-[#30363d] flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Integrated in every practice session</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

