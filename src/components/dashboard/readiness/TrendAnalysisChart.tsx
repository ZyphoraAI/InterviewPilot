import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Calendar, BarChart3, Clock, Sparkles } from 'lucide-react';
import { PerformanceTrendPoint } from '../../../types';

interface Props {
  trendData: PerformanceTrendPoint[];
  onStartFirstSession?: () => void;
}

type TimeRange = '7d' | '30d' | '90d' | 'all';
type MetricView = 'overall' | 'technical' | 'communication' | 'behavioral' | 'coding';

export const TrendAnalysisChart: React.FC<Props> = ({ trendData, onStartFirstSession }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>('all');
  const [activeMetric, setActiveMetric] = useState<MetricView>('overall');

  // Filter trendData based on selected range
  const filteredData = useMemo(() => {
    if (!trendData || trendData.length === 0) return [];
    if (timeRange === 'all') return trendData;

    const now = Date.now();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const cutoff = now - days * 24 * 60 * 60 * 1000;

    const matched = trendData.filter((d) => d.timestamp >= cutoff);
    return matched.length > 0 ? matched : trendData;
  }, [trendData, timeRange]);

  const hasEnoughData = filteredData.length >= 2;

  // Metric configuration
  const metricConfig = {
    overall: { label: 'Overall Score', color: '#3b82f6', stroke: '#2563eb' },
    technical: { label: 'Technical Depth', color: '#10b981', stroke: '#059669' },
    communication: { label: 'Communication', color: '#8b5cf6', stroke: '#7c3aed' },
    behavioral: { label: 'Behavioral STAR', color: '#f59e0b', stroke: '#d97706' },
    coding: { label: 'Coding Accuracy', color: '#06b6d4', stroke: '#0891b2' }
  };

  const currentConfig = metricConfig[activeMetric];

  // Calculate score delta over shown range
  const startScore = filteredData.length > 0 ? filteredData[0][activeMetric] : 0;
  const endScore = filteredData.length > 0 ? filteredData[filteredData.length - 1][activeMetric] : 0;
  const delta = endScore - startScore;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
      {/* Header with Title and Range Selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Performance Trajectory Over Time
            </h3>
            {hasEnoughData && delta !== 0 && (
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${delta > 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                {delta > 0 ? `+${delta} pts` : `${delta} pts`}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Historical rubric trajectory across mock rounds and code challenges.
          </p>
        </div>

        {/* Time Range Filter Buttons */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
          {(['7d', '30d', '90d', 'all'] as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase transition-colors cursor-pointer ${
                timeRange === r
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {r === 'all' ? 'All Time' : r}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Selector Chips */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        {(Object.keys(metricConfig) as MetricView[]).map((m) => {
          const isActive = activeMetric === m;
          return (
            <button
              key={m}
              onClick={() => setActiveMetric(m)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{metricConfig[m].label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      {/* Chart Canvas or Empty State */}
      {!hasEnoughData ? (
        <div className="py-12 px-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-3">
          <div className="w-10 h-10 mx-auto rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {filteredData.length === 1 ? 'Complete 1 More Interview' : 'Complete 2 More Interviews'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              We need at least 2 completed sessions to plot your performance trajectory and identify progression curves.
            </p>
          </div>
          {onStartFirstSession && (
            <button
              onClick={onStartFirstSession}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Start Next Session
            </button>
          )}
        </div>
      ) : (
        <div className="w-full h-64 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${activeMetric}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={currentConfig.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={currentConfig.color} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[50, 100]}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as PerformanceTrendPoint;
                    return (
                      <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl shadow-xl text-xs space-y-1 min-w-44">
                        <div className="font-bold text-blue-400 truncate">{data.sessionTitle}</div>
                        <div className="text-slate-400 text-[10px]">{data.sessionType} • {data.label}</div>
                        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                          <span className="text-slate-300">{currentConfig.label}:</span>
                          <span className="font-extrabold text-white text-sm">
                            {data[activeMetric]} / 100
                          </span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey={activeMetric}
                stroke={currentConfig.stroke}
                strokeWidth={3}
                fillOpacity={1}
                fill={`url(#grad-${activeMetric})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
