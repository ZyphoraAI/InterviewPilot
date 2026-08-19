import React, { useState } from 'react';
import {
  Search,
  Building2,
  Briefcase,
  SlidersHorizontal,
  Check,
  Plus,
  Sparkles,
  ShieldCheck,
  Globe,
  MapPin,
  Users,
  ChevronRight,
  Info,
  X,
  FileText
} from 'lucide-react';
import { CompanyInfo, CustomCompanyDetails } from '../../types/company';
import { POPULAR_COMPANIES, searchCompanies } from '../../data/companyData';

interface Props {
  selectedCompanyName: string;
  onSelectCompany: (companyName: string, customDetails?: CustomCompanyDetails) => void;
  targetRole: string;
  onTargetRoleChange?: (role: string) => void;
  jobDescription?: string;
  onJobDescriptionChange?: (jd: string) => void;
}

export const CompanySearchSelector: React.FC<Props> = ({
  selectedCompanyName,
  onSelectCompany,
  targetRole,
  onTargetRoleChange,
  jobDescription = '',
  onJobDescriptionChange
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  // Custom Company Form state
  const [customName, setCustomName] = useState('');
  const [customIndustry, setCustomIndustry] = useState('Technology');
  const [customDescription, setCustomDescription] = useState('');
  const [customDepartment, setCustomDepartment] = useState('');
  const [customLocation, setCustomLocation] = useState('Remote / Onsite');
  const [customEmploymentType, setCustomEmploymentType] = useState<'Full-time' | 'Contract' | 'Internship' | 'Part-time' | 'Remote'>('Full-time');
  const [customJd, setCustomJd] = useState(jobDescription);
  const [customNotes, setCustomNotes] = useState('');

  const filteredCompanies = searchCompanies(searchQuery, selectedIndustry);

  const industriesList = [
    'All',
    'Technology & Internet',
    'E-Commerce & Cloud Computing (AWS)',
    'Software & Cloud Services (Azure)',
    'Social Technology & AI',
    'Consumer Electronics & Software',
    'Entertainment & Streaming',
    'Semiconductors, AI Hardware & Accelerated Computing',
    'Artificial Intelligence & Large Language Models',
    'Automotive, Clean Energy & Robotics'
  ];

  const handleApplyCustomCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const details: CustomCompanyDetails = {
      name: customName.trim(),
      industry: customIndustry,
      description: customDescription,
      department: customDepartment,
      location: customLocation,
      employmentType: customEmploymentType,
      jobDescription: customJd,
      additionalNotes: customNotes
    };

    if (onJobDescriptionChange && customJd) {
      onJobDescriptionChange(customJd);
    }

    onSelectCompany(customName.trim(), details);
    setIsCustomModalOpen(false);
  };

  const selectedCompanyObj = POPULAR_COMPANIES.find(
    c => c.name.toLowerCase() === selectedCompanyName.toLowerCase()
  );

  return (
    <div className="space-y-6">
      {/* Header & Search Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-500" />
              Target Company & Interview Bar
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a company to tailor behavioral, technical, and architectural questions to its known hiring style.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCustomModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Custom Company</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search companies by name, industry, or key roles (e.g., Google, Amazon, AI, Cloud)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Industry Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {industriesList.slice(0, 6).map((ind) => (
            <button
              type="button"
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedIndustry === ind
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {ind === 'All' ? 'All Companies' : ind.split('&')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Company Banner if active */}
      {selectedCompanyName && selectedCompanyName !== 'General Interview' && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-500/30 flex items-start justify-between gap-4 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md">
              {selectedCompanyName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Preparing for {selectedCompanyName}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500 text-white uppercase tracking-wider">
                  Target Selected
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {selectedCompanyObj?.behavioralCulture || `Tailored practice round calibrated for ${selectedCompanyName}'s hiring bar and role demands.`}
              </p>

              {selectedCompanyObj?.interviewPrepCategories && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedCompanyObj.interviewPrepCategories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectCompany('General Interview')}
            className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* Company Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Option 0: General / Standard Interview */}
        <button
          type="button"
          onClick={() => onSelectCompany('General Interview')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
            selectedCompanyName === 'General Interview' || !selectedCompanyName
              ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-md'
              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs">
                GEN
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">General Tech Interview</h4>
                <p className="text-[10px] text-slate-500">Standard Industry Bar</p>
              </div>
            </div>
            {(selectedCompanyName === 'General Interview' || !selectedCompanyName) && (
              <Check className="w-4 h-4 text-blue-500" />
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
            Standard role questions focused on algorithms, software architecture, and STAR behavioral questions without company-specific culture framing.
          </p>
        </button>

        {/* Company Cards */}
        {filteredCompanies.map((comp) => {
          const isSelected = selectedCompanyName.toLowerCase() === comp.name.toLowerCase();
          return (
            <button
              type="button"
              key={comp.id}
              onClick={() => onSelectCompany(comp.name)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative group ${
                isSelected
                  ? 'bg-blue-500/10 border-blue-500 text-slate-900 dark:text-white ring-2 ring-blue-500/50 shadow-md'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`px-2.5 py-1 rounded-xl border font-black text-xs ${comp.logoBgColor || 'bg-blue-500/10 text-blue-600'}`}>
                    {comp.name.substring(0, 3).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                      {comp.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 truncate max-w-[140px]">
                      {comp.industry}
                    </p>
                  </div>
                </div>

                {isSelected ? (
                  <Check className="w-4 h-4 text-blue-500 shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors shrink-0" />
                )}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-2">
                {comp.description}
              </p>

              <div className="flex items-center gap-1 flex-wrap">
                {comp.interviewPrepCategories.slice(0, 2).map((cat) => (
                  <span
                    key={cat}
                    className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-slate-200/60 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </button>
          );
        })}

        {/* Custom Company Card Option */}
        <button
          type="button"
          onClick={() => setIsCustomModalOpen(true)}
          className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 text-slate-600 dark:text-slate-400 hover:border-blue-400 transition-all text-left flex flex-col justify-center gap-2 cursor-pointer"
        >
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <Plus className="w-4 h-4" />
            <span className="font-bold text-xs">Enter Custom Company</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Specify any startup, agency, or target enterprise with custom role & job description parameters.
          </p>
        </button>
      </div>

      {/* Public Information Disclaimer Notice */}
      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 flex items-start gap-2.5 text-xs">
        <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          <span className="font-bold text-slate-700 dark:text-slate-300">Public Information Disclaimer:</span> InterviewPilot uses publicly available information, user-provided job descriptions, and general industry knowledge to create practice interviews. These questions are simulations and are not actual or confidential interview questions.
        </p>
      </div>

      {/* CUSTOM COMPANY MODAL */}
      {isCustomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Add Custom Target Company</h3>
                  <p className="text-xs text-slate-500">Configure custom company & job description details.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplyCustomCompany} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-slate-700 dark:text-slate-300">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Stripe, Datadog, Figma, Acme Corp..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-700 dark:text-slate-300">Industry</label>
                  <input
                    type="text"
                    value={customIndustry}
                    onChange={(e) => setCustomIndustry(e.target.value)}
                    placeholder="e.g. Fintech, SaaS, Healthcare..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-700 dark:text-slate-300">Employment Type</label>
                  <select
                    value={customEmploymentType}
                    onChange={(e) => setCustomEmploymentType(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Company Overview / Culture Notes</label>
                <textarea
                  rows={2}
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="e.g. High-growth payments startup focused on developer experience, API reliability, and fast shipping."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Target Job Description (Optional)</span>
                  <span className="text-[10px] text-slate-400">Extracts skills & requirements</span>
                </label>
                <textarea
                  rows={4}
                  value={customJd}
                  onChange={(e) => setCustomJd(e.target.value)}
                  placeholder="Paste job posting text here (responsibilities, required qualifications, technical stack)..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-[11px]"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCustomModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md transition-colors"
                >
                  Apply Custom Company
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
