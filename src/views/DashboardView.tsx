/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { studentDataset, getSummaryStats, convertToCSV } from '../data/studentDataset';
import { MetricCard } from '../components/MetricCard';
import { BarChart } from '../components/CustomChart';
import {
  Users,
  Award,
  BookOpen,
  Flame,
  MousePointerClick,
  Filter,
  Download,
  FileDown,
  ChevronDown,
} from 'lucide-react';

export function DashboardView() {
  const [selectedMajor, setSelectedMajor] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(true);

  // Dynamic Filtering based on selections
  const filteredData = useMemo(() => {
    return studentDataset.filter((student) => {
      const matchesMajor = selectedMajor === 'All' || student.major === selectedMajor;
      const matchesYear = selectedYear === 'All' || student.yearOfStudy.toString() === selectedYear;
      return matchesMajor && matchesYear;
    });
  }, [selectedMajor, selectedYear]);

  // Recalculate dynamic statistics
  const stats = useMemo(() => {
    return getSummaryStats(filteredData);
  }, [filteredData]);

  // Calculate high burnout percentage
  const highBurnoutPercent = useMemo(() => {
    if (stats.totalCount === 0) return 0;
    return Math.round((stats.burnoutCounts.High / stats.totalCount) * 100);
  }, [stats]);

  // Compile Bar Chart Data: Burnout Distribution
  const burnoutChartData = useMemo(() => {
    return [
      { label: 'Low Risk', value: stats.burnoutCounts.Low, count: stats.burnoutCounts.Low },
      { label: 'Medium Risk', value: stats.burnoutCounts.Medium, count: stats.burnoutCounts.Medium },
      { label: 'High Risk', value: stats.burnoutCounts.High, count: stats.burnoutCounts.High },
    ];
  }, [stats]);

  // Compile Bar Chart Data: GPA by Major Groupings
  const majorGpaChartData = useMemo(() => {
    const majors = ['STEM', 'Humanities', 'Business', 'Arts'];
    return majors.map((major) => {
      const cohort = filteredData.filter((s) => s.major === major);
      const avg = cohort.length > 0
        ? parseFloat((cohort.reduce((sum, s) => sum + s.semesterGpa, 0) / cohort.length).toFixed(2))
        : 0;
      return {
        label: major,
        value: avg,
        count: cohort.length,
      };
    });
  }, [filteredData]);

  // Export Filtered Dataset handler
  const handleExportFiltered = () => {
    const csvContent = convertToCSV(filteredData);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `AI_Impact_Cohort_${selectedMajor}_Year${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Administrative Hub</span>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Executive Dashboard</h2>
          <p className="text-gray-400 text-xs sm:text-sm">Filter student cohorts to analyze live performance indexes and risk summaries.</p>
        </div>

        <button
          onClick={handleExportFiltered}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow-sm active:scale-95 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" /> Export Active Cohort
        </button>
      </div>

      {/* Segment Controllers / Filters */}
      <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-gray-400 font-bold" />
          <span className="text-xs font-mono font-semibold text-gray-500 uppercase">Live Cohort Filters:</span>
        </div>

        {/* Filter by Major */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-mono">Major:</span>
          <select
            value={selectedMajor}
            onChange={(e) => setSelectedMajor(e.target.value)}
            className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs font-semibold rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Majors (STEM, Humanities, Business, Arts)</option>
            <option value="STEM">STEM Only</option>
            <option value="Humanities">Humanities Only</option>
            <option value="Business">Business Only</option>
            <option value="Arts">Arts Only</option>
          </select>
        </div>

        {/* Filter by Year */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-mono">Year:</span>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs font-semibold rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Years of Study (1-4)</option>
            <option value="1">Year 1 (Freshmen)</option>
            <option value="2">Year 2 (Sophomores)</option>
            <option value="3">Year 3 (Juniors)</option>
            <option value="4">Year 4 (Seniors)</option>
          </select>
        </div>
      </div>

      {/* Interactive Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <MetricCard
          id="kpi-cohort-size"
          title="Filtered Size (N)"
          value={stats.totalCount}
          subtitle="Students in active cohort"
          trend="neutral"
          trendValue="Live"
          icon={<Users className="w-5 h-5" />}
        />
        <MetricCard
          id="kpi-average-gpa"
          title="Average GPA"
          value={stats.averageGpa.toFixed(2)}
          subtitle="Out of 4.0 Grade scale"
          trend={stats.averageGpa >= 3.0 ? 'up' : 'down'}
          trendValue={`${stats.averageGpa >= 3.0 ? '+' : ''}${stats.averageGpa.toFixed(1)}`}
          icon={<Award className="w-5 h-5" />}
        />
        <MetricCard
          id="kpi-study-hours"
          title="Study Hours"
          value={`${stats.averageStudyHours}h`}
          subtitle="Avg weekly hours/student"
          trend="up"
          trendValue="Baseline"
          icon={<BookOpen className="w-5 h-5" />}
        />
        <MetricCard
          id="kpi-ai-hours"
          title="Weekly AI Hours"
          value={`${stats.averageAiHours}h`}
          subtitle="Avg weekly hours/student"
          trend="neutral"
          trendValue="Active"
          icon={<Users className="w-5 h-5" />}
        />
        <MetricCard
          id="kpi-burnout-rate"
          title="Burnout Rate"
          value={`${highBurnoutPercent}%`}
          subtitle="Identified at high risk"
          trend={highBurnoutPercent >= 25 ? 'down' : 'up'}
          trendValue={`${highBurnoutPercent}%`}
          icon={<Flame className="w-5 h-5" />}
        />
      </div>

      {/* Interactive charts side-by-side */}
      <div className="grid md:grid-cols-2 gap-6">
        <BarChart
          data={majorGpaChartData}
          title="Academic Benchmark: Average Semester GPA by Major Grouping"
          xAxisLabel="Major Disciplines"
          yAxisLabel="Semester GPA (Mean)"
          colorType="indigo"
        />

        <BarChart
          data={burnoutChartData}
          title="Stress Benchmark: Cohort Distribution by Burnout Risk Tier"
          xAxisLabel="Mental Burnout Category"
          yAxisLabel="Total Students count"
          colorType="mixed"
        />
      </div>

      {/* Expandable Executive Cohort Briefing */}
      <div className="border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl overflow-hidden shadow-sm">
        <button
          onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
          className="w-full flex justify-between items-center p-5 font-semibold text-gray-900 dark:text-white text-sm focus:outline-none bg-gray-50/50 dark:bg-zinc-950/20"
        >
          <span className="flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-500" /> Dynamic Executive Summary Report
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isSummaryExpanded ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isSummaryExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-5 border-t border-gray-50 dark:border-gray-800 text-xs text-gray-500 leading-relaxed font-sans space-y-4"
            >
              <p>
                This dynamically compiled executive briefing outlines patterns for the{' '}
                <span className="font-bold text-gray-900 dark:text-white">
                  {selectedMajor === 'All' ? 'complete' : `${selectedMajor} major`}
                </span>{' '}
                student cohort in{' '}
                <span className="font-bold text-gray-900 dark:text-white">
                  {selectedYear === 'All' ? 'all years' : `Year ${selectedYear}`}
                </span>{' '}
                of study, containing a total sample size of{' '}
                <span className="font-bold text-gray-900 dark:text-white">{stats.totalCount} students</span>.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 border-t border-gray-50 dark:border-gray-800/80 pt-4 text-[11px]">
                <div className="space-y-1">
                  <span className="font-bold text-gray-800 dark:text-gray-200">Academic Standing:</span>
                  <p className="text-gray-400">
                    The average GPA of this filtered group is <span className="font-semibold text-indigo-500">{stats.averageGpa.toFixed(2)}</span>. In OLS terms, study hours and prompt skill level act as highly significant positive multipliers, whereas high dependency causes a massive grade drop.
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-gray-800 dark:text-gray-200">AI Integration:</span>
                  <p className="text-gray-400">
                    The average weekly AI usage is <span className="font-semibold text-indigo-500">{stats.averageAiHours} hours/student</span>. Tool diversity is currently averaging <span className="font-semibold text-indigo-500">{stats.averageToolDiversity} tools</span>, reflecting that advanced cohorts benefit from specialized tool stacks.
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-gray-800 dark:text-gray-200">Burnout Threshold:</span>
                  <p className="text-gray-400">
                    Out of these {stats.totalCount} students, <span className="font-semibold text-rose-500">{stats.burnoutCounts.High} students ({highBurnoutPercent}%)</span> have crossed the high burnout risk threshold. Proactive mid-semester counseling is recommended for this subgroup.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
