/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  TrendingUp,
  Activity,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Flame,
  LineChart,
  Users,
  LayoutDashboard,
} from 'lucide-react';
import { AppTab } from '../types';

interface HomeViewProps {
  onNavigate: (tab: AppTab) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const stats = [
    { label: 'Total Sample Size', val: '150 Students', detail: 'Capstone Cohort' },
    { label: 'Mean Semester GPA', val: '3.12', detail: 'Out of 4.0 Scale' },
    { label: 'High Burnout Risk', val: '26.7%', detail: 'Requires Intervention' },
    { label: 'AI Dependency Rate', val: '18.0%', detail: 'Identified "Outsourcers"' },
  ];

  const objectives = [
    {
      title: 'For Students',
      color: 'border-emerald-500/30 bg-emerald-500/5',
      items: [
        'Analyze how your personal AI usage patterns impact your Expected GPA.',
        'Understand the boundary where AI assistance transitions into counter-productive dependency.',
        'Assess whether your study habits put you at risk of mental burnout.',
        'Receive customized learning paths and prompt-engineering habit improvements.',
      ],
    },
    {
      title: 'For Universities',
      color: 'border-indigo-500/30 bg-indigo-500/5',
      items: [
        'Profile student cohorts to understand broad AI adoption and license patterns.',
        'Identify groups of students with high burnout risks to trigger early support.',
        'Evaluate the statistical efficacy of generative AI across different majors.',
        'Build evidence-based, cohort-tailored guidelines for responsible classroom AI integration.',
      ],
    },
  ];

  const workflowSteps = [
    { num: '01', title: 'Data Cohort', desc: 'Averaging student study hours, tool profiles, and subscription tier indicators.' },
    { num: '02', title: 'OLS Regression', desc: 'Predicting linear student GPA shifts as a function of AI usage and study hours.' },
    { num: '03', title: 'MNLogit Profiles', desc: 'Constructing categorical odds ratios across high, average, and low academic groups.' },
    { num: '04', title: 'Risk Classifier', desc: 'Deploying a binary logistic engine to predict high-risk mental burnout thresholds.' },
    { num: '05', title: 'Policy Action', desc: 'Translating predictive classification metrics into personalized counseling pathways.' },
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Premium Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gray-950 text-white border border-gray-900 shadow-2xl p-8 sm:p-12">
        {/* Glow effect vectors in background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-3xl relative z-10 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-bold tracking-wider uppercase">
            <Brain className="w-3.5 h-3.5" /> University Capstone Project
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white font-sans">
            AI Impact on Students: Predicting Academic Performance & Burnout Risk
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans font-normal max-w-2xl">
            A high-fidelity academic analytics dashboard exploring how generative AI usage patterns, prompt-engineering skills, and self-directed study hours interact to influence student GPAs and mental burnout thresholds.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
            >
              Launch Dashboard <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('gpa-predict')}
              className="px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-gray-200 text-xs font-semibold cursor-pointer transition-all"
            >
              Test Predictor Forms
            </button>
          </div>
        </div>
      </div>

      {/* Cohort Quick Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st, i) => (
          <div key={i} className="p-5 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-2xl shadow-sm">
            <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">{st.label}</span>
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1.5 tracking-tight">{st.val}</h4>
            <span className="text-[10px] font-mono text-gray-500 mt-1 block">{st.detail}</span>
          </div>
        ))}
      </div>

      {/* Problem Statement & Objectives */}
      <div className="grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-1 space-y-4">
          <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Research Context</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">The Academic Dilemma</h3>
          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-sans">
            As Generative AI becomes ubiquitous in university education, student workflows are undergoing a rapid paradigm shift. Educators lack empirical data to measure the impact of AI on students:
          </p>
          <p className="text-indigo-600/90 dark:text-indigo-400 text-xs font-mono leading-relaxed bg-indigo-50 dark:bg-indigo-950/30 p-4 border border-indigo-100 dark:border-indigo-900/50 rounded-xl">
            "At what point does AI transition from an active study aid that boosts comprehension into an opaque shortcut that causes mental passivity and increases academic stress?"
          </p>
        </div>

        <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">
          {objectives.map((obj, idx) => (
            <div key={idx} className={`p-5 rounded-2xl border ${obj.color} space-y-4`}>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span> {obj.title}
              </h4>
              <ul className="space-y-2.5">
                {obj.items.map((item, iIdx) => (
                  <li key={iIdx} className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed flex items-start gap-2">
                    <span className="text-indigo-500 shrink-0 select-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Machine Learning Workflow Diagram */}
      <div className="p-6 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Mathematical Methodology</span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Predictive Analysis Pipeline</h3>
          </div>
          <span className="text-[10px] font-mono text-gray-400 bg-gray-50 dark:bg-gray-800/80 px-2.5 py-1 rounded-lg uppercase tracking-wider self-start sm:self-auto">
            Interactive Workflow
          </span>
        </div>

        {/* Workflow steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {workflowSteps.map((step, sIdx) => (
            <div key={sIdx} className="p-4 border border-gray-50 dark:border-gray-800 bg-white dark:bg-zinc-900/10 rounded-xl relative group hover:border-indigo-300 dark:hover:border-indigo-800 transition">
              <span className="text-2xl font-black font-mono text-indigo-100 dark:text-indigo-900 group-hover:text-indigo-500/20 transition block">
                {step.num}
              </span>
              <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 mt-2 mb-1.5">{step.title}</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature navigation cards */}
      <div className="space-y-4">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest block">Dashboard Directory</span>
        <div className="grid sm:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigate('dashboard')}
            className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/10 rounded-2xl cursor-pointer transition shadow-sm hover:shadow group"
          >
            <LayoutDashboard className="w-5 h-5 text-indigo-500 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">Interactive Analytics</h4>
            <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">Browse aggregate cohort stats, feature distributions, and student profile matrices.</p>
          </div>

          <div
            onClick={() => onNavigate('gpa-predict')}
            className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/10 rounded-2xl cursor-pointer transition shadow-sm hover:shadow group"
          >
            <Award className="w-5 h-5 text-indigo-500 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">GPA Regressor Formula</h4>
            <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">Calculate exact mathematical GPA forecasts as a function of your study habits.</p>
          </div>

          <div
            onClick={() => onNavigate('burnout-predict')}
            className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/10 rounded-2xl cursor-pointer transition shadow-sm hover:shadow group"
          >
            <Flame className="w-5 h-5 text-indigo-500 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">Burnout Risk Assessor</h4>
            <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">Assess likelihood of mental burnout through our Binary Logistic Regression engine.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
