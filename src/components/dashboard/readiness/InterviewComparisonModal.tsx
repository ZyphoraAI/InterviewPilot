import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  BarChart2,
  Calendar
} from 'lucide-react';
import { InterviewSession } from '../../../types';
import { Modal } from '../../common/Modal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  sessions: InterviewSession[];
  onOpenSessionReport?: (session: InterviewSession) => void;
}

export const InterviewComparisonModal: React.FC<Props> = ({
  isOpen,
  onClose,
  sessions,
  onOpenSessionReport
}) => {
  // If at least 2 sessions exist, default compare the 2 most recent
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (sortedSessions.length >= 2) {
      return [sortedSessions[1].id, sortedSessions[0].id];
    }
    return sortedSessions.slice(0, 2).map((s) => s.id);
  });

  if (!isOpen) return null;

  const comparedSessions = selectedIds
    .map((id) => sortedSessions.find((s) => s.id === id))
    .filter(Boolean) as InterviewSession[];

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 2) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      } else {
        // Replace oldest selection
        setSelectedIds([selectedIds[1], selectedIds[2], id]);
      }
    }
  };

  // Score progression
  const firstScore = comparedSessions.length > 0 ? comparedSessions[0].overallScore : 0;
  const lastScore = comparedSessions.length > 1 ? comparedSessions[comparedSessions.length - 1].overallScore : firstScore;
  const scoreDelta = lastScore - firstScore;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" title="Interview Progression Comparison">
      <div className="space-y-6">
        {/* Header Description & Selector */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Compare up to 3 completed mock rounds side-by-side to evaluate how your communication, technical depth, and STAR structure have evolved.
          </p>

          {/* Session Picker Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">Select Rounds:</span>
            {sortedSessions.map((s) => {
              const isSelected = selectedIds.includes(s.id);
              const dateStr = new Date(s.completedAt).toLocaleDateString();
              return (
                <button
                  key={s.id}
                  onClick={() => handleToggleSelect(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{s.title} ({dateStr})</span>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Delta Banner if 2+ sessions */}
        {comparedSessions.length >= 2 && (
          <div className="p-4 rounded-xl bg-blue-500/5 dark:bg-blue-950/30 border border-blue-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Trajectory Progression:
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                From {comparedSessions[0].overallScore} to {comparedSessions[comparedSessions.length - 1].overallScore} pts
              </span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${scoreDelta >= 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600'}`}>
              {scoreDelta >= 0 ? `+${scoreDelta} pts improvement` : `${scoreDelta} pts`}
            </span>
          </div>
        )}

        {/* Side-by-Side Cards Grid */}
        <div className={`grid grid-cols-1 ${comparedSessions.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4`}>
          {comparedSessions.map((sess, idx) => {
            const dateStr = new Date(sess.completedAt).toLocaleDateString();
            return (
              <div
                key={sess.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                      Round #{idx + 1}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {dateStr}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                      {sess.title}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {sess.type} • {sess.company || 'General Tech'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Overall Score</span>
                    <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {sess.overallScore} / 100
                    </span>
                  </div>

                  {/* Category Breakdown */}
                  {sess.categoryScores && sess.categoryScores.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Category Rubric
                      </span>
                      {sess.categoryScores.slice(0, 4).map((cat) => (
                        <div key={cat.category} className="flex justify-between text-xs">
                          <span className="text-slate-600 dark:text-slate-400 truncate max-w-[130px]">
                            {cat.category}
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {cat.score}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Key Strengths & Weaknesses */}
                  {sess.keyStrengths && sess.keyStrengths.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                        Demonstrated Strength
                      </span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                        {sess.keyStrengths[0]}
                      </p>
                    </div>
                  )}
                </div>

                {onOpenSessionReport && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenSessionReport(sess);
                    }}
                    className="w-full py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Open Full Scorecard
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
