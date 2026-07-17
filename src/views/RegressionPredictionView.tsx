/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { predictGpa } from '../models/regressionModel';
import { GpaPredictInputs } from '../types';
import {
  Sliders,
  Award,
  BookOpen,
  Sparkles,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';

export function RegressionPredictionView() {
  const [inputs, setInputs] = useState<GpaPredictInputs>({
    weeklyAiHours: 8,
    studyHours: 18,
    toolDiversity: 2,
    dependencyLevel: 'Medium',
    promptEngineeringSkill: 'Medium',
    paidSubscription: 'No',
    yearOfStudy: 2,
    major: 'STEM',
  });

  // Calculate prediction instantly
  const prediction = useMemo(() => {
    return predictGpa(inputs);
  }, [inputs]);

  // Handle number input changes safely
  const handleRangeChange = (field: keyof GpaPredictInputs, val: number) => {
    setInputs((prev) => ({
      ...prev,
      [field]: val,
    }));
  };

  // Handle option changes
  const handleSelectChange = (field: keyof GpaPredictInputs, val: string) => {
    setInputs((prev) => ({
      ...prev,
      [field]: val,
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Interactive Simulator</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">GPA Predictor Engine</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Enter student academic and AI usage habits to calculate expected semester GPAs with statistical confidence.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Left column: Input parameters (3/5) */}
        <div className="lg:col-span-3 p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-6 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/80">
            <Sliders className="w-4 h-4 text-indigo-500" /> Student Profile Parameters
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Study Hours Range */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-500">Weekly Study Hours:</span>
                <span className="text-indigo-500 font-bold">{inputs.studyHours}h/week</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="1"
                value={inputs.studyHours}
                onChange={(e) => handleRangeChange('studyHours', parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Weekly AI Hours Range */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-500">Weekly AI Usage Hours:</span>
                <span className="text-indigo-500 font-bold">{inputs.weeklyAiHours}h/week</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                step="1"
                value={inputs.weeklyAiHours}
                onChange={(e) => handleRangeChange('weeklyAiHours', parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Tool Diversity */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-500">AI Tool Diversity (1-5):</span>
                <span className="text-indigo-500 font-bold">{inputs.toolDiversity} tools</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={inputs.toolDiversity}
                onChange={(e) => handleRangeChange('toolDiversity', parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* AI Dependency */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">AI Dependency Level:</span>
              <select
                value={inputs.dependencyLevel}
                onChange={(e) => handleSelectChange('dependencyLevel', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Low">Low (Active Partner)</option>
                <option value="Medium">Medium (Balanced)</option>
                <option value="High">High (Heavily Dependent / Outsourcing)</option>
              </select>
            </div>

            {/* Prompt Skill */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Prompt Engineering Skill:</span>
              <select
                value={inputs.promptEngineeringSkill}
                onChange={(e) => handleSelectChange('promptEngineeringSkill', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Low">Low (Simple Queries)</option>
                <option value="Medium">Medium (Context-Aware)</option>
                <option value="High">High (Iterative Prompting / Context Chains)</option>
              </select>
            </div>

            {/* Paid Subscription */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Paid AI Subscription:</span>
              <select
                value={inputs.paidSubscription}
                onChange={(e) => handleSelectChange('paidSubscription', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Yes">Yes (Premium Access)</option>
                <option value="No">No (Free Tier Only)</option>
              </select>
            </div>

            {/* Major */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Major Field of Study:</span>
              <select
                value={inputs.major}
                onChange={(e) => handleSelectChange('major', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="STEM">STEM</option>
                <option value="Humanities">Humanities</option>
                <option value="Business">Business</option>
                <option value="Arts">Arts</option>
              </select>
            </div>

            {/* Year of study */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Year of Study:</span>
              <select
                value={inputs.yearOfStudy.toString()}
                onChange={(e) => handleRangeChange('yearOfStudy', parseInt(e.target.value))}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="1">Year 1 (Freshman)</option>
                <option value="2">Year 2 (Sophomore)</option>
                <option value="3">Year 3 (Junior)</option>
                <option value="4">Year 4 (Senior)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right column: Predictions readout and recommendations (2/5) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main GPA Outcome Card */}
          <div className="p-5 border border-indigo-500/10 bg-indigo-500/5 rounded-2xl space-y-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-wider">OLS Prediction Result</span>
              <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                prediction.performanceCategory === 'Excellent'
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : prediction.performanceCategory === 'Good'
                    ? 'bg-blue-500/15 text-blue-500'
                    : prediction.performanceCategory === 'Average'
                      ? 'bg-amber-500/15 text-amber-500'
                      : 'bg-rose-500/15 text-rose-500 animate-pulse'
              }`}>
                {prediction.performanceCategory} Class
              </span>
            </div>

            {/* GPA Large display */}
            <div className="space-y-1 text-center py-3">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Expected Semester GPA</span>
              <h2 className="text-5xl font-black text-gray-900 dark:text-white font-sans tracking-tight">
                {prediction.expectedGpa.toFixed(2)}
              </h2>
              <span className="text-[10px] font-mono text-gray-400 block mt-1">
                95% Confidence Interval: [{prediction.confidenceLower.toFixed(2)} - {prediction.confidenceUpper.toFixed(2)}]
              </span>
            </div>

            {/* Visual confidence scale bar */}
            <div className="space-y-1 px-4">
              <div className="flex justify-between text-[9px] font-mono text-gray-400">
                <span>1.0 GPA (Poor)</span>
                <span>4.0 GPA (Perfect)</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-900 rounded-full relative overflow-hidden border border-gray-100 dark:border-gray-800">
                {/* Interval block */}
                <div
                  className="absolute h-full bg-indigo-500/25 dark:bg-indigo-400/25"
                  style={{
                    left: `${((prediction.confidenceLower - 1.0) / 3.0) * 100}%`,
                    width: `${((prediction.confidenceUpper - prediction.confidenceLower) / 3.0) * 100}%`,
                  }}
                ></div>
                {/* Center marker */}
                <div
                  className="absolute h-full w-1 bg-indigo-600 dark:bg-indigo-400"
                  style={{ left: `${((prediction.expectedGpa - 1.0) / 3.0) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Personal recommendation card */}
          <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 dark:border-gray-800/80 pb-2.5">
              <Lightbulb className="w-4 h-4 text-emerald-500" /> Actionable Habit Recommendations
            </h3>

            <div className="space-y-2.5">
              {prediction.suggestions.map((sug, sIdx) => (
                <div key={sIdx} className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed flex items-start gap-2 p-2.5 rounded-xl bg-gray-50/50 dark:bg-zinc-900/10 border border-gray-50 dark:border-gray-850">
                  <span className="text-indigo-500 text-sm leading-none select-none shrink-0">•</span>
                  <span>{sug}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
