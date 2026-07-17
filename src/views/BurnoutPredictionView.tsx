/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { predictBurnoutRisk } from '../models/burnoutModel';
import { BurnoutPredictInputs } from '../types';
import { GaugeChart } from '../components/CustomChart';
import {
  Sliders,
  Flame,
  Brain,
  Sparkles,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';

export function BurnoutPredictionView() {
  const [inputs, setInputs] = useState<BurnoutPredictInputs>({
    weeklyAiHours: 12,
    studyHours: 20,
    toolDiversity: 3,
    dependencyLevel: 'Medium',
    promptEngineeringSkill: 'Medium',
    semesterGpa: 3.20,
    institutionalPolicy: 'Permissive',
    primaryAiUse: 'Study Aid',
    paidSubscription: 'No',
    yearOfStudy: 2,
    major: 'STEM',
  });

  // Calculate prediction instantly
  const prediction = useMemo(() => {
    return predictBurnoutRisk(inputs);
  }, [inputs]);

  // Handle number input changes
  const handleRangeChange = (field: keyof BurnoutPredictInputs, val: number) => {
    setInputs((prev) => ({
      ...prev,
      [field]: val,
    }));
  };

  // Handle option changes
  const handleSelectChange = (field: keyof BurnoutPredictInputs, val: string) => {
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
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Burnout Assessor</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Assess cognitive burnout probabilities as a function of course workload, AI hours, and dependency levels.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Left column: Input parameters (3/5) */}
        <div className="lg:col-span-3 p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-6 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/80">
            <Sliders className="w-4 h-4 text-indigo-500" /> Stress & Workflow Parameters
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

            {/* Semester GPA */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-500">Semester GPA:</span>
                <span className="text-indigo-500 font-bold">{inputs.semesterGpa.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="4.0"
                step="0.05"
                value={inputs.semesterGpa}
                onChange={(e) => handleRangeChange('semesterGpa', parseFloat(e.target.value))}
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

            {/* Institutional Policy */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Institutional AI Policy:</span>
              <select
                value={inputs.institutionalPolicy}
                onChange={(e) => handleSelectChange('institutionalPolicy', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="No Policy">No Clear Policy</option>
                <option value="Permissive">Permissive (Structured Usage Encouraged)</option>
                <option value="Restrictive">Restrictive (AI Discouraged/Audited)</option>
              </select>
            </div>

            {/* Primary AI Use */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Primary AI Use:</span>
              <select
                value={inputs.primaryAiUse}
                onChange={(e) => handleSelectChange('primaryAiUse', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Writing">Writing & Draft Generation</option>
                <option value="Coding">Coding & Debugging</option>
                <option value="Research">Academic Research & Sourcing</option>
                <option value="Ideation">Brainstorming & Concept Mapping</option>
                <option value="Study Aid">Active Self-Quizzing & Summaries</option>
              </select>
            </div>

            {/* Paid Subscription */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-gray-500">Paid Subscription:</span>
              <select
                value={inputs.paidSubscription}
                onChange={(e) => handleSelectChange('paidSubscription', e.target.value)}
                className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Yes">Yes (Premium Tier)</option>
                <option value="No">No (Free Access)</option>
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
          </div>
        </div>

        {/* Right column: Predictions readout (2/5) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Risk Output Gauge Card */}
          <div className="p-5 border border-indigo-500/10 bg-indigo-500/5 rounded-2xl space-y-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-wider">Logit Prediction Result</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase font-mono border ${
                prediction.burnoutRisk === 'High'
                  ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                  : prediction.burnoutRisk === 'Medium'
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
              }`}>
                {prediction.burnoutRisk} Burnout Risk
              </span>
            </div>

            {/* Gauge Graphic */}
            <GaugeChart value={prediction.probabilityHigh} />

            {/* Detailed Probability Breakdown Progress lines */}
            <div className="space-y-2 border-t border-gray-100 dark:border-gray-800/80 pt-4 text-[10px] font-mono">
              <div className="flex justify-between items-center text-gray-500">
                <span>Confidence Score:</span>
                <span className="font-bold text-gray-900 dark:text-white">{prediction.confidenceScore}%</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-gray-400 text-[9px]">
                  <span>Risk Tiers Probabilities:</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 h-1.5 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden border border-gray-100 dark:border-gray-800">
                  <div className="bg-emerald-500 h-full" style={{ width: `${prediction.probabilityLow}%` }} title={`Low Risk Prob: ${prediction.probabilityLow}%`}></div>
                  <div className="bg-amber-500 h-full" style={{ width: `${prediction.probabilityMedium}%` }} title={`Medium Risk Prob: ${prediction.probabilityMedium}%`}></div>
                  <div className="bg-rose-500 h-full" style={{ width: `${prediction.probabilityHigh}%` }} title={`High Risk Prob: ${prediction.probabilityHigh}%`}></div>
                </div>
                <div className="flex justify-between text-[9px] text-gray-500 pt-0.5">
                  <span className="text-emerald-500">Low ({prediction.probabilityLow}%)</span>
                  <span className="text-amber-500">Med ({prediction.probabilityMedium}%)</span>
                  <span className="text-rose-500">High ({prediction.probabilityHigh}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Burnout recommendations block */}
          <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm animate-fade-in">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-50 dark:border-gray-800/80 pb-2.5">
              <Lightbulb className="w-4 h-4 text-emerald-500" /> Prevention Recommendations
            </h3>

            <div className="space-y-2.5">
              {prediction.recommendations.map((rec, rIdx) => (
                <div key={rIdx} className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed flex items-start gap-2 p-2.5 rounded-xl bg-gray-50/50 dark:bg-zinc-900/10 border border-gray-50 dark:border-gray-850">
                  <span className="text-indigo-500 text-sm leading-none select-none shrink-0">•</span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
