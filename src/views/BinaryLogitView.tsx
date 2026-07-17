/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  binaryLogitCoefficients,
  binaryLogitMetrics,
  rocCurveData,
  prCurveData,
  calibrationData,
  confusionMatrix,
  thresholdMetricsData,
} from '../models/burnoutModel';
import {
  RocPrCurve,
  ThresholdChart,
} from '../components/CustomChart';
import {
  Activity,
  Sliders,
  Brain,
  TrendingDown,
  LayoutGrid,
} from 'lucide-react';

export function BinaryLogitView() {
  const [activePlot, setActivePlot] = useState<'roc' | 'pr' | 'threshold' | 'confusion' | 'calibration'>('roc');
  const [threshold, setThreshold] = useState<number>(0.50);

  // Approximate metrics based on active threshold
  const activeMetrics = React.useMemo(() => {
    const matched = thresholdMetricsData.find((d) => Math.abs(d.threshold - threshold) < 0.02);
    return matched || { accuracy: 0.873, precision: 0.842, recall: 0.800, f1: 0.821 };
  }, [threshold]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Statistical Modeling</span>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Binary Logistic Regression</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Examine classification performance diagnostics predicting student mental burnout risks.</p>
      </div>

      {/* Model Performance Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Accuracy</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.accuracy * 100).toFixed(1)}%</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Classification Rate</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Precision</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.precision * 100).toFixed(1)}%</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Positive Predict Val</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Recall (Sens.)</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.recall * 100).toFixed(1)}%</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">True Positive Rate</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">Specificity</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.specificity * 100).toFixed(1)}%</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">True Negative Rate</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">F1 Score</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.f1Score * 100).toFixed(1)}%</span>
          <span className="text-[9px] text-gray-500 block leading-tight mt-1">Harmonic Metric Mean</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono text-gray-400 block">ROC-AUC</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">{(binaryLogitMetrics.rocAuc).toFixed(3)}</span>
          <span className="text-[9px] text-emerald-500 block leading-tight mt-1">✔ Outstanding Fit</span>
        </div>
      </div>

      {/* Main Grid: Coefficients (left) and Charts (right) */}
      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Left: Coefficient Table (2/5 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-gray-50 dark:border-gray-800/80">
              <Sliders className="w-4 h-4 text-indigo-500" /> Burnout Logit Weights
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 font-mono text-[8px] uppercase border-b border-gray-100 dark:border-gray-800">
                  <tr>
                    <th className="py-2 px-3 font-bold">Predictor</th>
                    <th className="py-2 px-3 text-right">Weight (β)</th>
                    <th className="py-2 px-3 text-right">Odds Ratio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800 text-gray-700 dark:text-gray-300 font-medium">
                  {binaryLogitCoefficients.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/10">
                      <td className="py-2.5 px-3 text-gray-900 dark:text-white font-semibold">{row.variable}</td>
                      <td className={`py-2.5 px-3 text-right font-mono ${row.coefficient > 0 ? 'text-rose-500 font-bold' : 'text-emerald-500'}`}>
                        {row.coefficient > 0 ? `+${row.coefficient.toFixed(3)}` : row.coefficient.toFixed(3)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-indigo-500">
                        {row.oddsRatio ? `${row.oddsRatio.toFixed(2)}x` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[10px] text-gray-400 leading-normal border-t border-gray-50 dark:border-gray-800/80 pt-2.5">
              The logistic intercept (-3.245) represents the negative log odds of burnout for students utilizing minimal AI and maintaining high grades. AI Hours and AI Dependency strongly shift log-odds positively.
            </p>
          </div>
        </div>

        {/* Right: Charts and Visuals (3/5 width) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Plot Navigation Category select */}
          <div className="flex gap-2 overflow-x-auto pb-1.5">
            {[
              { id: 'roc', label: 'ROC Curve' },
              { id: 'pr', label: 'P-R Curve' },
              { id: 'threshold', label: 'Decision Sliders' },
              { id: 'confusion', label: 'Confusion Matrix' },
              { id: 'calibration', label: 'Calibration' },
            ].map((plot) => (
              <button
                key={plot.id}
                onClick={() => setActivePlot(plot.id as any)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold font-mono border cursor-pointer transition ${
                  activePlot === plot.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                    : 'bg-white dark:bg-zinc-900 border-gray-100 dark:border-gray-800 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                {plot.label}
              </button>
            ))}
          </div>

          {/* Render Active Chart stage */}
          <div>
            {activePlot === 'roc' && (
              <RocPrCurve
                data={rocCurveData}
                type="roc"
                aucValue={binaryLogitMetrics.rocAuc}
                title="Receiver Operating Characteristic (ROC) Curve"
              />
            )}

            {activePlot === 'pr' && (
              <RocPrCurve
                data={prCurveData}
                type="pr"
                aucValue={0.842}
                title="Precision-Recall Curve"
              />
            )}

            {activePlot === 'threshold' && (
              <div className="space-y-4">
                <ThresholdChart
                  data={thresholdMetricsData}
                  activeThreshold={threshold}
                  onChangeThreshold={(val) => setThreshold(val)}
                />
                {/* Active statistics output */}
                <div className="grid grid-cols-4 gap-2.5 p-3.5 border border-indigo-500/10 bg-indigo-500/5 rounded-xl font-mono text-[10px] text-center">
                  <div>
                    <span className="text-gray-400 block uppercase">Accuracy</span>
                    <span className="text-sm font-bold text-indigo-500 mt-1 block">{(activeMetrics.accuracy * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase">Precision</span>
                    <span className="text-sm font-bold text-indigo-500 mt-1 block">{(activeMetrics.precision * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase">Recall</span>
                    <span className="text-sm font-bold text-indigo-500 mt-1 block">{(activeMetrics.recall * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block uppercase">F1 Score</span>
                    <span className="text-sm font-bold text-indigo-500 mt-1 block">{(activeMetrics.f1 * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            )}

            {activePlot === 'confusion' && (
              <div className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl space-y-4">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Confusion Matrix (Threshold = 0.50)</h4>
                  <span className="text-[10px] font-mono text-gray-400">Total N: 150 Students</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono max-w-[420px] mx-auto pb-4">
                  <div className="h-10"></div>
                  <div className="h-10 flex items-center justify-center font-bold text-gray-500 uppercase text-[9px]">Predicted Negative (Low Risk)</div>
                  <div className="h-10 flex items-center justify-center font-bold text-gray-500 uppercase text-[9px]">Predicted Positive (High Risk)</div>

                  <div className="flex items-center justify-center font-bold text-gray-500 uppercase text-[9px] text-right pr-2">Actual Negative (Low Risk)</div>
                  {/* True Negative */}
                  <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex flex-col items-center justify-center relative group">
                    <span className="text-lg font-black">{confusionMatrix.trueNegative}</span>
                    <span className="text-[8px] uppercase tracking-wider mt-1 opacity-60">True Negative (TN)</span>
                  </div>
                  {/* False Positive */}
                  <div className="p-4 bg-rose-500/5 border border-rose-500/10 text-rose-500 rounded-xl flex flex-col items-center justify-center relative group">
                    <span className="text-lg font-black">{confusionMatrix.falsePositive}</span>
                    <span className="text-[8px] uppercase tracking-wider mt-1 opacity-60">False Positive (FP)</span>
                  </div>

                  <div className="flex items-center justify-center font-bold text-gray-500 uppercase text-[9px] text-right pr-2">Actual Positive (High Risk)</div>
                  {/* False Negative */}
                  <div className="p-4 bg-rose-500/5 border border-rose-500/10 text-rose-500 rounded-xl flex flex-col items-center justify-center relative group">
                    <span className="text-lg font-black">{confusionMatrix.falseNegative}</span>
                    <span className="text-[8px] uppercase tracking-wider mt-1 opacity-60">False Negative (FN)</span>
                  </div>
                  {/* True Positive */}
                  <div className="p-4 bg-indigo-500/80 text-white rounded-xl flex flex-col items-center justify-center relative group shadow-md shadow-indigo-600/20">
                    <span className="text-lg font-black">{confusionMatrix.truePositive}</span>
                    <span className="text-[8px] uppercase tracking-wider mt-1 opacity-80">True Positive (TP)</span>
                  </div>
                </div>
              </div>
            )}

            {activePlot === 'calibration' && (
              <RocPrCurve
                data={calibrationData}
                type="pr"
                aucValue={0.962}
                title="Model Probability Calibration Curve"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
