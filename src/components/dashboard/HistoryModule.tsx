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

export const HistoryModule: React.FC = () => {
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
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sessions..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['All', 'System Design', 'Behavioral', 'Technical', 'HR & Cultural'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedType === type
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions List */}
      {filteredSessions.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">No practice sessions found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSessions.map((sess) => (
            <div
              key={sess.id}
              onClick={() => setSelectedSession(sess)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all cursor-pointer shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                    {sess.type}
                  </span>
                  {sess.mode === 'voice' && (
                    <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 flex items-center gap-1">
                      <Mic className="w-3 h-3" /> Voice
                    </span>
                  )}
                  <span className="text-xs text-slate-400">• {sess.company}</span>
                  <span className="text-xs text-slate-400">• {sess.difficulty}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {sess.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-4">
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

              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-400 uppercase block">Overall Score</span>
                  <span className="text-2xl font-extrabold text-emerald-500">
                    {sess.overallScore}/100
                  </span>
                </div>
                <button className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1">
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

