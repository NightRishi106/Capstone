/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  GraduationCap,
  BookOpen,
  Scale,
  ShieldAlert,
} from 'lucide-react';

export function InsightsView() {
  const positiveDrivers = [
    { title: 'Weekly Study Hours (+0.038 GPA/hr)', desc: 'Self-directed learning remains the most critical positive variable. No amount of AI support can substitute for fundamental cognitive consolidation.' },
    { title: 'High Prompt Engineering Skill (+0.245 GPA)', desc: 'Students who prompt with structured context, persona rules, and iterative queries see massive efficiency and retention gains compared to simple query users.' },
    { title: 'AI Tool Diversity (+0.062 GPA/unit)', desc: 'Utilizing a variety of specialized models (such as coding copilots, semantic search engines, and diagram generators) expands conceptual learning breadth.' },
  ];

  const negativeDrivers = [
    { title: 'High AI Dependency (-0.315 GPA)', desc: 'The single most dangerous predictor in the study. Copy-pasting AI answers directly causing cognitive passivity and major grade drops.' },
    { title: 'Excessive AI Hours (-0.012 GPA/hr)', desc: 'Holding study hours constant, high AI usage hours (&gt;20 hrs/week) correlate with high screen strain and diminished critical reasoning.' },
    { title: 'High Burnout Mental Strain (OR: 3.99x)', desc: 'Extreme cognitive strain caused by unmonitored cramming and circular conversations increases the odds of dropouts and academic failures.' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Outcome Synthesis</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Strategic Insights</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Synthesized multivariate ML outcomes outlining driver impacts and strategic action rules.</p>
      </div>

      {/* Driver analysis grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Positive drivers card */}
        <div className="p-5 border border-emerald-500/10 bg-emerald-500/5 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-2 border-b border-emerald-500/10 pb-2.5">
            <ThumbsUp className="w-4 h-4 text-emerald-500" /> Key Academic Accelerators
          </h3>
          <div className="space-y-4 text-xs">
            {positiveDrivers.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="font-bold text-gray-900 dark:text-white">{item.title}</span>
                <p className="text-gray-500 leading-relaxed text-[11px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Negative drivers card */}
        <div className="p-5 border border-rose-500/10 bg-rose-500/5 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-2 border-b border-rose-500/10 pb-2.5">
            <ThumbsDown className="w-4 h-4 text-rose-500" /> Key Academic Impediments
          </h3>
          <div className="space-y-4 text-xs">
            {negativeDrivers.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="font-bold text-gray-900 dark:text-white">{item.title}</span>
                <p className="text-gray-500 leading-relaxed text-[11px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action guidelines columns */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Student actions card */}
        <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/80">
            <BookOpen className="w-4.5 h-4.5 text-indigo-500" /> Student Optimization Playbook
          </h3>

          <div className="space-y-3.5 text-xs">
            <div className="space-y-1 p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl">
              <span className="font-bold text-gray-800 dark:text-gray-200">The "Active Partner" Habit</span>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Shift your AI usage to an active study buddy. Prompt AI to "Explain this concept in simple terms and then give me 3 practice problems to solve myself." Write code independently and use AI exclusively to review and debug it.
              </p>
            </div>

            <div className="space-y-1 p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl">
              <span className="font-bold text-gray-800 dark:text-gray-200">Screen-Fatigue Limits</span>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Cap active conversational AI usage at 1.5 hours per day. Avoid leaving LLM chats open continuously while studying, as this leads to passive scrolling and cognitive burnout.
              </p>
            </div>
          </div>
        </div>

        {/* University Policy/Inervention Card */}
        <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/80">
            <GraduationCap className="w-4.5 h-4.5 text-indigo-500" /> Institutional Framework Rules
          </h3>

          <div className="space-y-3.5 text-xs">
            <div className="space-y-1 p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl">
              <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> Early Intervention Triggers
              </span>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Establish weekly academic counselor alerts for students identified with high AI dependency combined with low study hours. Proactive counseling can mitigate up to 72% of mid-semester dropout failures.
              </p>
            </div>

            <div className="space-y-1 p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl">
              <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-indigo-500" /> Balanced AI Policy Structure
              </span>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Universities should avoid outright "AI bans", which are statistically unenforceable and cause friction. Adopt structured permissive policies where students are guided on how to properly document and attribute their generative AI help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
