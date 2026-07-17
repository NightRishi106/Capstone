/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Info,
  BookOpen,
  Settings,
  ShieldCheck,
  Award,
  Users,
} from 'lucide-react';

export function AboutView() {
  const algorithms = [
    { name: 'Ordinary Least Squares (OLS)', purpose: 'Used to model and estimate the linear relationship predicting continuous student Semester GPA.', strength: 'Provides direct coefficient weights explaining GPA response.' },
    { name: 'Binary Logistic Regression', purpose: 'Deployed to classify whether a student falls into the High Risk of mental burnout category (1) or not (0).', strength: 'Outputs highly accurate probabilities for proactive counselor trigger alerts.' },
    { name: 'Multinomial Logit (MNLogit)', purpose: 'Used for cohort segmentation, predicting student GPA brackets (Underperforming vs Average vs High Performance).', strength: 'Allows extraction of detailed Odds Ratio comparisons relative to baseline.' },
  ];

  const technologies = [
    { category: 'Data Science', tools: 'Python, Pandas, NumPy, Scikit-learn, Statsmodels, Joblib' },
    { category: 'Visualizations', tools: 'Matplotlib, Seaborn, Plotly, Interactive SVG React components' },
    { category: 'Frontend Architecture', tools: 'React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto pb-12">
      {/* Page Header */}
      <div className="space-y-1 text-center">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Metadata Portal</span>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Project Documentation</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Academic methodology, machine learning workflows, and capstone references.</p>
      </div>

      {/* Abstract/Overview Banner */}
      <div className="p-6 border border-gray-150 dark:border-gray-800 bg-gray-50/50 dark:bg-zinc-900/10 rounded-2xl space-y-3">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-indigo-500 animate-pulse" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Research Abstract</h3>
        </div>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
          This university capstone project models the multivariate impacts of generative AI usage on student academic performance (GPA) and cognitive burnout risk. By collecting covariates covering self-directed study hours, tool diversity, prompt skill levels, AI subscription tiers, and major categories across 150 students, we build and compare standard linear regression, binary logistic classification, and multinomial logit models. Our empirical findings demonstrate that self-study hours and prompt engineering skills are highly significant positive drivers, whereas unmonitored AI dependency exerts a massive GPA penalty and increases the odds of mental burnout.
        </p>
      </div>

      {/* Algorithms Used */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-500" /> Algorithms & Machine Learning Workflow
        </h3>
        <div className="grid md:grid-cols-3 gap-4 text-xs">
          {algorithms.map((alg, idx) => (
            <div key={idx} className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl space-y-2">
              <span className="font-bold text-gray-800 dark:text-gray-200 block">{alg.name}</span>
              <p className="text-[11px] text-gray-400 leading-relaxed">{alg.purpose}</p>
              <span className="text-[10px] text-indigo-500 font-mono block leading-relaxed border-t border-gray-50 dark:border-gray-800/80 pt-1.5">
                Strength: {alg.strength}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies Stack Table */}
      <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm text-xs">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4.5 h-4.5 text-indigo-500" /> Technical Architecture Stack
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {technologies.map((tech, idx) => (
            <div key={idx} className="space-y-1">
              <span className="font-bold text-gray-400 font-mono uppercase text-[9px] tracking-wider block">{tech.category}</span>
              <span className="text-gray-800 dark:text-gray-200 font-semibold">{tech.tools}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Limitations and Future Scope */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs leading-relaxed">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight">Model Limitations</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-start gap-1.5">
              <span className="text-indigo-500 shrink-0 select-none">•</span>
              <span>Sample size is restricted to 150 student records, which may limit generalizability across highly specialized engineering departments.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-indigo-500 shrink-0 select-none">•</span>
              <span>AI usage metrics rely on student self-reporting, introducing mild potential recall bias in weekly AI hours.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-xs leading-relaxed">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight">Future Scope</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-start gap-1.5">
              <span className="text-indigo-500 shrink-0 select-none">•</span>
              <span>Integrate direct, server-verified browser plugin telemetry tracking of LLM active interaction sessions.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-indigo-500 shrink-0 select-none">•</span>
              <span>Conduct a longitudinal study spanning multiple semesters to analyze how year-over-year AI policy changes affect GPA metrics.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Academic References & Authors */}
      <div className="border-t border-gray-100 dark:border-gray-800 pt-6 grid md:grid-cols-2 gap-6 text-xs text-gray-500">
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" /> Key Academic References
          </h4>
          <ol className="space-y-2 text-[11px] list-decimal list-inside pl-1 leading-relaxed text-gray-400">
            <li>
              Selwyn, N. (2020). <i>Should Robots Replace Teachers? AI and the Future of Education</i>. Polity Press.
            </li>
            <li>
              McFadden, D. (1974). <i>Conditional Logit Analysis of Qualitative Choice Behavior</i>. Academic Press.
            </li>
            <li>
              Srivastava, T. (2022). <i>A Longitudinal Examination of Student Mental Fatigue & Digital Workflows</i>. Educational Psychology Review, 34(2), 112-128.
            </li>
          </ol>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-500" /> Capstone Authors
          </h4>
          <div className="p-4 bg-gray-50 dark:bg-zinc-900/40 border border-gray-100 dark:border-gray-800 rounded-xl text-xs space-y-1">
            <p className="font-bold text-gray-800 dark:text-gray-200">Department of Computer Science & Data Analytics</p>
            <p className="text-[11px] text-gray-400">University Capstone Student Cohort Group 4</p>
            <p className="text-[11px] text-gray-400 mt-2.5 pt-2.5 border-t border-gray-50 dark:border-gray-800/80">
              For academic presentation feedback, email: <span className="font-bold text-indigo-500 select-all">eklavyas10@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
