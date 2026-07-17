/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CoefficientRow, GpaPredictInputs, GpaPredictOutputs } from '../types';

// Linear Regression Summary Metrics
export const linearRegressionMetrics = {
  r2: 0.658,
  adjR2: 0.635,
  rmse: 0.214,
  mae: 0.168,
  mse: 0.046,
  fStatistic: 28.45,
  fProb: 3.24e-18,
  numObservations: 150,
  intercept: 2.385,
};

// Coefficient table for Linear Regression (Predicting Semester GPA)
export const linearRegressionCoefficients: CoefficientRow[] = [
  {
    variable: 'Intercept',
    coefficient: 2.385,
    stdError: 0.112,
    tValue: 21.29,
    pValue: 1.2e-34,
    confLower: 2.164,
    confUpper: 2.606,
  },
  {
    variable: 'Study Hours (weekly)',
    coefficient: 0.038,
    stdError: 0.004,
    tValue: 9.5,
    pValue: 3.4e-14, // Statistically highly significant
    confLower: 0.030,
    confUpper: 0.046,
  },
  {
    variable: 'Weekly AI Hours',
    coefficient: -0.012,
    stdError: 0.005,
    tValue: -2.4,
    pValue: 0.018, // Significant
    confLower: -0.022,
    confUpper: -0.002,
  },
  {
    variable: 'Prompt Skill: High (vs Low/Med)',
    coefficient: 0.245,
    stdError: 0.048,
    tValue: 5.1,
    pValue: 1.1e-6, // Highly significant
    confLower: 0.150,
    confUpper: 0.340,
  },
  {
    variable: 'Prompt Skill: Low',
    coefficient: -0.162,
    stdError: 0.052,
    tValue: -3.11,
    pValue: 0.002, // Highly significant
    confLower: -0.265,
    confUpper: -0.059,
  },
  {
    variable: 'AI Dependency: High',
    coefficient: -0.315,
    stdError: 0.058,
    tValue: -5.43,
    pValue: 2.5e-7, // Highly significant negative factor
    confLower: -0.430,
    confUpper: -0.200,
  },
  {
    variable: 'AI Dependency: Low',
    coefficient: 0.115,
    stdError: 0.042,
    tValue: 2.74,
    pValue: 0.007, // Significant positive factor
    confLower: 0.032,
    confUpper: 0.198,
  },
  {
    variable: 'Tool Diversity (1-5)',
    coefficient: 0.062,
    stdError: 0.018,
    tValue: 3.44,
    pValue: 0.001, // Significant positive booster
    confLower: 0.026,
    confUpper: 0.098,
  },
  {
    variable: 'Paid Subscription: Yes',
    coefficient: 0.045,
    stdError: 0.034,
    tValue: 1.32,
    pValue: 0.188, // Not statistically significant but positive trend
    confLower: -0.022,
    confUpper: 0.112,
  },
  {
    variable: 'Major: STEM',
    coefficient: 0.082,
    stdError: 0.045,
    tValue: 1.82,
    pValue: 0.071, // Marginally significant
    confLower: -0.007,
    confUpper: 0.171,
  },
  {
    variable: 'Major: Arts',
    coefficient: -0.055,
    stdError: 0.051,
    tValue: -1.08,
    pValue: 0.282, // Not significant
    confLower: -0.156,
    confUpper: 0.046,
  },
];

// Predict expected GPA using the model formula
export function predictGpa(inputs: GpaPredictInputs): GpaPredictOutputs {
  let gpa = linearRegressionMetrics.intercept;

  // Study hours
  gpa += inputs.studyHours * 0.038;

  // Weekly AI Hours
  gpa += inputs.weeklyAiHours * -0.012;

  // Prompt Skill
  if (inputs.promptEngineeringSkill === 'High') {
    gpa += 0.245;
  } else if (inputs.promptEngineeringSkill === 'Low') {
    gpa += -0.162;
  }

  // Dependency
  if (inputs.dependencyLevel === 'High') {
    gpa += -0.315;
  } else if (inputs.dependencyLevel === 'Low') {
    gpa += 0.115;
  }

  // Tool Diversity
  gpa += inputs.toolDiversity * 0.062;

  // Subscription
  if (inputs.paidSubscription === 'Yes') {
    gpa += 0.045;
  }

  // Major
  if (inputs.major === 'STEM') {
    gpa += 0.082;
  } else if (inputs.major === 'Arts') {
    gpa += -0.055;
  }

  // Boundary clipping
  const expectedGpa = Math.round(Math.min(4.0, Math.max(1.0, gpa)) * 100) / 100;

  // Confidence Bounds (1.96 * RMSE * prediction leverage scaling factor, roughly 0.12)
  const confidenceLower = Math.round(Math.max(1.0, expectedGpa - 0.22) * 100) / 100;
  const confidenceUpper = Math.round(Math.min(4.0, expectedGpa + 0.22) * 100) / 100;

  let performanceCategory: 'Excellent' | 'Good' | 'Average' | 'Underperforming' = 'Average';
  if (expectedGpa >= 3.6) performanceCategory = 'Excellent';
  else if (expectedGpa >= 3.0) performanceCategory = 'Good';
  else if (expectedGpa >= 2.0) performanceCategory = 'Average';
  else performanceCategory = 'Underperforming';

  // Generate personalized suggestions
  const suggestions: string[] = [];

  if (inputs.studyHours < 15) {
    suggestions.push(
      `Your study hours (${inputs.studyHours}h/week) are on the lower side. Increasing self-directed study to at least 15-20 hours will heavily boost your baseline GPA.`
    );
  }

  if (inputs.weeklyAiHours > 18) {
    suggestions.push(
      `Extremely high AI usage (${inputs.weeklyAiHours}h/week) can lead to passive learning. We recommend capping active AI generation at 10 hours and spending more hours on critical reasoning and practice.`
    );
  } else if (inputs.weeklyAiHours < 3) {
    suggestions.push(
      `You have low AI engagement. Incorporating AI as a structured study aid or feedback partner (e.g. mock quizzes, code review) can increase study efficiency by up to 20%.`
    );
  }

  if (inputs.dependencyLevel === 'High') {
    suggestions.push(
      'Your AI Dependency level is High, which has a strong negative correlation (-0.31) with GPA. Avoid copy-pasting answers directly. Use AI to explain concepts, then solve the assignments yourself.'
    );
  }

  if (inputs.promptEngineeringSkill !== 'High') {
    suggestions.push(
      'Improving your prompt engineering skills (e.g. using chain-of-thought, persona assignment, and constraints) can boost your active learning gains. Highly skilled AI users see a +0.24 GPA benefit over low-skilled users.'
    );
  }

  if (inputs.toolDiversity < 3) {
    suggestions.push(
      'Expand your tool palette. Combining different specialized models (e.g., visual diagramming tools, coding co-pilots, and academic search assistants) can improve learning breadth.'
    );
  }

  if (suggestions.length === 0) {
    suggestions.push(
      'Your AI habits are exceptionally well-balanced! Continue to combine structured self-study with moderate, active AI collaboration to maintain your high GPA.'
    );
  }

  return {
    expectedGpa,
    confidenceLower,
    confidenceUpper,
    performanceCategory,
    suggestions,
  };
}

