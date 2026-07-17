/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { AppTab } from './types';

// Import Views
import { HomeView } from './views/HomeView';
import { DashboardView } from './views/DashboardView';
import { DatasetView } from './views/DatasetView';
import { EdaView } from './views/EdaView';
import { StatsView } from './views/StatsView';
import { LinearRegressionView } from './views/LinearRegressionView';
import { RegressionPredictionView } from './views/RegressionPredictionView';
import { MnLogitView } from './views/MnLogitView';
import { BinaryLogitView } from './views/BinaryLogitView';
import { BurnoutPredictionView } from './views/BurnoutPredictionView';
import { InsightsView } from './views/InsightsView';
import { AboutView } from './views/AboutView';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');

  // Render active view component
  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavigate={setActiveTab} />;
      case 'dashboard':
        return <DashboardView />;
      case 'dataset':
        return <DatasetView />;
      case 'eda':
        return <EdaView />;
      case 'stats':
        return <StatsView />;
      case 'linear-reg':
        return <LinearRegressionView />;
      case 'gpa-predict':
        return <RegressionPredictionView />;
      case 'mnlogit':
        return <MnLogitView />;
      case 'binary-logit':
        return <BinaryLogitView />;
      case 'burnout-predict':
        return <BurnoutPredictionView />;
      case 'insights':
        return <InsightsView />;
      case 'about':
        return <AboutView />;
      default:
        return <HomeView onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50/50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      {/* Sidebar navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container Stage */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-0">
        {/* Top Header */}
        <header className="hidden md:flex h-18 border-b border-gray-100 dark:border-gray-900 bg-white/50 dark:bg-zinc-950/20 backdrop-blur-md items-center justify-between px-8 select-none z-10 sticky top-0">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-gray-400">Capstone Project</span>
            <span className="text-gray-300">/</span>
            <span className="text-indigo-500 font-bold uppercase tracking-wider">{activeTab.replace('-', ' ')}</span>
          </div>

          <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400">
            <span>PRESENTATION MODE</span>
            <span className="text-gray-200">|</span>
            <span>USER: <span className="text-gray-700 dark:text-gray-200 font-semibold">eklavyas10@gmail.com</span></span>
          </div>
        </header>

        {/* View Layout body */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto mt-16 md:mt-0">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
