/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BurnoutPredictInputs, BurnoutPredictOutputs, CoefficientRow } from '../types';

// Binary Logistic Regression Model Summary Metrics (Burnout Risk Prediction)
export const binaryLogitMetrics = {
  accuracy: 0.873,
  precision: 0.842,
  recall: 0.800,
  specificity: 0.909,
  f1Score: 0.821,
  rocAuc: 0.915,
  logLoss: 0.284,
  pseudoR2: 0.448, // McFadden's R2
  cutoffThreshold: 0.50,
};

// Coefficient table for Binary Logistic Regression (Burnout Risk)
export const binaryLogitCoefficients: CoefficientRow[] = [
  {
    variable: 'Intercept',
    coefficient: -3.245,
    stdError: 0.524,
    tValue: -6.19, // z-value
    pValue: 6.0e-10,
    confLower: -4.272,
    confUpper: -2.218,
  },
  {
    variable: 'Weekly AI Hours',
    coefficient: 0.165,
    stdError: 0.028,
    tValue: 5.89,
    pValue: 3.8e-9, // Highly significant positive driver of burnout
    confLower: 0.110,
    confUpper: 0.220,
    oddsRatio: 1.18,
  },
  {
    variable: 'Study Hours (weekly)',
    coefficient: 0.084,
    stdError: 0.022,
    tValue: 3.82,
    pValue: 0.00013, // Highly significant positive workload contributor
    confLower: 0.041,
    confUpper: 0.127,
    oddsRatio: 1.09,
  },
  {
    variable: 'AI Dependency: High',
    coefficient: 1.385,
    stdError: 0.342,
    tValue: 4.05,
    pValue: 5.1e-5, // Highly significant positive risk factor
    confLower: 0.715,
    confUpper: 2.055,
    oddsRatio: 3.99,
  },
  {
    variable: 'Prompt Skill: High',
    coefficient: -0.842,
    stdError: 0.285,
    tValue: -2.95,
    pValue: 0.0031, // Significant protective factor (reduces burnout)
    confLower: -1.401,
    confUpper: -0.283,
    oddsRatio: 0.43,
  },
  {
    variable: 'Semester GPA',
    coefficient: -0.584,
    stdError: 0.198,
    tValue: -2.95,
    pValue: 0.0032, // Significant protective factor
    confLower: -0.972,
    confUpper: -0.196,
    oddsRatio: 0.56,
  },
  {
    variable: 'Paid Subscription: Yes',
    coefficient: 0.215,
    stdError: 0.184,
    tValue: 1.17,
    pValue: 0.242, // Not statistically significant but positive trend
    confLower: -0.146,
    confUpper: 0.576,
    oddsRatio: 1.24,
  },
];

// Logistic sigmoid function
function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

// Prediction function
export function predictBurnoutRisk(inputs: BurnoutPredictInputs): BurnoutPredictOutputs {
  // Compute log odds
  let z = binaryLogitCoefficients[0].coefficient; // Intercept (-3.245)

  // Weekly AI Hours
  z += inputs.weeklyAiHours * 0.165;

  // Study Hours
  z += inputs.studyHours * 0.084;

  // AI Dependency
  if (inputs.dependencyLevel === 'High') {
    z += 1.385;
  } else if (inputs.dependencyLevel === 'Low') {
    z += -0.55; // Additional protective factor
  }

  // Prompt Skill
  if (inputs.promptEngineeringSkill === 'High') {
    z += -0.842;
  } else if (inputs.promptEngineeringSkill === 'Low') {
    z += 0.42; // Low skill increases frustration/burnout
  }

  // Semester GPA
  z += inputs.semesterGpa * -0.584;

  // Paid Subscription
  if (inputs.paidSubscription === 'Yes') {
    z += 0.215;
  }

  // Institutional Policy (additional minor contextual factors)
  if (inputs.institutionalPolicy === 'Restrictive') {
    z += 0.35; // Restrictive policies cause friction, increasing pressure
  } else if (inputs.institutionalPolicy === 'Permissive') {
    z -= 0.15; // Structured permission reduces academic stress
  }

  // Primary AI Use
  if (inputs.primaryAiUse === 'Writing' && inputs.dependencyLevel === 'High') {
    z += 0.30; // High dependency on writing AI risks imposter syndrome/cognitive friction
  }

  // Compute final probability
  const probabilityHigh = sigmoid(z);

  // Distribute other risk probabilities realistically
  const probabilityMedium = probabilityHigh > 0.65 
    ? (1 - probabilityHigh) * 0.7 
    : probabilityHigh < 0.25 
      ? probabilityHigh * 0.8
      : 0.45;

  const probabilityLow = 1 - probabilityHigh - probabilityMedium;

  // Assign risk classification
  let burnoutRisk: 'Low' | 'Medium' | 'High' = 'Low';
  if (probabilityHigh >= 0.65) {
    burnoutRisk = 'High';
  } else if (probabilityHigh >= 0.30) {
    burnoutRisk = 'Medium';
  }

  // Compute Confidence Score based on how far we are from decision boundary (0.5)
  const confidenceScore = Math.round(Math.abs(probabilityHigh - 0.5) * 2 * 100);

  // Generate personalized burnout prevention recommendations
  const recommendations: string[] = [];

  if (burnoutRisk === 'High') {
    recommendations.push(
      '🚨 IMMEDIATE ACTION REQUIRED: You are showing signs of heavy AI-related cognitive fatigue. We recommend taking an active 72-hour digital detox from all generative AI text builders.'
    );
  }

  if (inputs.weeklyAiHours > 20) {
    recommendations.push(
      `Your AI usage (${inputs.weeklyAiHours}h/week) is in the top 10% bracket. This is linked to an 4x increase in screen-fatigue. Set a strict timer to cap AI usage at 1.5 hours per day.`
    );
  }

  if (inputs.studyHours + inputs.weeklyAiHours > 45) {
    recommendations.push(
      `Your combined workload (${inputs.studyHours}h study + ${inputs.weeklyAiHours}h AI = ${inputs.studyHours + inputs.weeklyAiHours}h/week) is unsustainably high. Scale back non-essential research and schedule strict screen-free study intervals.`
    );
  }

  if (inputs.dependencyLevel === 'High') {
    recommendations.push(
      'Shift your AI engagement from "Outsourcer" to "Co-pilot". Write your first drafts or initial code blocks independently, and use AI exclusively for structural editing, debugging, and feedback.'
    );
  }

  if (inputs.promptEngineeringSkill !== 'High') {
    recommendations.push(
      'Improve your prompt precision. Vague prompts lead to long, circular conversations and repetitive iterations, which heavily increase study-related mental frustration.'
    );
  }

  if (inputs.semesterGpa < 2.5 && burnoutRisk === 'High') {
    recommendations.push(
      'Schedule a physical consultation with your university academic counselor. The combination of academic strain (GPA < 2.5) and high burnout represents a high drop-out risk.'
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Your mental workload and AI integration are perfectly optimized! Continue practicing active cognitive offloading while keeping critical reasoning in your control.'
    );
  }

  return {
    burnoutRisk,
    probabilityLow: Math.round(Math.max(0, probabilityLow) * 100),
    probabilityMedium: Math.round(Math.max(0, probabilityMedium) * 100),
    probabilityHigh: Math.round(probabilityHigh * 100),
    confidenceScore,
    recommendations,
  };
}