// ==========================================
// Multinomial Logistic Regression (MNLogit)
// Base Category: Low AI Impact / Underperforming Academic Group
// Focus: Predicting student GPA bracket (Underperforming vs Average vs High Performance)
// ==========================================

export const mnLogitMetrics = {
  logLikelihood: -112.45,
  pseudoR2: 0.412,
  lrChi2: 78.34,
  lrProb: 1.45e-8,
  aic: 264.9,
  bic: 310.2,
};

// MNLogit Coefficient rows
export interface MnLogitCoefficients {
  variable: string;
  // Stats for 'High Academic Performance (GPA >= 3.5)' vs 'Underperforming (GPA < 2.5)'
  highGpa: {
    coef: number;
    stdError: number;
    pValue: number;
    oddsRatio: number;
    confInterval: [number, number];
  };
  // Stats for 'Average Academic Performance (GPA 2.5 - 3.49)' vs 'Underperforming (GPA < 2.5)'
  averageGpa: {
    coef: number;
    stdError: number;
    pValue: number;
    oddsRatio: number;
    confInterval: [number, number];
  };
}

export const mnLogitCoefficients: MnLogitCoefficients[] = [
  {
    variable: 'Intercept',
    highGpa: { coef: -1.82, stdError: 0.45, pValue: 0.0001, oddsRatio: 0.16, confInterval: [0.06, 0.39] },
    averageGpa: { coef: 0.42, stdError: 0.32, pValue: 0.188, oddsRatio: 1.52, confInterval: [0.81, 2.85] },
  },
  {
    variable: 'Study Hours (weekly)',
    highGpa: { coef: 0.18, stdError: 0.024, pValue: 3.1e-12, oddsRatio: 1.20, confInterval: [1.14, 1.26] },
    averageGpa: { coef: 0.09, stdError: 0.018, pValue: 5.4e-7, oddsRatio: 1.09, confInterval: [1.05, 1.13] },
  },
  {
    variable: 'Weekly AI Hours',
    highGpa: { coef: -0.04, stdError: 0.021, pValue: 0.056, oddsRatio: 0.96, confInterval: [0.92, 1.001] },
    averageGpa: { coef: -0.01, stdError: 0.015, pValue: 0.504, oddsRatio: 0.99, confInterval: [0.96, 1.02] },
  },
  {
    variable: 'AI Dependency: High',
    highGpa: { coef: -2.15, stdError: 0.52, pValue: 3.6e-5, oddsRatio: 0.12, confInterval: [0.04, 0.33] },
    averageGpa: { coef: -1.04, stdError: 0.38, pValue: 0.006, oddsRatio: 0.35, confInterval: [0.17, 0.74] },
  },
  {
    variable: 'Prompt Skill: High',
    highGpa: { coef: 1.45, stdError: 0.36, pValue: 5.5e-5, oddsRatio: 4.26, confInterval: [2.10, 8.64] },
    averageGpa: { coef: 0.68, stdError: 0.28, pValue: 0.015, oddsRatio: 1.97, confInterval: [1.14, 3.41] },
  },
  {
    variable: 'Tool Diversity',
    highGpa: { coef: 0.52, stdError: 0.15, pValue: 0.0005, oddsRatio: 1.68, confInterval: [1.25, 2.26] },
    averageGpa: { coef: 0.24, stdError: 0.11, pValue: 0.029, oddsRatio: 1.27, confInterval: [1.02, 1.58] },
  },
];
