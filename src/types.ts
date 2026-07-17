/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  weeklyAiHours: number;
  studyHours: number;
  promptEngineeringSkill: 'Low' | 'Medium' | 'High';
  toolDiversity: number; // 1-5
  dependencyLevel: 'Low' | 'Medium' | 'High';
  semesterGpa: number;
  institutionalPolicy: 'No Policy' | 'Permissive' | 'Restrictive';
  primaryAiUse: 'Writing' | 'Coding' | 'Research' | 'Ideation' | 'Study Aid';
  paidSubscription: 'Yes' | 'No';
  yearOfStudy: number; // 1, 2, 3, 4
  major: 'STEM' | 'Humanities' | 'Business' | 'Arts';
  burnoutRisk: 'Low' | 'Medium' | 'High';
}

export type AppTab =
  | 'home'
  | 'dashboard'
  | 'dataset'
  | 'eda'
  | 'stats'
  | 'linear-reg'
  | 'gpa-predict'
  | 'mnlogit'
  | 'binary-logit'
  | 'burnout-predict'
  | 'insights'
  | 'about';

export interface GpaPredictInputs {
  weeklyAiHours: number;
  studyHours: number;
  toolDiversity: number;
  dependencyLevel: 'Low' | 'Medium' | 'High';
  promptEngineeringSkill: 'Low' | 'Medium' | 'High';
  paidSubscription: 'Yes' | 'No';
  yearOfStudy: number;
  major: 'STEM' | 'Humanities' | 'Business' | 'Arts';
}

export interface GpaPredictOutputs {
  expectedGpa: number;
  confidenceLower: number;
  confidenceUpper: number;
  performanceCategory: 'Excellent' | 'Good' | 'Average' | 'Underperforming';
  suggestions: string[];
}

export interface BurnoutPredictInputs {
  weeklyAiHours: number;
  studyHours: number;
  toolDiversity: number;
  dependencyLevel: 'Low' | 'Medium' | 'High';
  promptEngineeringSkill: 'Low' | 'Medium' | 'High';
  semesterGpa: number;
  institutionalPolicy: 'No Policy' | 'Permissive' | 'Restrictive';
  primaryAiUse: 'Writing' | 'Coding' | 'Research' | 'Ideation' | 'Study Aid';
  paidSubscription: 'Yes' | 'No';
  yearOfStudy: number;
  major: 'STEM' | 'Humanities' | 'Business' | 'Arts';
}

export interface BurnoutPredictOutputs {
  burnoutRisk: 'Low' | 'Medium' | 'High';
  probabilityLow: number;
  probabilityMedium: number;
  probabilityHigh: number;
  confidenceScore: number;
  recommendations: string[];
}

export interface CoefficientRow {
  variable: string;
  coefficient: number;
  stdError: number;
  tValue: number;
  pValue: number;
  confLower: number;
  confUpper: number;
  oddsRatio?: number;
}

export interface FeatureImportanceItem {
  feature: string;
  importance: number;
  direction: 'positive' | 'negative' | 'neutral';
  impactExplanation: string;
}