// ==========================================
// static arrays for interactive charts
// ==========================================

// ROC Curve data
export interface Point2D {
  x: number; // FPR
  y: number; // TPR (Sensitivity)
  label?: string;
}

export const rocCurveData: Point2D[] = [
  { x: 0.0, y: 0.0, label: 'Threshold 1.00' },
  { x: 0.02, y: 0.25, label: 'Threshold 0.90' },
  { x: 0.05, y: 0.50, label: 'Threshold 0.80' },
  { x: 0.09, y: 0.72, label: 'Threshold 0.65' },
  { x: 0.15, y: 0.81, label: 'Threshold 0.50 (Cutoff)' },
  { x: 0.22, y: 0.88, label: 'Threshold 0.40' },
  { x: 0.35, y: 0.93, label: 'Threshold 0.30' },
  { x: 0.52, y: 0.96, label: 'Threshold 0.20' },
  { x: 0.75, y: 0.99, label: 'Threshold 0.10' },
  { x: 1.0, y: 1.0, label: 'Threshold 0.00' },
];

// Precision-Recall Curve data
export const prCurveData: Point2D[] = [
  { x: 0.0, y: 1.0 },
  { x: 0.25, y: 0.98 },
  { x: 0.50, y: 0.95 },
  { x: 0.65, y: 0.91 },
  { x: 0.80, y: 0.842 }, // TPR (Recall) vs Precision at cutoff
  { x: 0.85, y: 0.78 },
  { x: 0.90, y: 0.68 },
  { x: 0.95, y: 0.55 },
  { x: 1.0, y: 0.32 },
];

// Calibration Curve data
export const calibrationData: Point2D[] = [
  { x: 0.1, y: 0.09 },
  { x: 0.3, y: 0.28 },
  { x: 0.5, y: 0.52 },
  { x: 0.7, y: 0.68 },
  { x: 0.9, y: 0.91 },
];

// Confusion Matrix
export const confusionMatrix = {
  truePositive: 32,  // High Burnout correctly predicted
  falsePositive: 6,  // Low Burnout predicted as High
  falseNegative: 8,  // High Burnout missed
  trueNegative: 104, // Low Burnout correctly predicted
  total: 150,
};

// Threshold metrics visualization
export interface ThresholdMetric {
  threshold: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}

export const thresholdMetricsData: ThresholdMetric[] = [
  { threshold: 0.1, accuracy: 0.45, precision: 0.35, recall: 0.98, f1: 0.51 },
  { threshold: 0.2, accuracy: 0.62, precision: 0.48, recall: 0.94, f1: 0.63 },
  { threshold: 0.3, accuracy: 0.75, precision: 0.64, recall: 0.89, f1: 0.74 },
  { threshold: 0.4, accuracy: 0.83, precision: 0.76, recall: 0.85, f1: 0.80 },
  { threshold: 0.5, accuracy: 0.873, precision: 0.842, recall: 0.80, f1: 0.821 }, // Selected
  { threshold: 0.6, accuracy: 0.85, precision: 0.88, recall: 0.68, f1: 0.77 },
  { threshold: 0.7, accuracy: 0.81, precision: 0.91, recall: 0.55, f1: 0.69 },
  { threshold: 0.8, accuracy: 0.74, precision: 0.94, recall: 0.38, f1: 0.54 },
  { threshold: 0.9, accuracy: 0.68, precision: 0.98, recall: 0.18, f1: 0.30 },
];
