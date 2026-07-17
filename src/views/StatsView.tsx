/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Sigma,
  TrendingDown,
  TrendingUp,
  HelpCircle,
  FileText,
  Percent,
} from 'lucide-react';
import { FeatureImportanceItem } from '../types';

export function StatsView() {
  const summaryStats = [
    {
      metric: 'Semester GPA',
      mean: '3.12',
      median: '3.18',
      mode: '3.40',
      variance: '0.18',
      sd: '0.42',
      q1: '2.85',
      q3: '3.48',
    },
    {
      metric: 'Study Hours/wk',
      mean: '18.4 hrs',
      median: '18.0 hrs',
      mode: '15.0 hrs',
      variance: '28.5',
      sd: '5.34 hrs',
      q1: '14.0 hrs',
      q3: '22.0 hrs',
    },
    {
      metric: 'Weekly AI Hours',
      mean: '11.2 hrs',
      median: '10.5 hrs',
      mode: '8.0 hrs',
      variance: '21.4',
      sd: '4.62 hrs',
      q1: '7.5 hrs',
      q3: '14.5 hrs',
    },
  ];

  const featureImportance: FeatureImportanceItem[] = [
    {
      feature: 'Weekly Study Hours',
      importance: 0.38,
      direction: 'positive',
      impactExplanation: 'Strongest driver of high baseline academic grades; represents active cognitive consolidation.',
    },
    {
      feature: 'High AI Dependency',
      importance: -0.32,
      direction: 'negative',
      impactExplanation: 'Heavily suppresses GPA; represents passivity, copying solutions, and low retention.',
    },
    {
      feature: 'High Prompt Engineering Skill',
      importance: 0.25,
      direction: 'positive',
      impactExplanation: 'Improves GPA; represents active learning and structured query iterations.',
    },
    {
      feature: 'AI Tool Diversity',
      importance: 0.18,
      direction: 'positive',
      impactExplanation: 'Boosts GPA slightly; represents multi-model workflow breadth and specialized aids.',
    },
    {
      feature: 'Weekly AI Hours',
      importance: -0.08,
      direction: 'negative',
      impactExplanation: 'Marginal average negative impact; excessive screen time and rapid text builders trigger strain.',
    },
    {
      feature: 'Paid Subscription',
      importance: 0.04,
      direction: 'neutral',
      impactExplanation: 'Negligible statistical correlation, but correlates with higher tool access levels.',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Cohort Parameters</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Statistical Analysis</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Examine central tendency parameters, variance indicators, and feature strength ranks of the cohort.</p>
      </div>

      {/* Numerical Stats Table */}
      <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Sigma className="w-4 h-4 text-indigo-500" /> Univariate Summary Metrics
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-500 font-mono text-[9px] uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-2.5 px-4 font-bold">Metric Variable</th>
                <th className="py-2.5 px-4">Mean (μ)</th>
                <th className="py-2.5 px-4">Median</th>
                <th className="py-2.5 px-4">Mode</th>
                <th className="py-2.5 px-4">Variance (σ²)</th>
                <th className="py-2.5 px-4">Std Deviation (σ)</th>
                <th className="py-2.5 px-4">Q1 (25%)</th>
                <th className="py-2.5 px-4">Q3 (75%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800 text-gray-700 dark:text-gray-300">
              {summaryStats.map((st, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/10 font-medium">
                  <td className="py-3.5 px-4 font-semibold text-gray-900 dark:text-white">{st.metric}</td>
                  <td className="py-3.5 px-4 font-mono">{st.mean}</td>
                  <td className="py-3.5 px-4 font-mono">{st.median}</td>
                  <td className="py-3.5 px-4 font-mono">{st.mode}</td>
                  <td className="py-3.5 px-4 font-mono">{st.variance}</td>
                  <td className="py-3.5 px-4 font-mono">{st.sd}</td>
                  <td className="py-3.5 px-4 font-mono">{st.q1}</td>
                  <td className="py-3.5 px-4 font-mono">{st.q3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Importance Panel */}
      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Relative Rank Graph (3/5) */}
        <div className="lg:col-span-3 p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Percent className="w-4 h-4 text-indigo-500" /> Relative Feature Importance (GPA Impact)
          </h3>

          <div className="space-y-4">
            {featureImportance.map((item, idx) => {
              const valPercent = Math.round(Math.abs(item.importance) * 100);
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{item.feature}</span>
                    <span className={`font-mono font-bold ${
                      item.direction === 'positive'
                        ? 'text-emerald-500'
                        : item.direction === 'negative'
                          ? 'text-rose-500'
                          : 'text-gray-400'
                    }`}>
                      {item.importance > 0 ? `+${item.importance.toFixed(2)}` : item.importance.toFixed(2)}
                    </span>
                  </div>
                  {/* Visual Bar */}
                  <div className="h-2 w-full bg-gray-50 dark:bg-zinc-900 rounded-full overflow-hidden relative border border-gray-100 dark:border-gray-800/60">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${valPercent}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        item.direction === 'positive'
                          ? 'bg-emerald-500'
                          : item.direction === 'negative'
                            ? 'bg-rose-500'
                            : 'bg-gray-400'
                      }`}
                    ></motion.div>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed font-medium">{item.impactExplanation}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Definition Card (2/5) */}
        <div className="lg:col-span-2 p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-indigo-500" /> Statistical Glossary
          </h3>

          <div className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200 font-mono">Mean (μ) & Median</span>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                The average GPA is 3.12, but the median is slightly higher at 3.18. This negative skewness shows a cluster of high-performing students, with a smaller tail of heavily underperforming individuals.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200 font-mono">Variance & Std Dev (σ)</span>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                Standard deviation of GPA (0.42) shows average dispersion around the mean. Standard deviation of study hours (5.34 hrs) indicates a wide dispersion in self-directed work ethic within the cohort.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200 font-mono">Univariate vs Multivariate</span>
              <p className="text-gray-400 leading-relaxed text-[11px]">
                While univariate metrics explain isolated distributions, they miss interaction effects. Multiple regression is required to understand how prompt skills act as a positive buffer against high AI usage hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
