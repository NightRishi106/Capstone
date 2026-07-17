/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { studentDataset, convertToCSV } from '../data/studentDataset';
import { Student } from '../types';
import {
  Search,
  Download,
  Filter,
  ArrowUpDown,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export function DatasetView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMajor, setSelectedMajor] = useState<string>('All');
  const [selectedBurnout, setSelectedBurnout] = useState<string>('All');
  const [sortField, setSortField] = useState<keyof Student>('id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 12;

  // Handles Download
  const handleDownload = () => {
    const csvContent = convertToCSV(studentDataset);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'AI_Impact_Students_Cohort_Dataset.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handles Sorting
  const requestSort = (field: keyof Student) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortField === field && sortDirection === 'asc') {
      direction = 'desc';
    }
    setSortField(field);
    setSortDirection(direction);
  };

  // Filter and Search logic
  const filteredDataset = useMemo(() => {
    return studentDataset.filter((student) => {
      const matchesSearch = student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.major.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.primaryAiUse.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesMajor = selectedMajor === 'All' || student.major === selectedMajor;
      const matchesBurnout = selectedBurnout === 'All' || student.burnoutRisk === selectedBurnout;

      return matchesSearch && matchesMajor && matchesBurnout;
    });
  }, [searchQuery, selectedMajor, selectedBurnout]);

  // Sorting logic
  const sortedDataset = useMemo(() => {
    const sorted = [...filteredDataset];
    sorted.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      // Safe check for string or numeric comparison
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      } else if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });
    return sorted;
  }, [filteredDataset, sortField, sortDirection]);

  // Pagination logic
  const totalPages = Math.ceil(sortedDataset.length / rowsPerPage) || 1;
  const paginatedDataset = useMemo(() => {
    const startIdx = (currentPage - 1) * rowsPerPage;
    return sortedDataset.slice(startIdx, startIdx + rowsPerPage);
  }, [sortedDataset, currentPage]);

  // Adjust page boundary on search/filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedMajor, selectedBurnout]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">Cohort Repository</span>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Dataset Overview</h2>
          <p className="text-gray-400 text-xs sm:text-sm">Inspect, filter, and sort the primary multivariate academic cohort dataset.</p>
        </div>

        <button
          onClick={handleDownload}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow-sm active:scale-95 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" /> Download Full Dataset (.CSV)
        </button>
      </div>

      {/* Database stats summary blocks */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono font-bold text-gray-400 block">Total Sample (N)</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">150</span>
          <span className="text-[9px] font-mono text-emerald-500 mt-1 block">✔ Completed Cohort</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono font-bold text-gray-400 block">Total Covariates</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">13 Features</span>
          <span className="text-[9px] font-mono text-gray-500 mt-1 block">Categorical & Numeric</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono font-bold text-gray-400 block">Missing Values</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">0.00%</span>
          <span className="text-[9px] font-mono text-emerald-500 mt-1 block">✔ Fully Cleaned</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-xl">
          <span className="text-[10px] font-mono font-bold text-gray-400 block">Duplicate Rows</span>
          <span className="text-xl font-bold text-gray-900 dark:text-white mt-1 block">None</span>
          <span className="text-[9px] font-mono text-emerald-500 mt-1 block">✔ De-duplicated</span>
        </div>
        <div className="p-4 border border-gray-100 dark:border-gray-800/80 bg-white dark:bg-zinc-900/40 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono font-bold text-gray-400 block">Target Variables</span>
          <span className="text-xs font-bold text-gray-900 dark:text-white mt-1 block">GPA (OLS) / Burnout (Binary)</span>
          <span className="text-[9px] font-mono text-indigo-400 mt-1 block">Pre-Labeled Targets</span>
        </div>
      </div>

      {/* Filters and Search controls */}
      <div className="p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl flex flex-col md:flex-row md:items-center gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by student ID, major, primary use..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500 font-sans"
          />
        </div>

        {/* Major Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs font-mono text-gray-500">Major:</span>
          <select
            value={selectedMajor}
            onChange={(e) => setSelectedMajor(e.target.value)}
            className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Majors</option>
            <option value="STEM">STEM</option>
            <option value="Humanities">Humanities</option>
            <option value="Business">Business</option>
            <option value="Arts">Arts</option>
          </select>
        </div>

        {/* Burnout Risk Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-500">Burnout:</span>
          <select
            value={selectedBurnout}
            onChange={(e) => setSelectedBurnout(e.target.value)}
            className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Risks</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs font-sans">
            <thead className="bg-gray-50 dark:bg-zinc-900/60 text-gray-400 font-mono text-[10px] uppercase border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('id')}>
                  <div className="flex items-center gap-1">Student ID <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('semesterGpa')}>
                  <div className="flex items-center gap-1">GPA <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('weeklyAiHours')}>
                  <div className="flex items-center gap-1">AI Hours/wk <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('studyHours')}>
                  <div className="flex items-center gap-1">Study Hours/wk <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('dependencyLevel')}>
                  <div className="flex items-center gap-1">AI Dependency <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('promptEngineeringSkill')}>
                  <div className="flex items-center gap-1">Prompt Skill <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition" onClick={() => requestSort('major')}>
                  <div className="flex items-center gap-1">Major <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-indigo-500 transition text-right" onClick={() => requestSort('burnoutRisk')}>
                  <div className="flex items-center justify-end gap-1">Burnout Risk <ArrowUpDown className="w-3 h-3" /></div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-850 text-gray-700 dark:text-gray-300">
              {paginatedDataset.length > 0 ? (
                paginatedDataset.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/20 transition-all font-medium">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900 dark:text-white">{row.id}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded font-mono text-xs ${
                        row.semesterGpa >= 3.5
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold'
                          : row.semesterGpa < 2.5
                            ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                            : 'bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400'
                      }`}>
                        {row.semesterGpa.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono">{row.weeklyAiHours}h</td>
                    <td className="py-3 px-4 font-mono">{row.studyHours}h</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium border ${
                        row.dependencyLevel === 'High'
                          ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-400'
                          : row.dependencyLevel === 'Low'
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400'
                            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50 text-amber-600 dark:text-amber-400'
                      }`}>
                        {row.dependencyLevel}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-mono text-[10px] uppercase font-bold ${
                        row.promptEngineeringSkill === 'High'
                          ? 'text-indigo-500'
                          : row.promptEngineeringSkill === 'Low'
                            ? 'text-gray-400'
                            : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {row.promptEngineeringSkill}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-500 dark:text-gray-400">{row.major}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold font-mono ${
                        row.burnoutRisk === 'High'
                          ? 'bg-rose-500/15 text-rose-500 border border-rose-500/20'
                          : row.burnoutRisk === 'Medium'
                            ? 'bg-amber-500/15 text-amber-500 border border-amber-500/20'
                            : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/20'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          row.burnoutRisk === 'High'
                            ? 'bg-rose-500'
                            : row.burnoutRisk === 'Medium'
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                        }`}></span>
                        {row.burnoutRisk} Risk
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 px-4 text-center text-gray-400 font-mono">
                    <AlertCircle className="w-5 h-5 mx-auto text-gray-500 mb-2" />
                    No students matched the active search filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        {sortedDataset.length > 0 && (
          <div className="py-4 px-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-zinc-950/20 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px]">
            <span className="text-gray-500">
              Showing <span className="font-bold text-gray-900 dark:text-white">{(currentPage - 1) * rowsPerPage + 1}</span> to{' '}
              <span className="font-bold text-gray-900 dark:text-white">{Math.min(currentPage * rowsPerPage, sortedDataset.length)}</span> of{' '}
              <span className="font-bold text-gray-900 dark:text-white">{sortedDataset.length}</span> students
            </span>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
                className="p-1.5 rounded-lg border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/60 text-gray-500 hover:text-gray-800 disabled:opacity-35 disabled:hover:text-gray-500 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-gray-500">Page {currentPage} of {totalPages}</span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
                className="p-1.5 rounded-lg border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/60 text-gray-500 hover:text-gray-800 disabled:opacity-35 disabled:hover:text-gray-500 transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
