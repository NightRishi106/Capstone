/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Home,
  LayoutDashboard,
  Database,
  BarChart3,
  Binary,
  Sigma,
  Award,
  Flame,
  Brain,
  Lightbulb,
  Info,
  ChevronRight,
  Menu,
  X,
  Gauge,
  TrendingUp,
} from 'lucide-react';
import { AppTab } from '../types';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

interface SidebarItem {
  id: AppTab;
  label: string;
  icon: React.ReactNode;
}

interface SidebarGroup {
  category: string;
  items: SidebarItem[];
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const groups: SidebarGroup[] = [
    {
      category: 'Core Platform',
      items: [
        { id: 'home', label: 'Welcome Portal', icon: <Home className="w-4 h-4" /> },
        { id: 'dashboard', label: 'Executive Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      ],
    },
    {
      category: 'Data Exploration',
      items: [
        { id: 'dataset', label: 'Dataset Overview', icon: <Database className="w-4 h-4" /> },
        { id: 'eda', label: 'Exploratory EDA', icon: <BarChart3 className="w-4 h-4" /> },
        { id: 'stats', label: 'Statistical Analysis', icon: <Sigma className="w-4 h-4" /> },
      ],
    },
    {
      category: 'Predictive GPA Models',
      items: [
        { id: 'linear-reg', label: 'Linear Regression', icon: <TrendingUp className="w-4 h-4" /> },
        { id: 'gpa-predict', label: 'GPA Calculator', icon: <Award className="w-4 h-4" /> },
        { id: 'mnlogit', label: 'MNLogit Interpretation', icon: <Binary className="w-4 h-4" /> },
      ],
    },
    {
      category: 'Burnout Risk Classifier',
      items: [
        { id: 'binary-logit', label: 'Logistic Regression', icon: <Brain className="w-4 h-4" /> },
        { id: 'burnout-predict', label: 'Burnout Assessor', icon: <Flame className="w-4 h-4" /> },
      ],
    },
    {
      category: 'Outcomes',
      items: [
        { id: 'insights', label: 'Strategic Insights', icon: <Lightbulb className="w-4 h-4" /> },
        { id: 'about', label: 'Project Metadata', icon: <Info className="w-4 h-4" /> },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Sticky Header Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800 text-white z-40 fixed top-0 inset-x-0 h-16 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold font-mono">AI</span>
          </div>
          <span className="text-sm font-semibold tracking-tight">Capstone Analytics</span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-lg border border-gray-700 hover:bg-gray-800 transition"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Background overlay for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        ></div>
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-gray-950 text-gray-300 border-r border-gray-900 flex flex-col z-35 transition-transform duration-300 shrink-0 ${
          isOpen ? 'translate-x-0 pt-16' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Desk top Header */}
        <div className="hidden md:flex items-center gap-2.5 px-6 h-18 border-b border-gray-900/80">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/30">
            <span className="text-white text-sm font-bold font-mono">AI</span>
          </div>
          <div>
            <h1 className="text-xs font-mono font-bold tracking-widest text-white uppercase leading-none mb-1">
              AI ON STUDENTS
            </h1>
            <p className="text-[9px] font-mono text-gray-500 uppercase leading-none">
              Capstone Dashboard
            </p>
          </div>
        </div>

        {/* Navigation Categories and Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-thin">
          {groups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1.5">
              <span className="px-3 text-[10px] font-mono font-bold tracking-widest text-gray-500 uppercase">
                {group.category}
              </span>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium font-sans tracking-wide transition-all relative ${
                        isActive
                          ? 'bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500 font-semibold'
                          : 'hover:bg-gray-900/45 hover:text-white text-gray-400'
                      }`}
                    >
                      {item.icon}
                      <span className="flex-1 text-left truncate">{item.label}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform opacity-40 ${
                          isActive ? 'rotate-90 text-indigo-400 opacity-80' : ''
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User context footer */}
        <div className="p-4 border-t border-gray-900 bg-gray-950 flex flex-col gap-1 text-[10px] font-mono text-gray-500">
          <div>USER: <span className="text-gray-400">eklavyas10@gmail.com</span></div>
          <div>STATUS: <span className="text-emerald-500 font-bold">● COMPILED</span></div>
          <div>VERSION: <span className="text-gray-400">v1.0.0</span></div>
        </div>
      </aside>
    </>
  );
}
