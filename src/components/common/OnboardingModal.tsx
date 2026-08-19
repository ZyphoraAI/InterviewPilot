import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Layers,
  Building,
  Zap,
  X,
  Target,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { InterviewType } from '../../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartFirstInterview: (config: {
    role: string;
    level: string;
    type: InterviewType;
    company?: string;
  }) => void;
}

const COMMON_ROLES = [
  'Software Engineer',
  'Senior Full Stack Engineer',
  'Frontend Engineer',
  'Backend Engineer',
  'System Design Architect',
  'Product Manager',
  'Engineering Manager',
  'Data Scientist'
];

const EXPERIENCE_LEVELS = [
  { id: 'Entry Level', label: 'Entry Level (0-2 yrs)' },
  { id: 'Mid Level', label: 'Mid-Level (3-5 yrs)' },
  { id: 'Senior', label: 'Senior (6-9 yrs)' },
  { id: 'Staff / Principal', label: 'Staff / Principal (10+ yrs)' }
];

const INTERVIEW_MODES: { id: InterviewType; label: string; desc: string }[] = [
  {
    id: 'Behavioral',
    label: 'Behavioral & Leadership (STAR)',
    desc: 'Conflict resolution, leadership impact, and executive communication.'
  },
  {
    id: 'System Design',
    label: 'System Design & Architecture',
    desc: 'High-scale distributed systems, database partitioning, and trade-offs.'
  },
  {
    id: 'Technical',
    label: 'Technical & Framework Deep Dive',
    desc: 'Framework concepts, concurrency, APIs, and clean code architecture.'
  },
  {
    id: 'Code Interview',
    label: 'Coding & Algorithmic Practice',
    desc: 'Interactive code editor with syntax execution and Big-O analysis.'
  }
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onStartFirstInterview
}) => {
  const { user, profile, updateProfile } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [targetRole, setTargetRole] = useState(profile.targetRole || 'Software Engineer');
  const [experienceLevel, setExperienceLevel] = useState(profile.experienceLevel || 'Senior');
  const [selectedType, setSelectedType] = useState<InterviewType>('Behavioral');
  const [targetCompany, setTargetCompany] = useState(profile.targetCompanies?.[0] || '');

  if (!isOpen) return null;

  const handleFinish = (startInterview: boolean) => {
    updateProfile({
      targetRole,
      experienceLevel,
      targetCompanies: targetCompany ? [targetCompany] : []
    });

    if (startInterview) {
      onStartFirstInterview({
        role: targetRole,
        level: experienceLevel,
        type: selectedType,
        company: targetCompany || undefined
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Header with Step Indicator & Close */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e5e7eb] dark:border-[#30363d]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#3525cd] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              IP
            </div>
            <div>
              <h2 className="font-bold text-sm text-[#191c1d] dark:text-white">
                Personalize Your Interview Prep
              </h2>
              <p className="text-[11px] text-[#596374] dark:text-[#8b949e]">
                Step {step} of 3 • {step === 1 ? 'Target Role' : step === 2 ? 'Practice Focus' : 'Ready'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white hover:bg-[#f3f4f5] dark:hover:bg-[#21262d] transition-colors cursor-pointer"
            aria-label="Skip onboarding"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full bg-[#edeeef] dark:bg-[#30363d] h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-[#3525cd] dark:bg-[#c3c0ff] h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Step 1: Target Role & Experience Level */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-bold text-base text-[#191c1d] dark:text-white">
                What role are you targeting?
              </h3>
              <p className="text-xs text-[#596374] dark:text-[#8b949e]">
                InterviewPilot will calibrate questions and evaluation criteria to this domain.
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc]">
                Target Title / Discipline
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Full Stack Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#c7c4d8] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-xs font-medium text-[#191c1d] dark:text-white focus:outline-none focus:border-[#3525cd]"
              />

              {/* Quick Suggestions Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {COMMON_ROLES.slice(0, 5).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setTargetRole(role)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      targetRole === role
                        ? 'bg-[#3525cd] text-white font-semibold'
                        : 'bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="block text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc]">
                Experience Seniority Level
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setExperienceLevel(lvl.id)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      experienceLevel === lvl.id
                        ? 'border-[#3525cd] bg-[#e2dfff]/40 dark:bg-[#3525cd]/20 text-[#3525cd] dark:text-[#c3c0ff] font-bold'
                        : 'border-[#e5e7eb] dark:border-[#30363d] text-[#464555] dark:text-[#8b949e] hover:border-[#c7c4d8]'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[#e5e7eb] dark:border-[#30363d]">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-semibold text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white cursor-pointer"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!targetRole.trim()}
                className="btn-stitch-primary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Practice Focus & Target Company */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-bold text-base text-[#191c1d] dark:text-white">
                Choose your primary focus
              </h3>
              <p className="text-xs text-[#596374] dark:text-[#8b949e]">
                Select the format you want to practice first.
              </p>
            </div>

            <div className="space-y-2">
              {INTERVIEW_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedType(mode.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    selectedType === mode.id
                      ? 'border-[#3525cd] bg-[#e2dfff]/40 dark:bg-[#3525cd]/20 shadow-xs'
                      : 'border-[#e5e7eb] dark:border-[#30363d] hover:border-[#c7c4d8]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                      selectedType === mode.id
                        ? 'border-[#3525cd] bg-[#3525cd]'
                        : 'border-[#c7c4d8]'
                    }`}
                  >
                    {selectedType === mode.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#191c1d] dark:text-white">
                      {mode.label}
                    </h4>
                    <p className="text-[11px] text-[#596374] dark:text-[#8b949e] mt-0.5">
                      {mode.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-1.5 pt-1">
              <label className="block text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc]">
                Target Company (Optional)
              </label>
              <input
                type="text"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                placeholder="e.g. Google, Stripe, Meta, Apple (or leave blank)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#c7c4d8] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-xs font-medium text-[#191c1d] dark:text-white focus:outline-none focus:border-[#3525cd]"
              />
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[#e5e7eb] dark:border-[#30363d]">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-stitch-primary px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Review & Launch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation & Launch */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-lg text-[#191c1d] dark:text-white">
                You're Ready to Practice!
              </h3>
              <p className="text-xs text-[#596374] dark:text-[#8b949e] max-w-sm mx-auto">
                We've configured your candidate profile and calibrated the AI interviewer to your goals.
              </p>
            </div>

            {/* Profile Summary Card */}
            <div className="p-4 rounded-xl bg-[#f8f9fa] dark:bg-[#0d1117] border border-[#e5e7eb] dark:border-[#30363d] text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#596374] dark:text-[#8b949e]">Target Role:</span>
                <span className="font-bold text-[#191c1d] dark:text-white">{targetRole}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#596374] dark:text-[#8b949e]">Seniority:</span>
                <span className="font-bold text-[#191c1d] dark:text-white">{experienceLevel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#596374] dark:text-[#8b949e]">First Practice:</span>
                <span className="font-bold text-[#3525cd] dark:text-[#c3c0ff]">{selectedType}</span>
              </div>
              {targetCompany && (
                <div className="flex justify-between">
                  <span className="text-[#596374] dark:text-[#8b949e]">Target Company:</span>
                  <span className="font-bold text-[#191c1d] dark:text-white">{targetCompany}</span>
                </div>
              )}
            </div>

            <div className="pt-3 space-y-2">
              <button
                type="button"
                onClick={() => handleFinish(true)}
                className="w-full py-3 rounded-xl bg-[#3525cd] hover:bg-[#2a1da6] text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current text-amber-300" />
                <span>Start First Mock Interview Now</span>
              </button>

              <button
                type="button"
                onClick={() => handleFinish(false)}
                className="w-full py-2.5 rounded-xl bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
