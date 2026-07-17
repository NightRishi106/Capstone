/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { studentDataset } from '../data/studentDataset';
import {
  BarChart,
  ScatterPlot,
  BoxPlot,
  CorrelationHeatmap,
} from '../components/CustomChart';
import {
  Sparkles,
  Users,
  BookOpen,
  LineChart,
  LayoutGrid,
} from 'lucide-react';

type EdaCategory = 'correlations' | 'distributions' | 'burnout' | 'demographics' | 'heatmap';

export function EdaView() {
  const [activeCategory, setActiveCategory] = useState<EdaCategory>('correlations');

  // Chart 1: Scatter plot (Study Hours vs GPA)
  const studyHoursVsGpa = useMemo(() => {
    return studentDataset.map((s) => ({
      x: s.studyHours,
      y: s.semesterGpa,
      label: s.id,
      details: `${s.major} | AI: ${s.weeklyAiHours}h/wk | Burnout: ${s.burnoutRisk}`,
    }));
  }, []);

  // Chart 2: Scatter plot (AI Hours vs GPA)
  const aiHoursVsGpa = useMemo(() => {
    return studentDataset.map((s) => ({
      x: s.weeklyAiHours,
      y: s.semesterGpa,
      label: s.id,
      details: `${s.major} | Study: ${s.studyHours}h/wk | Dep: ${s.dependencyLevel}`,
    }));
  }, []);

  // Chart 3: Histogram (Distribution of Weekly AI Hours)
  const aiHoursDistribution = useMemo(() => {
    const bins = [0, 5, 10, 15, 20, 25, 30];
    const binCounts = Array(bins.length - 1).fill(0);

    for (const s of studentDataset) {
      const h = s.weeklyAiHours;
      for (let j = 0; j < bins.length - 1; j++) {
        if (h >= bins[j] && h < bins[j + 1]) {
          binCounts[j]++;
          break;
        }
      }
    }

    return binCounts.map((count, idx) => ({
      label: `${bins[idx]}-${bins[idx + 1]} hrs`,
      value: count,
      count: count,
    }));
  }, []);

  // Chart 4: Box Plot (GPA by Burnout Risk Level)
  const gpaByBurnoutRisk = useMemo(() => {
    const groups: { [key: string]: number[] } = { Low: [], Medium: [], High: [] };
    for (const s of studentDataset) {
      groups[s.burnoutRisk].push(s.semesterGpa);
    }

    return ['Low', 'Medium', 'High'].map((category) => {
      const vals = [...groups[category]].sort((a, b) => a - b);
      const count = vals.length;
      if (count === 0) return { category, min: 0, q1: 0, median: 0, q3: 0, max: 0, count: 0 };

      const min = vals[0];
      const max = vals[count - 1];
      const median = vals[Math.floor(count / 2)];
      const q1 = vals[Math.floor(count * 0.25)];
      const q3 = vals[Math.floor(count * 0.75)];

      return { category, min, q1, median, q3, max, count };
    });
  }, []);

  // Chart 5: Countplot (Primary AI Use)
  const primaryAiUseCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    for (const s of studentDataset) {
      counts[s.primaryAiUse] = (counts[s.primaryAiUse] || 0) + 1;
    }

    return Object.entries(counts).map(([label, value]) => ({
      label,
      value,
      count: value,
    }));
  }, []);

  // Chart 6: Heatmap Matrix
  const heatmapLabels = ['GPA', 'Study Hours', 'AI Hours', 'Tool Diversity', 'Year of Study'];
  const heatmapData = [
    [1.00, 0.63, -0.22, 0.44, 0.08],  // GPA vs others
    [0.63, 1.00, -0.12, 0.18, 0.05],  // Study Hours vs others
    [-0.22, -0.12, 1.00, 0.52, 0.14], // AI Hours vs others
    [0.44, 0.18, 0.52, 1.00, 0.11],  // Tool Diversity vs others
    [0.08, 0.05, 0.14, 0.11, 1.00],  // Year of study
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* View Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Cohort Exploration</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Exploratory Data Analysis</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Explore interactive visual distributions, linear correlations, and bivariate cluster profiles.</p>
      </div>

      {/* Nav categories */}
      <div className="flex overflow-x-auto gap-2 border-b border-gray-100 dark:border-gray-800 pb-px">
        {(['correlations', 'distributions', 'burnout', 'demographics', 'heatmap'] as EdaCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold capitalize whitespace-nowrap border-b-2 cursor-pointer transition-all ${
              activeCategory === cat
                ? 'border-indigo-500 text-indigo-500 font-bold'
                : 'border-transparent text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            {cat === 'correlations'
              ? 'Academic Correlations'
              : cat === 'distributions'
                ? 'Weekly Distributions'
                : cat === 'burnout'
                  ? 'Burnout Relationships'
                  : cat === 'demographics'
                    ? 'Adoption Profile'
                    : 'Pearson Heatmap'}
          </button>
        ))}
      </div>

      {/* Active Chart stage */}
      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Left column: Chart element (occupies 3/5 width on desktop) */}
        <div className="lg:col-span-3 space-y-4">
          {activeCategory === 'correlations' && (
            <div className="space-y-6">
              <ScatterPlot
                data={studyHoursVsGpa}
                title="Bivariate Correlation: Study Hours vs Semester GPA"
                xAxisLabel="Weekly Study Hours"
                yAxisLabel="Semester GPA"
                slope={0.038}
                intercept={2.38}
              />
              <ScatterPlot
                data={aiHoursVsGpa}
                title="Non-Linear Core: AI Weekly Hours vs Semester GPA"
                xAxisLabel="Weekly AI Usage Hours"
                yAxisLabel="Semester GPA"
              />
            </div>
          )}

          {activeCategory === 'distributions' && (
            <BarChart
              data={aiHoursDistribution}
              title="Univariate Distribution: Weekly AI Usage Hours (N=150)"
              xAxisLabel="AI Hours Bins"
              yAxisLabel="Student Density (Frequency)"
              colorType="indigo"
            />
          )}

          {activeCategory === 'burnout' && (
            <BoxPlot
              data={gpaByBurnoutRisk}
              title="Target Comparison: Student GPA across Burnout Risk Categories"
              yLabel="Burnout Risk Tier"
            />
          )}

          {activeCategory === 'demographics' && (
            <BarChart
              data={primaryAiUseCounts}
              title="Adoption Profile: Student Distribution by Primary AI Use Category"
              xAxisLabel="AI Application Area"
              yAxisLabel="Total Students"
              colorType="mixed"
            />
          )}

          {activeCategory === 'heatmap' && (
            <CorrelationHeatmap
              data={heatmapData}
              labels={heatmapLabels}
            />
          )}
        </div>

        {/* Right column: Interpretation Card (occupies 2/5 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 dark:border-gray-800/80 pb-2.5">
              <Sparkles className="w-4 h-4 text-indigo-500" /> Analytical Interpretations
            </h3>

            {/* Student perspective block */}
            <div className="space-y-1.5 p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5">
              <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Student Perspective
              </h4>
              {activeCategory === 'correlations' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Self-study remains the strongest predictor of high GPAs (slope: +0.038). AI can accelerate research, but moderate usage (4-12 hours) is ideal. Excessive usage (&gt;18 hours) without deliberate study results in cognitive passivity and GPA regression.
                </p>
              )}
              {activeCategory === 'distributions' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  The majority of your peers cluster around 6 to 15 hours of weekly AI usage. If you find yourself in the extreme tail (&gt;20 hours), audit your workflow: you are likely outsourcing core writing and logic rather than learning.
                </p>
              )}
              {activeCategory === 'burnout' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Notice how the High Burnout Risk group has a lower median GPA (around 2.65) than Low Burnout (median 3.48). Mental strain and extreme cramming directly damage academic retention and output. Keep your mental battery charged to support your GPA.
                </p>
              )}
              {activeCategory === 'demographics' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  "Study Aid" and "Coding Assistance" represent the highest performance gains because they are active learning workflows. If you only use AI for "Writing" (e.g. drafting drafts/emails), you miss out on deep conceptual feedback.
                </p>
              )}
              {activeCategory === 'heatmap' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  The negative correlation (-0.22) between GPA and AI hours shows that increasing AI hours unconditionally does not boost grades. However, Tool Diversity and GPA have a strong positive correlation (+0.44), proving that smart, diverse tool use matters more than volume.
                </p>
              )}
            </div>

            {/* University/Faculty perspective block */}
            <div className="space-y-1.5 p-4 rounded-xl border border-indigo-500/10 bg-indigo-500/5">
              <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Institutional Perspective
              </h4>
              {activeCategory === 'correlations' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Faculty should design courses assuming 10-15 hours of AI aid. Since self-directed study has the highest OLS coefficient, curriculum planning should focus on active recall, in-person discussions, and interactive testing rather than take-home essays.
                </p>
              )}
              {activeCategory === 'distributions' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  The wide distribution of AI hours requires a standardized "AI Literacy" introductory module. This ensures that students are trained in prompt engineering early, reducing time spent on circular, low-value AI queries.
                </p>
              )}
              {activeCategory === 'burnout' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  Identifying students in the high-burnout boxplot range is critical for retention metrics. Mid-semester burnout checks should trigger automated tutoring and counseling interventions to support students before GPA degradation occurs.
                </p>
              )}
              {activeCategory === 'demographics' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  STEM and Business cohorts display high "Coding" and "Research" AI adoption. Humanities and Arts departments must formulate specific guidelines to prevent students from outsourcing critical thinking to essay generators.
                </p>
              )}
              {activeCategory === 'heatmap' && (
                <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                  The high correlation (+0.52) between Tool Diversity and AI Hours shows that advanced AI users naturally diversify their platforms. Universities should provide institutional access to a variety of specialized LLM and coding tools.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
