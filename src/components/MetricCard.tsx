/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface MetricCardProps {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
}

export function MetricCard({
  id,
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
}: MetricCardProps) {
  return (
    <motion.div
      id={id}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start justify-between"
    >
      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-gray-400 uppercase tracking-wider truncate mb-1">
          {title}
        </p>
        <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white truncate">
          {value}
        </h3>
        {subtitle && (
          <p className="text-[11px] font-mono text-gray-400 leading-normal mt-1 flex items-center gap-1.5">
            {trend && (
              <span
                className={`font-semibold inline-flex items-center rounded px-1 py-0.2 text-[9px] ${
                  trend === 'up'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                    : trend === 'down'
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                      : 'bg-gray-50 dark:bg-gray-950 text-gray-500'
                }`}
              >
                {trend === 'up' ? '▲' : trend === 'down' ? '▼' : '■'} {trendValue}
              </span>
            )}
            <span className="truncate">{subtitle}</span>
          </p>
        )}
      </div>

      {icon && (
        <div className="ml-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 dark:text-indigo-400 shrink-0">
          {icon}
        </div>
      )}
    </motion.div>
  );
}
