import React, { useState } from 'react';
import { Check, Minus, Sparkles, HelpCircle } from 'lucide-react';
import { DETAILED_FEATURE_COMPARISON, DetailedFeatureComparisonRow } from '../../data/subscriptionPlans';

export const FeatureComparisonTable: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(DETAILED_FEATURE_COMPARISON.map((r) => r.category)))];

  const filteredRows = activeCategory === 'All'
    ? DETAILED_FEATURE_COMPARISON
    : DETAILED_FEATURE_COMPARISON.filter((r) => r.category === activeCategory);

  const renderValue = (val: string | boolean, isProColumn = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <Check className="w-4 h-4" />
        </span>
      ) : (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
          <Minus className="w-3.5 h-3.5" />
        </span>
      );
    }
    return (
      <span className={`text-xs font-semibold ${isProColumn ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-700 dark:text-slate-300'}`}>
        {val}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Desktop & Tablet Table */}
      <div className="hidden sm:block overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
              <th className="py-4 px-6 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider w-2/5">
                Features & Capabilities
              </th>
              <th className="py-4 px-4 text-xs font-bold text-slate-700 dark:text-slate-300 text-center w-1/5">
                Free Starter
              </th>
              <th className="py-4 px-4 text-xs font-bold text-blue-600 dark:text-blue-400 text-center bg-blue-500/5 dark:bg-blue-500/10 w-1/5">
                <div className="flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Pro Pilot</span>
                </div>
              </th>
              <th className="py-4 px-4 text-xs font-bold text-slate-700 dark:text-slate-300 text-center w-1/5">
                Enterprise
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredRows.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-3.5 px-6">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-slate-900 dark:text-slate-100">
                      {row.name}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {row.category}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-center">
                  {renderValue(row.free)}
                </td>
                <td className="py-3.5 px-4 text-center bg-blue-500/5 dark:bg-blue-500/10">
                  {renderValue(row.pro, true)}
                </td>
                <td className="py-3.5 px-4 text-center">
                  {renderValue(row.enterprise)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (320px - 640px) */}
      <div className="sm:hidden space-y-3">
        {filteredRows.map((row, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {row.category}
              </p>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                {row.name}
              </h4>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-1">
                <span className="text-[10px] font-medium text-slate-500">Free</span>
                {renderValue(row.free)}
              </div>
              <div className="p-2 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex flex-col items-center justify-center gap-1">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">Pro</span>
                {renderValue(row.pro, true)}
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-1">
                <span className="text-[10px] font-medium text-slate-500">Team</span>
                {renderValue(row.enterprise)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
