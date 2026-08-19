import React, { useState, useEffect } from 'react';
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BarChart2,
  Tag,
  Plus,
  X,
  RefreshCw,
  Briefcase,
  Target,
  Award,
  BookOpen,
  Sliders,
  Edit3,
  Layers,
  ArrowRight,
  Trash2,
  Copy,
  Check,
  Search,
  HelpCircle,
  Zap,
  ChevronRight,
  ChevronDown,
  FileCode,
  ListFilter,
  CheckSquare,
  ShieldAlert,
  SlidersHorizontal,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ResumeVersion, BulletPointImprovementResult, PersonalizedQuestion, JobMatchAnalysis } from '../../types';

interface ResumeModuleProps {
  onStartInterviewWithResume?: (resumeVersion: ResumeVersion) => void;
}

export const ResumeModule: React.FC<ResumeModuleProps> = ({ onStartInterviewWithResume }) => {
  const {
    resumeVersions,
    activeResume,
    setActiveResumeVersion,
    addResumeVersion,
    updateResumeVersion,
    deleteResumeVersion,
    profile,
    checkFeatureAllowed,
    openUpgradeModal,
    recordUsage,
    isPro,
    usage,
    planLimits
  } = useAuth();

  // Active Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'feedback' | 'bullet_editor' | 'job_match' | 'questions' | 'extracted_data' | 'versions'>('overview');

  // File Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Manual Paste Text State
  const [showManualPaste, setShowManualPaste] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [manualTitle, setManualTitle] = useState('');

  // Target Role & Configuration Form State
  const [targetRole, setTargetRole] = useState(activeResume?.targetRole || profile.targetRole || 'Senior Full Stack Engineer');
  const [industry, setIndustry] = useState(activeResume?.industry || 'Technology');
  const [experienceLevel, setExperienceLevel] = useState(activeResume?.experienceLevel || profile.experienceLevel || 'Senior');
  const [targetCompany, setTargetCompany] = useState(activeResume?.targetCompany || profile.targetCompanies?.[0] || 'Google');
  const [jobDescription, setJobDescription] = useState(activeResume?.jobDescription || '');

  // Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Bullet Editor State
  const [customBullet, setCustomBullet] = useState('');
  const [improvingBullet, setImprovingBullet] = useState(false);
  const [currentBulletFix, setCurrentBulletFix] = useState<BulletPointImprovementResult | null>(null);

  // Job Match State
  const [customJobDesc, setCustomJobDesc] = useState('');
  const [matchingJob, setMatchingJob] = useState(false);
  const [jobMatchResult, setJobMatchResult] = useState<JobMatchAnalysis | null>(activeResume?.jobMatch || null);

  // Copy State
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // New Skill Add State
  const [newSkillInput, setNewSkillInput] = useState('');

  // Update target state if activeResume changes
  useEffect(() => {
    if (activeResume) {
      setTargetRole(activeResume.targetRole || profile.targetRole || 'Senior Full Stack Engineer');
      setIndustry(activeResume.industry || 'Technology');
      setExperienceLevel(activeResume.experienceLevel || profile.experienceLevel || 'Senior');
      setTargetCompany(activeResume.targetCompany || profile.targetCompanies?.[0] || 'Google');
      setJobDescription(activeResume.jobDescription || '');
      setJobMatchResult(activeResume.jobMatch || null);
    }
  }, [activeResume, profile]);

  // Handle Drag events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  // Core File Upload & AI Processing Pipeline
  const handleFileSelected = async (file: File) => {
    setUploadError(null);

    // Format validation
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!['pdf', 'docx', 'txt'].includes(ext || '')) {
      setUploadError('Invalid file format. Please upload a PDF, DOCX, or TXT file.');
      return;
    }

    // Size validation (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File size exceeds maximum 10MB limit.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(15);

    try {
      const formData = new FormData();
      formData.append('file', file);

      setUploadProgress(35);
      const parseRes = await fetch('/api/resume/parse', {
        method: 'POST',
        body: formData
      });

      setUploadProgress(60);
      const parseData = await parseRes.json();

      if (!parseData.success || !parseData.text) {
        throw new Error(parseData.error || 'Failed to extract text from resume file.');
      }

      setUploadProgress(80);
      // Run AI Analysis
      await runFullAnalysis(parseData.text, file.name, parseData.fileSize);
      setUploadProgress(100);
    } catch (err: any) {
      console.error('Upload Error:', err);
      setUploadError(err.message || 'An error occurred while uploading and parsing your resume.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Process Manual Text Submission
  const handleManualTextSubmit = async () => {
    if (!pastedText || pastedText.trim().length < 50) {
      setUploadError('Please paste at least 50 characters of resume text.');
      return;
    }
    setUploadError(null);
    setIsUploading(true);
    setUploadProgress(50);
    try {
      const title = manualTitle.trim() || 'Pasted Resume Text';
      await runFullAnalysis(pastedText, `${title}.txt`, `${(pastedText.length / 1024).toFixed(1)} KB`);
      setShowManualPaste(false);
      setPastedText('');
      setManualTitle('');
    } catch (err: any) {
      setUploadError(err.message || 'Failed to analyze pasted text.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Run AI Analysis API
  const runFullAnalysis = async (resumeText: string, fileName: string, fileSize: string) => {
    // 1. Check plan limit for resume analysis
    const check = checkFeatureAllowed('resume_analysis');
    if (!check.allowed) {
      openUpgradeModal({
        featureName: 'AI Resume & ATS Analyzer',
        reason: check.reason || 'You have reached your free monthly limit of 2 resume analyses.',
        limit: check.limit,
        currentUsage: check.currentUsage
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: resumeText,
          targetRole,
          industry,
          experienceLevel,
          company: targetCompany,
          jobDescription
        })
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'AI Resume Analysis failed.');
      }

      const newVersion: ResumeVersion = {
        id: 'res-' + Date.now(),
        name: fileName.replace(/\.[^/.]+$/, '') + ' (' + targetRole + ')',
        targetRole,
        industry,
        experienceLevel,
        targetCompany,
        jobDescription,
        fileName,
        fileSize,
        uploadedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        rawText: resumeText,
        structuredData: data.structuredData,
        scoreBreakdown: data.scoreBreakdown,
        feedback: data.feedback,
        jobMatch: data.jobMatch || null,
        personalizedQuestions: data.personalizedQuestions || [],
        bulletImprovements: [],
        isActive: true
      };

      addResumeVersion(newVersion);
      recordUsage('resumeAnalysesUsed', 1);
      setActiveTab('overview');
    } catch (err: any) {
      console.error('Analysis Error:', err);
      setUploadError(err.message || 'Failed to run full AI resume analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Re-run analysis on active resume with updated configuration
  const handleReanalyzeActive = async () => {
    if (!activeResume) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: activeResume.rawText,
          targetRole,
          industry,
          experienceLevel,
          company: targetCompany,
          jobDescription
        })
      });

      const data = await res.json();
      if (data.success) {
        updateResumeVersion(activeResume.id, {
          targetRole,
          industry,
          experienceLevel,
          targetCompany,
          jobDescription,
          structuredData: data.structuredData,
          scoreBreakdown: data.scoreBreakdown,
          feedback: data.feedback,
          personalizedQuestions: data.personalizedQuestions || activeResume.personalizedQuestions
        });
      }
    } catch (err) {
      console.error('Re-analyze error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle Bullet Improvement API
  const handleImproveBullet = async (bulletTextToImprove?: string) => {
    const targetText = bulletTextToImprove || customBullet;
    if (!targetText.trim()) return;

    setImprovingBullet(true);
    try {
      const res = await fetch('/api/resume/improve-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bulletText: targetText,
          targetRole: activeResume?.targetRole || targetRole,
          context: activeResume?.structuredData?.candidateName || ''
        })
      });

      const data = await res.json();
      if (data.success) {
        const fix: BulletPointImprovementResult = {
          original: data.original,
          problemsDetected: data.problemsDetected || [],
          improvedVersion: data.improvedVersion,
          reasonForImprovement: data.reasonForImprovement
        };
        setCurrentBulletFix(fix);

        // Save to active resume version history
        if (activeResume) {
          const updatedImprovements = [fix, ...(activeResume.bulletImprovements || []).filter(b => b.original !== fix.original)];
          updateResumeVersion(activeResume.id, { bulletImprovements: updatedImprovements });
        }
      }
    } catch (err) {
      console.error('Bullet improve error:', err);
    } finally {
      setImprovingBullet(false);
    }
  };

  // Handle Job Description Matching
  const handleMatchJobDescription = async () => {
    if (!customJobDesc.trim() || !activeResume) return;

    setMatchingJob(true);
    try {
      const res = await fetch('/api/resume/match-job', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: activeResume.rawText,
          jobDescription: customJobDesc,
          targetRole: activeResume.targetRole,
          company: activeResume.targetCompany
        })
      });

      const data = await res.json();
      if (data.success) {
        const matchResult: JobMatchAnalysis = {
          overallMatchScore: data.overallMatchScore,
          matchingSkills: data.matchingSkills,
          missingSkills: data.missingSkills,
          relevantExperience: data.relevantExperience,
          missingKeywords: data.missingKeywords,
          potentialGaps: data.potentialGaps,
          recommendedImprovements: data.recommendedImprovements
        };
        setJobMatchResult(matchResult);
        updateResumeVersion(activeResume.id, {
          jobDescription: customJobDesc,
          jobMatch: matchResult
        });
      }
    } catch (err) {
      console.error('Match job error:', err);
    } finally {
      setMatchingJob(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && activeResume) {
      const updatedSkills = [...(activeResume.structuredData.skills || []), newSkillInput.trim()];
      updateResumeVersion(activeResume.id, {
        structuredData: {
          ...activeResume.structuredData,
          skills: updatedSkills
        }
      });
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    if (activeResume) {
      const updatedSkills = (activeResume.structuredData.skills || []).filter(s => s !== skill);
      updateResumeVersion(activeResume.id, {
        structuredData: {
          ...activeResume.structuredData,
          skills: updatedSkills
        }
      });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Top Banner & Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Executive Resume Strategist & ATS Benchmarking</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            AI Resume Analyzer & Context
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Upload candidate resumes to extract structured skills, audit ATS score breakdowns, polish bullet points with real metrics, and feed context into personalized AI mock interviews.
          </p>
        </div>

        {activeResume && onStartInterviewWithResume && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onStartInterviewWithResume(activeResume)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>Practice Interview with This Resume</span>
            </button>
          </div>
        )}
      </div>

      {/* Target Role & Configuration Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <SlidersHorizontal className="w-4 h-4 text-blue-500" />
            <span>Target Role Alignment & Company Bar</span>
          </div>
          {activeResume && (
            <button
              onClick={handleReanalyzeActive}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>Re-analyze with Updated Target</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Target Role</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Senior Full Stack Engineer"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Industry</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Technology"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Experience Level</label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="Student">Student</option>
              <option value="Internship">Internship</option>
              <option value="Entry Level">Entry Level</option>
              <option value="Mid Level">Mid Level</option>
              <option value="Senior">Senior</option>
              <option value="Executive">Executive</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Target Company Bar</label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Google, Stripe, Meta"
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Upload Sidebar + Analysis Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Upload Dropzone & Versions Manager */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upload Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Upload className="w-4 h-4 text-blue-500" />
                <span>Upload Resume</span>
              </h3>
              <button
                onClick={() => setShowManualPaste(!showManualPaste)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {showManualPaste ? 'Use File Upload' : 'Paste Text'}
              </button>
            </div>

            {uploadError && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Upload Error</p>
                  <p className="text-[11px] opacity-90">{uploadError}</p>
                </div>
              </div>
            )}

            {!showManualPaste ? (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                  dragActive
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-950/50'
                }`}
              >
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileInputChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  disabled={isUploading || isAnalyzing}
                />

                {isUploading || isAnalyzing ? (
                  <div className="space-y-3 py-4 w-full px-4">
                    <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {isUploading ? 'Extracting Text...' : 'Gemini AI Analyzing Resume...'}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Benchmarking ATS scores & extracting experience</p>
                    </div>
                    {isUploading && (
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-blue-600 h-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2 py-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        Drag & Drop or click to upload
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Supports PDF, DOCX, TXT (Max 10MB)
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Manual Paste Form */
              <div className="space-y-3">
                <input
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="Resume Title (e.g., Software Engineer Resume)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  rows={6}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste raw text from your resume here..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono"
                />
                <button
                  onClick={handleManualTextSubmit}
                  disabled={isUploading || isAnalyzing || !pastedText.trim()}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Analyze Pasted Resume Text</span>
                </button>
              </div>
            )}
          </div>

          {/* Stored Resume Versions Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-500" />
                <span>Resume Version History ({resumeVersions.length})</span>
              </h3>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {resumeVersions.map((version) => (
                <div
                  key={version.id}
                  onClick={() => setActiveResumeVersion(version.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    version.isActive
                      ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 text-slate-900 dark:text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/50'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <FileText className={`w-4 h-4 mt-0.5 shrink-0 ${version.isActive ? 'text-blue-500' : 'text-slate-400'}`} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold truncate text-slate-900 dark:text-white">{version.name}</p>
                        {version.isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">Active</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {version.targetRole} • {version.scoreBreakdown?.overallScore || 'N/A'}/100
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteResumeVersion(version.id);
                    }}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Delete resume version"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content Body: Tabs & Detailed Analysis */}
        <div className="lg:col-span-8 space-y-6">
          {activeResume ? (
            <>
              {/* Tabs Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'overview'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <BarChart2 className="w-3.5 h-3.5" />
                  <span>Overview & ATS Scores</span>
                </button>

                <button
                  onClick={() => setActiveTab('feedback')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'feedback'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Detailed AI Audit</span>
                </button>

                <button
                  onClick={() => setActiveTab('bullet_editor')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'bullet_editor'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Bullet Point Fixer</span>
                </button>

                <button
                  onClick={() => setActiveTab('job_match')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'job_match'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Job Matcher</span>
                </button>

                <button
                  onClick={() => setActiveTab('questions')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'questions'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Resume Questions ({activeResume.personalizedQuestions?.length || 0})</span>
                </button>

                <button
                  onClick={() => setActiveTab('extracted_data')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'extracted_data'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Extracted Fields</span>
                </button>
              </div>

              {/* TAB 1: OVERVIEW & ATS SCORES */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Top Score Scorecard */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center sm:text-left z-10">
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                        ATS Resume Benchmark Score
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-extrabold">
                        {activeResume.structuredData?.candidateName || 'Candidate Resume'}
                      </h2>
                      <p className="text-xs text-slate-400 max-w-md">
                        Evaluated for <span className="text-white font-semibold">{activeResume.targetRole}</span> at <span className="text-white font-semibold">{activeResume.targetCompany}</span> level.
                      </p>
                    </div>

                    <div className="flex items-center gap-4 z-10 shrink-0">
                      <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-slate-900 border-4 border-blue-500/30 shadow-inner">
                        <div className="text-center">
                          <span className="text-3xl font-extrabold text-blue-400">
                            {activeResume.scoreBreakdown?.overallScore || 90}
                          </span>
                          <span className="text-xs block text-slate-400 font-semibold">/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Unavailable Fields Alert Box */}
                  {activeResume.structuredData?.unavailableFields && activeResume.structuredData.unavailableFields.length > 0 && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs flex items-start gap-3">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Missing or Unavailable Sections Detected</p>
                        <p className="mt-0.5">
                          The parser could not confidently identify the following sections from your resume document: <span className="font-semibold underline">{activeResume.structuredData.unavailableFields.join(', ')}</span>. Consider adding these sections explicitly.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 9 Category Score Grid */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <BarChart2 className="w-4 h-4 text-blue-500" />
                      <span>Category Breakdown & ATS Criteria</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeResume.scoreBreakdown && Object.entries(activeResume.scoreBreakdown)
                        .filter(([key]) => key !== 'overallScore')
                        .map(([category, details]) => {
                          if (typeof details !== 'object') return null;
                          const score = details.score;
                          const explanation = details.explanation;
                          return (
                            <div key={category} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-slate-900 dark:text-white capitalize">
                                  {category.replace(/([AZ])/g, ' $1')}
                                </span>
                                <span className={`font-extrabold ${score >= 90 ? 'text-emerald-500' : score >= 80 ? 'text-blue-500' : 'text-amber-500'}`}>
                                  {score}/100
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${score >= 90 ? 'bg-emerald-500' : score >= 80 ? 'bg-blue-500' : 'bg-amber-500'}`}
                                  style={{ width: `${score}%` }}
                                />
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                                {explanation}
                              </p>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Extracted Skills Tag Cloud */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <Tag className="w-4 h-4 text-blue-500" />
                        <span>Extracted Technical Skills ({activeResume.structuredData?.skills?.length || 0})</span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeResume.structuredData?.skills?.map((skill, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold"
                        >
                          <span>{skill}</span>
                          <button
                            onClick={() => handleRemoveSkill(skill)}
                            className="hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={newSkillInput}
                        onChange={(e) => setNewSkillInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                        placeholder="Add missing technical skill..."
                        className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                      />
                      <button
                        onClick={handleAddSkill}
                        className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 cursor-pointer"
                      >
                        Add Skill
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: DETAILED AI AUDIT & FEEDBACK */}
              {activeTab === 'feedback' && (
                <div className="space-y-6">
                  {/* Strengths & Weaknesses */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Strengths */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                      <h3 className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Core Resume Strengths</span>
                      </h3>
                      <ul className="space-y-2.5">
                        {activeResume.feedback?.strengths?.map((item, i) => (
                          <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                      <h3 className="font-bold text-sm text-rose-600 dark:text-rose-400 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Critical Weaknesses & ATS Risks</span>
                      </h3>
                      <ul className="space-y-2.5">
                        {activeResume.feedback?.weaknesses?.map((item, i) => (
                          <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Specific Recommendations */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      <span>Executive Action Plan & Recommendations</span>
                    </h3>

                    <div className="space-y-3">
                      {activeResume.feedback?.specificRecommendations?.map((rec, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-3">
                          <span className="w-6 h-6 rounded-xl bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium pt-0.5">
                            {rec}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Flags Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Vague or Generic Statements</span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                        {activeResume.feedback?.vagueStatements?.map((v, idx) => (
                          <li key={idx}>{v}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Missing Measurable Metrics</span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                        {activeResume.feedback?.missingMeasurableAchievements?.map((v, idx) => (
                          <li key={idx}>{v}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: BULLET POINT FIXER & OPTIMIZER */}
              {activeTab === 'bullet_editor' && (
                <div className="space-y-6">
                  {/* Interactive Fixer Header */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <Edit3 className="w-4 h-4 text-blue-500" />
                          <span>AI Bullet Point Optimizer</span>
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Click any parsed bullet from your resume or paste a custom bullet below to analyze active verbs and add metric placeholders.
                        </p>
                      </div>
                    </div>

                    {/* Input Box */}
                    <div className="space-y-3">
                      <textarea
                        rows={3}
                        value={customBullet}
                        onChange={(e) => setCustomBullet(e.target.value)}
                        placeholder="Paste or select a bullet point to polish (e.g., Worked on React dashboard for users)..."
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 resize-none font-medium"
                      />
                      <button
                        onClick={() => handleImproveBullet()}
                        disabled={improvingBullet || !customBullet.trim()}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{improvingBullet ? 'Polishing Bullet...' : 'Improve Bullet with AI'}</span>
                      </button>
                    </div>

                    {/* Improvement Result */}
                    {currentBulletFix && (
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 space-y-4 animate-fade-in">
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Original Bullet</span>
                          <p className="text-xs text-slate-700 dark:text-slate-300 line-through opacity-75">{currentBulletFix.original}</p>
                        </div>

                        <div>
                          <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-1">Improved High-Impact Version</span>
                          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-blue-500/30 flex items-start justify-between gap-3">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">
                              {currentBulletFix.improvedVersion}
                            </p>
                            <button
                              onClick={() => copyToClipboard(currentBulletFix.improvedVersion)}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-blue-500 transition-colors shrink-0 cursor-pointer"
                              title="Copy improved bullet"
                            >
                              {copiedText === currentBulletFix.improvedVersion ? (
                                <Check className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-600 dark:text-slate-400">
                          <span className="font-bold text-slate-900 dark:text-white">Why this change? </span>
                          {currentBulletFix.reasonForImprovement}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Parsed Work Experience Bullets Selection */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      Select Bullet Point from Parsed Experience:
                    </h4>

                    <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                      {activeResume.structuredData?.workExperience?.map((work, wIdx) => (
                        <div key={wIdx} className="space-y-2">
                          <div className="text-xs font-bold text-blue-600 dark:text-blue-400">
                            {work.role} at {work.company}
                          </div>
                          <div className="space-y-2">
                            {work.bulletPoints?.map((bullet, bIdx) => (
                              <div
                                key={bIdx}
                                onClick={() => {
                                  setCustomBullet(bullet);
                                  handleImproveBullet(bullet);
                                }}
                                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-950/50 text-xs text-slate-700 dark:text-slate-300 cursor-pointer transition-colors flex items-center justify-between gap-3"
                              >
                                <span>{bullet}</span>
                                <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: JOB DESCRIPTION MATCHER */}
              {activeTab === 'job_match' && (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-500" />
                      <span>Job Description Matcher & Keyword Gap Analysis</span>
                    </h3>

                    <div className="space-y-3">
                      <textarea
                        rows={5}
                        value={customJobDesc}
                        onChange={(e) => setCustomJobDesc(e.target.value)}
                        placeholder="Paste target Job Posting description here..."
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono"
                      />
                      <button
                        onClick={handleMatchJobDescription}
                        disabled={matchingJob || !customJobDesc.trim()}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>{matchingJob ? 'Matching Job Posting...' : 'Calculate Job Match & Gaps'}</span>
                      </button>
                    </div>

                    {jobMatchResult && (
                      <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                        {/* Match Score */}
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                          <div>
                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Job Match Score</span>
                            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{jobMatchResult.overallMatchScore}% Match</p>
                          </div>
                          <div className="w-16 h-16 rounded-full bg-blue-600 text-white font-extrabold text-lg flex items-center justify-center">
                            {jobMatchResult.overallMatchScore}%
                          </div>
                        </div>

                        {/* Matching Skills vs Missing Skills */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Matching Skills</span>
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {jobMatchResult.matchingSkills?.map((s, idx) => (
                                <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
                            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>Missing Skills & Keywords</span>
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {jobMatchResult.missingSkills?.map((s, idx) => (
                                <span key={idx} className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-700 dark:text-rose-300 text-[11px] font-semibold">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: PERSONALIZED INTERVIEW QUESTIONS */}
              {activeTab === 'questions' && (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-blue-500" />
                          <span>Personalized AI Questions from Resume</span>
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Questions generated specifically to probe candidate claims, project architecture, and performance metrics from your resume.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {activeResume.personalizedQuestions?.map((q, idx) => (
                        <div key={q.id || idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-extrabold uppercase">
                              {q.category}
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium truncate max-w-xs">
                              {q.resumeReference}
                            </span>
                          </div>

                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            "{q.question}"
                          </p>

                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                            <span className="font-bold text-slate-900 dark:text-white">Suggested Strategy: </span>
                            {q.sampleAnswerAngle}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: EXTRACTED STRUCTURED DATA */}
              {activeTab === 'extracted_data' && (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-blue-500" />
                      <span>Extracted Candidate Fields</span>
                    </h3>

                    {/* Candidate Summary Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <span className="text-xs text-slate-500 font-semibold">Candidate Name</span>
                        <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                          {activeResume.structuredData?.candidateName || 'Not extracted'}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <span className="text-xs text-slate-500 font-semibold">Contact Details</span>
                        <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                          {activeResume.structuredData?.contactInformation || 'Not extracted'}
                        </p>
                      </div>
                    </div>

                    {/* Work Experience list */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">Work Experience</h4>
                      {activeResume.structuredData?.workExperience?.map((exp, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-blue-600 dark:text-blue-400">{exp.role}</span>
                            <span className="text-slate-500">{exp.company} ({exp.duration})</span>
                          </div>
                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                            {exp.bulletPoints?.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Education */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">Education</h4>
                      {activeResume.structuredData?.education?.map((edu, i) => (
                        <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-300">
                          {edu.degree} — {edu.institution} ({edu.year})
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <FileText className="w-12 h-12 text-slate-400 mx-auto" />
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">No Active Resume Selected</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Upload a PDF or DOCX resume on the left sidebar to generate instant ATS score benchmarks and personalized AI questions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
