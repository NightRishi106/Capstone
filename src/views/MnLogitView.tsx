/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { mnLogitCoefficients, mnLogitMetrics } from '../models/regressionModel';
import {
  Binary,
  GraduationCap,
  Sparkles,
  Award,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

export function MnLogitView() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Statistical Modeling</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Multinomial Logistic Regression</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Explore Odds Ratios (OR) from a multinomial logistic model predicting categorical student GPA tiers.</p>
      </div>

      {/* Model fit block */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Pseudo R² (McFadden)</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white mt-1 block">0.412</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Excellent MNLogit fit</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Log Likelihood</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white mt-1 block">-112.45</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Convergence achieved</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">LR Chi-Square (10)</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white mt-1 block">78.34</span>
          <span className="text-[9px] text-emerald-500 block leading-tight mt-1">✔ Prob &lt; 1.4e-8</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">AIC Score</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white mt-1 block">264.9</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Information Criterion</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono text-gray-400 block">BIC Score</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white mt-1 block">310.2</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Information Criterion</span>
        </div>
      </div>

      {/* Model Specifications */}
      <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-50 dark:border-gray-800/80 pb-2.5">
          <Binary className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
            MNLogit Matrix (Reference Category: Underperforming - GPA &lt; 2.5)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-zinc-900 text-[9px] font-mono text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
                <th className="py-3 px-4" rowSpan={2}>Covariate (Regressor)</th>
                <th className="py-1.5 px-4 text-center border-r border-gray-100 dark:border-gray-800/80" colSpan={4}>High Performance (GPA &gt;= 3.5)</th>
                <th className="py-1.5 px-4 text-center" colSpan={4}>Average Performance (GPA 2.5 - 3.49)</th>
              </tr>
              <tr className="bg-gray-50 dark:bg-zinc-900 text-[8px] font-mono text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
                <th className="py-2 px-2 text-right">Coef (β)</th>
                <th className="py-2 px-2 text-right">p-val</th>
                <th className="py-2 px-2 text-right font-bold text-indigo-500 bg-indigo-500/5">Odds Ratio (OR)</th>
                <th className="py-2 px-2 text-center border-r border-gray-100 dark:border-gray-800/80">[95% CI]</th>
                <th className="py-2 px-2 text-right">Coef (β)</th>
                <th className="py-2 px-2 text-right">p-val</th>
                <th className="py-2 px-2 text-right font-bold text-indigo-500 bg-indigo-500/5">Odds Ratio (OR)</th>
                <th className="py-2 px-2 text-center">[95% CI]</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800 text-gray-700 dark:text-gray-300 font-medium">
              {mnLogitCoefficients.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/10">
                  <td className="py-3 px-4 text-gray-900 dark:text-white font-bold">{row.variable}</td>
                  {/* High GPA column cells */}
                  <td className="py-3 px-2 text-right font-mono">{row.highGpa.coef > 0 ? `+${row.highGpa.coef.toFixed(2)}` : row.highGpa.coef.toFixed(2)}</td>
                  <td className="py-3 px-2 text-right font-mono">{row.highGpa.pValue < 0.001 ? '<0.001' : row.highGpa.pValue.toFixed(3)}</td>
                  <td className="py-3 px-2 text-right font-mono font-bold text-emerald-500 bg-emerald-500/5">{row.highGpa.oddsRatio.toFixed(2)}x</td>
                  <td className="py-3 px-2 text-center font-mono text-[10px] text-gray-400 border-r border-gray-100 dark:border-gray-800/80">[{row.highGpa.confInterval.join(', ')}]</td>
                  {/* Average GPA column cells */}
                  <td className="py-3 px-2 text-right font-mono">{row.averageGpa.coef > 0 ? `+${row.averageGpa.coef.toFixed(2)}` : row.averageGpa.coef.toFixed(2)}</td>
                  <td className="py-3 px-2 text-right font-mono">{row.averageGpa.pValue < 0.001 ? '<0.001' : row.averageGpa.pValue.toFixed(3)}</td>
                  <td className="py-3 px-2 text-right font-mono font-bold text-indigo-500 bg-indigo-500/5">{row.averageGpa.oddsRatio.toFixed(2)}x</td>
                  <td className="py-3 px-2 text-center font-mono text-[10px] text-gray-400">[{row.averageGpa.confInterval.join(', ')}]</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analytical Interpretations of Odds Ratios */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Student panel */}
        <div className="p-5 border border-emerald-500/10 bg-emerald-500/5 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-emerald-500/10 pb-2.5">
            <BookOpen className="w-4 h-4" /> Student Takeaways: Odds Ratio (OR) Mechanics
          </h3>
          <ul className="space-y-3.5 text-xs">
            <li className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Study Hours Odds Ratio (1.20x)</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                Each additional weekly study hour increases your probability of reaching the "High Academic GPA Bracket" vs the Underperforming category by <span className="font-bold text-emerald-600 dark:text-emerald-400">1.20x</span> (a direct +20% probability boost).
              </p>
            </li>
            <li className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Prompt Skill Odds Ratio (4.26x)</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                High Prompt Engineering skills boost the odds of achieving High Performance by an extraordinary <span className="font-bold text-emerald-600 dark:text-emerald-400">4.26x</span>. Highly skilled AI prompts are the strongest positive skill booster in our catalog.
              </p>
            </li>
            <li className="space-y-1 text-rose-600 dark:text-rose-400">
              <span className="font-bold">AI Dependency Odds Ratio (0.12x)</span>
              <p className="text-gray-500 leading-relaxed text-[11px] font-sans">
                Being highly dependent on AI reduces your probability of achieving the "High GPA Class" to a mere <span className="font-bold text-rose-500">0.12x</span> of the baseline. AI dependency acts as a strong cognitive drain, dragging down academic retention.
              </p>
            </li>
          </ul>
        </div>

        {/* University Policy Panel */}
        <div className="p-5 border border-indigo-500/10 bg-indigo-500/5 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-indigo-500/10 pb-2.5">
            <GraduationCap className="w-4 h-4" /> University Takeaways: Policy Guidance
          </h3>
          <ul className="space-y-3.5 text-xs">
            <li className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Mitigate Cognitive Passivity</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                Because high dependency decreases high GPA probability by nearly 88% (OR: 0.12), educational institutions must build clear student honor codes. We recommend transitioning courses toward oral examinations and in-class problem solving.
              </p>
            </li>
            <li className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Fund Prompt Literacy Programs</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                Since prompt engineering skills provide a 4.26x odds multiplier to reach the top GPA bracket, universities should establish prompt-engineering workshops across all humanities and STEM disciplines.
              </p>
            </li>
            <li className="space-y-1">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Promote Tool Diversity</span>
              <p className="text-gray-500 leading-relaxed text-[11px]">
                A higher tool diversity exhibits an OR of 1.68x for High GPA, proving that students are more successful when combining multiple specialized AI resources rather than relying on a single generic text generator.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
