import React, { useState } from 'react';
import {
  History,
  Search,
  Filter,
  BarChart2,
  Calendar,
  Clock,
  Award,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Mic,
  Volume2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { InterviewSession } from '../../types';
import { Modal } from '../common/Modal';

interface HistoryModuleProps {
  onStartPractice?: () => void;
}

export const HistoryModule: React.FC<HistoryModuleProps> = ({ onStartPractice }) => {
  const { sessions } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedSession, setSelectedSession] = useState<InterviewSession | null>(null);

  const filteredSessions = sessions.filter((sess) => {
    const matchesSearch =
      sess.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sess.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sess.company?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || sess.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <History className="w-3.5 h-3.5" />
            <span>Practice History & Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Interview History & Feedback
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Review detailed AI scorecards, category breakdowns, and key improvement areas for all your completed sessions.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] p-4 rounded-xl shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#596374] dark:text-[#8b949e] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sessions..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] text-[#191c1d] dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-[#3525cd]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['All', 'System Design', 'Behavioral', 'Technical', 'HR & Cultural'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedType === type
                  ? 'bg-[#3525cd] text-white shadow-2xs'
                  : 'bg-[#f3f4f5] dark:bg-[#21262d] text-[#464555] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions List / Empty State */}
      {filteredSessions.length === 0 ? (
        <div className="bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-2xl p-12 text-center space-y-4 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-[#3525cd]/10 text-[#3525cd] dark:text-[#c3c0ff] flex items-center justify-center mx-auto">
            <History className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-base text-[#191c1d] dark:text-white">
              No Practice Sessions Yet
            </h3>
            <p className="text-xs text-[#596374] dark:text-[#8b949e] max-w-sm mx-auto">
              Your interview history and granular AI scorecards will appear here after your first completed mock session.
            </p>
          </div>
          {onStartPractice && (
            <div className="pt-2">
              <button
                onClick={onStartPractice}
                className="btn-stitch-primary px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start Your First Interview</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredSessions.map((sess) => (
            <div
              key={sess.id}
              onClick={() => setSelectedSession(sess)}
              className="bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-xl p-5 hover:border-[#3525cd] transition-all cursor-pointer shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#3525cd] dark:text-[#c3c0ff] bg-[#e2dfff] dark:bg-[#3525cd]/25 px-2.5 py-0.5 rounded-md border border-[#c7c4d8] dark:border-[#3525cd]/30">
                    {sess.type}
                  </span>
                  {sess.mode === 'voice' && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 flex items-center gap-1">
                      <Mic className="w-3 h-3" /> Voice
                    </span>
                  )}
                  <span className="text-xs text-[#596374] dark:text-[#8b949e]">• {sess.company}</span>
                  <span className="text-xs text-[#596374] dark:text-[#8b949e]">• {sess.difficulty}</span>
                </div>
                <h3 className="font-bold text-base text-[#191c1d] dark:text-white">
                  {sess.title}
                </h3>
                <p className="text-xs text-[#596374] dark:text-[#8b949e] flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(sess.completedAt).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {sess.durationMinutes} mins
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-[#e5e7eb] dark:border-[#30363d]">
                <div className="text-right">
                  <span className="text-[10px] font-bold text-[#596374] dark:text-[#8b949e] uppercase tracking-wider block">Overall Score</span>
                  <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {sess.overallScore}/100
                  </span>
                </div>
                <button className="px-3.5 py-2 rounded-lg bg-[#f3f4f5] dark:bg-[#21262d] hover:bg-[#3525cd] hover:text-white text-xs font-semibold text-[#191c1d] dark:text-[#f0f6fc] transition-all flex items-center gap-1">
                  <span>View Breakdown</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detailed Scorecard Modal */}
      {selectedSession && (
        <Modal
          isOpen={Boolean(selectedSession)}
          onClose={() => setSelectedSession(null)}
          title={`Scorecard: ${selectedSession.title}`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            {/* Header Score Banner */}
            <div className="p-6 rounded-2xl bg-slate-950 text-white border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">Overall AI Performance</span>
                <h4 className="text-2xl font-bold text-white mt-1">{selectedSession.role}</h4>
                <p className="text-xs text-slate-400">{selectedSession.company} • {selectedSession.difficulty} {selectedSession.mode ? `• ${selectedSession.mode.toUpperCase()} MODE` : ''}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold text-emerald-400">{selectedSession.overallScore}</span>
                <span className="text-xs text-slate-400 block">/ 100 Pass Bar</span>
              </div>
            </div>

            {/* Voice Metrics Summary if present */}
            {selectedSession.voiceMetrics && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  <Mic className="w-4 h-4" />
                  <span>Voice & Speech Delivery Summary</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Pace</span>
                    <strong className="text-white font-bold">{selectedSession.voiceMetrics.wordsPerMinute} WPM</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Fillers</span>
                    <strong className="text-amber-400 font-bold">{selectedSession.voiceMetrics.totalFillerWords} words</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Clarity</span>
                    <strong className="text-emerald-400 font-bold">{selectedSession.voiceMetrics.clarityScore}%</strong>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Confidence</span>
                    <strong className="text-blue-400 font-bold">{selectedSession.voiceMetrics.confidenceScore}%</strong>
                  </div>
                </div>
              </div>
            )}

            {/* Category Breakdown */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category Scorecard</h5>
              <div className="space-y-2.5">
                {selectedSession.categoryScores.map((cat, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-900 dark:text-white">{cat.category}</span>
                      <span className="text-blue-500">{cat.score} / 100</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{cat.feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <h5 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  Key Strengths
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {selectedSession.keyStrengths.map((str, idx) => (
                    <li key={idx}>• {str}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <h5 className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 uppercase">
                  <AlertCircle className="w-4 h-4" />
                  Areas to Polish
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {selectedSession.areasForImprovement.map((imp, idx) => (
                    <li key={idx}>• {imp}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Q&A Transcript if available */}
            {selectedSession.transcript && selectedSession.transcript.length > 0 && (
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Session Transcript Log</h5>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {selectedSession.transcript.map((msg, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-blue-600 dark:text-blue-400">Q{idx + 1}: "{msg.question}"</p>
                        {msg.wordsPerMinute && (
                          <span className="text-[10px] text-slate-400 font-mono">{msg.wordsPerMinute} WPM</span>
                        )}
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 italic">A: "{msg.userAnswer}"</p>
                      {msg.audioUrl && (
                        <div className="pt-1 flex items-center gap-2">
                          <span className="text-[10px] text-slate-400">Audio:</span>
                          <audio src={msg.audioUrl} controls className="h-5 w-36" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

