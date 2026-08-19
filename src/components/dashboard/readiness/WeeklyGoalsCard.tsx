import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Target,
  Sparkles,
  X
} from 'lucide-react';
import { WeeklyGoal } from '../../../types';

interface Props {
  goals: WeeklyGoal[];
  onUpdateGoals: (updated: WeeklyGoal[]) => void;
}

export const WeeklyGoalsCard: React.FC<Props> = ({ goals, onUpdateGoals }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<'interview' | 'behavioral' | 'coding' | 'resume' | 'skill'>('interview');
  const [newGoalTarget, setNewGoalTarget] = useState(1);

  const completedCount = goals.filter((g) => g.completed).length;
  const progressPercent = goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  const handleToggleGoal = (id: string) => {
    const updated = goals.map((g) => {
      if (g.id === id) {
        const nextCompleted = !g.completed;
        return {
          ...g,
          completed: nextCompleted,
          currentCount: nextCompleted ? g.targetCount || 1 : 0
        };
      }
      return g;
    });
    onUpdateGoals(updated);
  };

  const handleDeleteGoal = (id: string) => {
    const updated = goals.filter((g) => g.id !== id);
    onUpdateGoals(updated);
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;

    const newGoal: WeeklyGoal = {
      id: `goal-${Date.now()}`,
      title: newGoalTitle.trim(),
      category: newGoalCategory,
      completed: false,
      currentCount: 0,
      targetCount: newGoalTarget,
      unit: newGoalCategory === 'coding' ? 'problems' : 'sessions'
    };

    onUpdateGoals([...goals, newGoal]);
    setNewGoalTitle('');
    setShowAddForm(false);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Weekly Practice Goals
            </h3>
            <p className="text-[11px] text-slate-500">
              {completedCount} of {goals.length} goals completed ({progressPercent}%)
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          title="Add Custom Goal"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form onSubmit={handleAddGoal} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-blue-500/30 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Create New Weekly Goal
            </span>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="e.g. Practice 2 System Design rounds..."
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <div className="flex items-center justify-between gap-2">
            <select
              value={newGoalCategory}
              onChange={(e) => setNewGoalCategory(e.target.value as any)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              <option value="interview">Mock Interview</option>
              <option value="coding">Coding Round</option>
              <option value="behavioral">STAR Behavioral</option>
              <option value="resume">Resume Polish</option>
              <option value="skill">Skill Deep-Dive</option>
            </select>

            <button
              type="submit"
              disabled={!newGoalTitle.trim()}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-xs cursor-pointer"
            >
              Save Goal
            </button>
          </div>
        </form>
      )}

      {/* Goals List */}
      <div className="space-y-2">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
              goal.completed
                ? 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200/60 dark:border-slate-800/60 opacity-80'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500/30'
            }`}
          >
            <button
              onClick={() => handleToggleGoal(goal.id)}
              className="flex items-center gap-2.5 text-left flex-1 cursor-pointer group"
            >
              {goal.completed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 shrink-0 transition-colors" />
              )}
              <span
                className={`text-xs font-medium ${
                  goal.completed
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {goal.title}
              </span>
            </button>

            <button
              onClick={() => handleDeleteGoal(goal.id)}
              className="p-1 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity cursor-pointer"
              title="Remove Goal"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
