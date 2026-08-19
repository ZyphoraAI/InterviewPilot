import React, { useState } from 'react';
import { Mic, BarChart3, FileCheck2, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { ScrollSectionReveal } from './ScrollReveal';
import { ParallaxContainer } from '../common/ParallaxContainer';

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const featurePillars = [
    {
      id: 'interviews',
      icon: Mic,
      title: 'Adaptive Mock Interviews',
      subtitle: 'Voice & text realistic practice',
      description: 'Engage with AI interviewers tuned to specific company personas (Google, Meta, Stripe, Amazon). The engine asks relevant follow-up questions based on your exact answers, probing edge cases and architectural trade-offs.',
      bullets: [
        'Supports System Design, Coding, Behavioral & HR tracks',
        'Company-specific hiring bars & rubrics',
        'Customizable target levels from L4 to Staff / Lead'
      ],
      previewContent: {
        title: 'Google L5 Software Engineer Session',
        badge: 'Adaptive Flow',
        detail: 'Interviewer: "Walk me through how you handle race conditions during token refresh in a distributed client application."'
      }
    },
    {
      id: 'feedback',
      icon: BarChart3,
      title: 'STAR & Technical Feedback Engine',
      subtitle: 'Granular line-by-line scoring',
      description: 'Receive structured scorecards evaluating Communication, Technical Accuracy, STAR Structure, and Pacing immediately after completing your responses.',
      bullets: [
        'Instant STAR framework gap analysis',
        'Actionable sentence-level rewrite suggestions',
        'Filler word and pacing metrics'
      ],
      previewContent: {
        title: 'STAR Analysis Summary',
        badge: 'Score: 92/100',
        detail: 'Strengths: Clear Situation/Task framing. Recommendation: Add 2-3 quantified business outcomes (e.g., 30% latency reduction) in the Result section.'
      }
    },
    {
      id: 'resume',
      icon: FileCheck2,
      title: 'ATS Resume Matcher',
      subtitle: 'Optimize for hiring criteria',
      description: 'Upload your resume PDF or text to extract technical competencies, benchmark against target job descriptions, and fix keyword gaps before applying.',
      bullets: [
        'ATS compatibility score benchmarking',
        'Missing skill and keyword detector',
        'Target role alignment recommendations'
      ],
      previewContent: {
        title: 'Senior Frontend Resume Match',
        badge: 'ATS Match: 94%',
        detail: 'Detected: React, TypeScript, GraphQL, WebSockets. Recommended keywords: "A/B Testing", "System Architecture".'
      }
    },
    {
      id: 'analytics',
      icon: Cpu,
      title: 'Skill Matrix & Activity Logs',
      subtitle: 'Track readiness over time',
      description: 'Visualize your interview streaks, total practice time, category averages, and skill domain scores to enter your actual interviews with full confidence.',
      bullets: [
        'Weekly activity and streak tracking',
        'Mastery overview by topic area',
        'Historical session performance records'
      ],
      previewContent: {
        title: 'Candidate Readiness Matrix',
        badge: 'Ready for L5/L6',
        detail: '14 Practice Sessions Completed • 9.8 Hours Practiced • 5-Day Active Streak.'
      }
    }
  ];

  return (
    <ScrollSectionReveal
      id="features"
      className="py-20 md:py-28 bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#e5e7eb] dark:border-[#30363d] transition-colors"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-widest">
            Built for Technical Hiring Bars
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#191c1d] dark:text-white tracking-[-0.02em] leading-tight">
            Comprehensive Practice Environment
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#464555] dark:text-[#8b949e] leading-relaxed">
            Designed to match the exact interviewing rubrics and evaluation bars of premier technology companies.
          </p>
        </div>

        {/* Feature Tabs Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {featurePillars.map((feature, idx) => {
            const Icon = feature.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={feature.id}
                onClick={() => setActiveTab(idx)}
                className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-[#161b22] border-[#3525cd] dark:border-[#c3c0ff] shadow-sm ring-1 ring-[#3525cd] dark:ring-[#c3c0ff]'
                    : 'bg-white/80 dark:bg-[#161b22]/70 border-[#c7c4d8] dark:border-[#30363d] hover:border-[#3525cd] dark:hover:border-[#c3c0ff]'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg mb-3 flex items-center justify-center ${
                  isActive ? 'bg-[#3525cd] text-white' : 'bg-[#f3f4f5] dark:bg-[#21262d] text-[#3525cd] dark:text-[#c3c0ff]'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#191c1d] dark:text-white text-[15px]">
                  {feature.title}
                </h3>
                <p className="text-[13px] text-[#596374] dark:text-[#8b949e] mt-1">
                  {feature.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Feature Detail View */}
        <div className="bg-white dark:bg-[#161b22] border border-[#c7c4d8] dark:border-[#30363d] rounded-xl p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[12px] font-bold text-[#3525cd] dark:text-[#c3c0ff] uppercase tracking-wider">
                Module 0{activeTab + 1}
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#191c1d] dark:text-white">
                {featurePillars[activeTab].title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-[#464555] dark:text-[#8b949e] leading-relaxed">
                {featurePillars[activeTab].description}
              </p>

              <ul className="space-y-3 pt-2">
                {featurePillars[activeTab].bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] text-[#191c1d] dark:text-[#f0f6fc]">
                    <CheckCircle2 className="w-4 h-4 text-[#3525cd] dark:text-[#c3c0ff] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card Mock with Parallax Depth */}
            <div className="lg:col-span-6">
              <ParallaxContainer
                maxRotateX={3}
                maxRotateY={4}
                hoverScale={1.01}
                layerTranslationFactor={8}
                className="w-full"
                targetClassName="bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#c7c4d8] dark:border-[#30363d] rounded-xl p-6 space-y-4 shadow-xs"
              >
                <div
                  data-depth="0.3"
                  className="flex items-center justify-between pb-3 border-b border-[#e5e7eb] dark:border-[#30363d]"
                >
                  <span className="text-[13px] font-semibold text-[#191c1d] dark:text-white">
                    {featurePillars[activeTab].previewContent.title}
                  </span>
                  <span className="text-[11px] font-semibold text-[#3525cd] dark:text-[#c3c0ff] bg-[#e2dfff] dark:bg-[#3525cd]/30 px-2 py-0.5 rounded">
                    {featurePillars[activeTab].previewContent.badge}
                  </span>
                </div>
                <p
                  data-depth="0.75"
                  className="text-[13px] text-[#191c1d] dark:text-slate-200 leading-relaxed font-mono bg-white dark:bg-[#161b22] p-4 rounded-lg border border-[#e5e7eb] dark:border-[#30363d]"
                >
                  {featurePillars[activeTab].previewContent.detail}
                </p>
                <div
                  data-depth="1.0"
                  className="pt-1 flex items-center justify-between text-[12px] text-[#596374] dark:text-[#8b949e]"
                >
                  <span>Evaluated via calibrated rubric</span>
                  <span className="text-[#3525cd] dark:text-[#c3c0ff] font-semibold flex items-center gap-1">
                    Instant Feedback <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </ParallaxContainer>
            </div>
          </div>
        </div>
      </div>
    </ScrollSectionReveal>
  );
};

