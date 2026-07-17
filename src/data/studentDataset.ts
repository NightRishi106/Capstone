/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student } from '../types';

// Deterministic pseudo-random number generator based on a seed
function seedRandom(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function generateDataset(): Student[] {
  const students: Student[] = [];
  const majors: Array<'STEM' | 'Humanities' | 'Business' | 'Arts'> = [
    'STEM',
    'Humanities',
    'Business',
    'Arts',
  ];
  const primaryUses: Array<'Writing' | 'Coding' | 'Research' | 'Ideation' | 'Study Aid'> = [
    'Writing',
    'Coding',
    'Research',
    'Ideation',
    'Study Aid',
  ];
  const policies: Array<'No Policy' | 'Permissive' | 'Restrictive'> = [
    'No Policy',
    'Permissive',
    'Restrictive',
  ];

  for (let i = 1; i <= 150; i++) {
    const id = `S${1000 + i}`;
    const rand = seedRandom(id);

    // Primary covariates
    const major = majors[Math.floor(rand() * majors.length)];
    const yearOfStudy = Math.floor(rand() * 4) + 1;
    const paidSubscription = rand() > 0.65 ? 'Yes' : 'No';

    // Tool diversity correlated slightly with subscription and major
    let toolDiversity = Math.floor(rand() * 3) + 1; // 1 to 3
    if (paidSubscription === 'Yes') toolDiversity += 1;
    if (major === 'STEM') toolDiversity += 1;
    toolDiversity = Math.min(5, Math.max(1, toolDiversity));

    // Study Hours (typically 5 to 35 hours per week)
    let studyHours = Math.floor(rand() * 20) + 10; // 10 to 30
    if (major === 'STEM') studyHours += 3;

    // Weekly AI Hours (typically 0 to 30 hours per week)
    let weeklyAiHours = Math.floor(rand() * 15) + 2; // 2 to 17
    if (major === 'STEM') weeklyAiHours += 4;
    if (paidSubscription === 'Yes') weeklyAiHours += 3;

    // Prompt Engineering Skill
    let promptSkill: 'Low' | 'Medium' | 'High' = 'Medium';
    const skillRand = rand();
    if (skillRand < 0.25) promptSkill = 'Low';
    else if (skillRand > 0.70) promptSkill = 'High';

    // Dependency level correlated with weekly AI hours and study hours
    let dependencyLevel: 'Low' | 'Medium' | 'High' = 'Medium';
    const depRand = rand();
    if (weeklyAiHours > 16 && studyHours < 15) {
      dependencyLevel = depRand > 0.2 ? 'High' : 'Medium';
    } else if (weeklyAiHours < 6) {
      dependencyLevel = depRand > 0.2 ? 'Low' : 'Medium';
    } else {
      dependencyLevel = depRand < 0.3 ? 'Low' : depRand > 0.75 ? 'High' : 'Medium';
    }

    // Primary AI use linked to major
    let primaryAiUse = primaryUses[Math.floor(rand() * primaryUses.length)];
    if (major === 'STEM' && rand() < 0.6) {
      primaryAiUse = 'Coding';
    } else if (major === 'Humanities' && rand() < 0.5) {
      primaryAiUse = 'Writing';
    } else if (major === 'Business' && rand() < 0.45) {
      primaryAiUse = 'Research';
    }

    // Institutional policy
    const institutionalPolicy = policies[Math.floor(rand() * policies.length)];

    // GPA calculations based on real mathematical correlations:
    // GPA = BaseGPA + 0.04 * studyHours - 0.02 * AIHours + interaction effects + noise
    let baseGpa = 2.4 + rand() * 0.6; // 2.4 to 3.0 base

    // Study hours positively impacts GPA
    baseGpa += (studyHours - 15) * 0.035;

    // AI hours has a non-linear quadratic impact:
    // Moderate use is highly beneficial (synergy with prompt skills), excessive use is detrimental
    const moderateUsageBonus = weeklyAiHours >= 4 && weeklyAiHours <= 12 ? 0.35 : 0;
    const highUsagePenalty = weeklyAiHours > 18 ? -0.45 : 0;

    baseGpa += moderateUsageBonus;
    baseGpa += highUsagePenalty;

    // Prompt engineering skill boosts GPA
    if (promptSkill === 'High') baseGpa += 0.25;
    if (promptSkill === 'Low') baseGpa -= 0.15;

    // High dependency hurts GPA
    if (dependencyLevel === 'High') baseGpa -= 0.3;
    if (dependencyLevel === 'Low') baseGpa += 0.1;

    // Bound GPA between 1.5 and 4.0
    const semesterGpa = Math.round(Math.min(4.0, Math.max(1.5, baseGpa)) * 100) / 100;

    // Burnout risk is modeled on:
    // Risk increases with high AI usage + high AI dependency + high study hours - prompt skills
    let burnoutScore = (weeklyAiHours * 0.4) + (studyHours * 0.3);
    if (dependencyLevel === 'High') burnoutScore += 5;
    if (dependencyLevel === 'Low') burnoutScore -= 3;
    if (promptSkill === 'High') burnoutScore -= 2;
    if (paidSubscription === 'Yes' && weeklyAiHours > 20) burnoutScore += 2; // high pressure sub

    let burnoutRisk: 'Low' | 'Medium' | 'High' = 'Low';
    if (burnoutScore > 14) {
      burnoutRisk = 'High';
    } else if (burnoutScore > 8) {
      burnoutRisk = 'Medium';
    }

    students.push({
      id,
      weeklyAiHours,
      studyHours,
      promptEngineeringSkill: promptSkill,
      toolDiversity,
      dependencyLevel,
      semesterGpa,
      institutionalPolicy,
      primaryAiUse,
      paidSubscription,
      yearOfStudy,
      major,
      burnoutRisk,
    });
  }

  return students;
}

export const studentDataset = generateDataset();

// Helper to download the dataset as CSV
export function convertToCSV(data: Student[]): string {
  const headers = [
    'Student ID',
    'Weekly AI Hours',
    'Study Hours',
    'Prompt Engineering Skill',
    'Tool Diversity',
    'AI Dependency Level',
    'Semester GPA',
    'Institutional Policy',
    'Primary AI Use',
    'Paid Subscription',
    'Year of Study',
    'Major',
    'Burnout Risk',
  ];

  const csvRows = [headers.join(',')];

  for (const row of data) {
    const values = [
      row.id,
      row.weeklyAiHours,
      row.studyHours,
      row.promptEngineeringSkill,
      row.toolDiversity,
      row.dependencyLevel,
      row.semesterGpa,
      row.institutionalPolicy,
      row.primaryAiUse,
      row.paidSubscription,
      row.yearOfStudy,
      row.major,
      row.burnoutRisk,
    ];
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
}

// Stats summary helper
export interface DatasetSummaryStats {
  totalCount: number;
  averageGpa: number;
  averageStudyHours: number;
  averageAiHours: number;
  averageToolDiversity: number;
  burnoutCounts: { Low: number; Medium: number; High: number };
  majorCounts: { STEM: number; Humanities: number; Business: number; Arts: number };
  dependencyCounts: { Low: number; Medium: number; High: number };
}

export function getSummaryStats(data: Student[]): DatasetSummaryStats {
  const totalCount = data.length;
  if (totalCount === 0) {
    return {
      totalCount: 0,
      averageGpa: 0,
      averageStudyHours: 0,
      averageAiHours: 0,
      averageToolDiversity: 0,
      burnoutCounts: { Low: 0, Medium: 0, High: 0 },
      majorCounts: { STEM: 0, Humanities: 0, Business: 0, Arts: 0 },
      dependencyCounts: { Low: 0, Medium: 0, High: 0 },
    };
  }

  let totalGpa = 0;
  let totalStudyHours = 0;
  let totalAiHours = 0;
  let totalToolDiversity = 0;

  const burnoutCounts = { Low: 0, Medium: 0, High: 0 };
  const majorCounts = { STEM: 0, Humanities: 0, Business: 0, Arts: 0 };
  const dependencyCounts = { Low: 0, Medium: 0, High: 0 };

  for (const student of data) {
    totalGpa += student.semesterGpa;
    totalStudyHours += student.studyHours;
    totalAiHours += student.weeklyAiHours;
    totalToolDiversity += student.toolDiversity;

    burnoutCounts[student.burnoutRisk]++;
    majorCounts[student.major]++;
    dependencyCounts[student.dependencyLevel]++;
  }

  return {
    totalCount,
    averageGpa: parseFloat((totalGpa / totalCount).toFixed(2)),
    averageStudyHours: parseFloat((totalStudyHours / totalCount).toFixed(1)),
    averageAiHours: parseFloat((totalAiHours / totalCount).toFixed(1)),
    averageToolDiversity: parseFloat((totalToolDiversity / totalCount).toFixed(1)),
    burnoutCounts,
    majorCounts,
    dependencyCounts,
  };
}
