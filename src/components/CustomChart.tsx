/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point2D } from '../models/burnoutModel';

// ==========================================
// 1. GAUGE CHART (For Burnout Risk)
// ==========================================
interface GaugeChartProps {
  value: number; // 0 to 100
  title?: string;
}

export function GaugeChart({ value, title }: GaugeChartProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  // Needle rotation: from -90 degrees (at 0) to +90 degrees (at 100)
  const angle = (clampedValue / 100) * 180 - 90;

  let color = 'stroke-emerald-500';
  let textClass = 'text-emerald-500';
  if (clampedValue >= 65) {
    color = 'stroke-rose-500';
    textClass = 'text-rose-500';
  } else if (clampedValue >= 30) {
    color = 'stroke-amber-500';
    textClass = 'text-amber-500';
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {title && <span className="text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">{title}</span>}
      <div className="relative w-48 h-28">
        <svg className="w-full h-full" viewBox="0 0 100 55">
          {/* Background Track */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            className="stroke-gray-100 dark:stroke-gray-800"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Main Color Fill (Sectors colored for visual cues) */}
          {/* Low Zone (Green) */}
          <path
            d="M 10 50 A 40 40 0 0 1 34 20"
            fill="none"
            className="stroke-emerald-500/30"
            strokeWidth="8"
          />
          {/* Medium Zone (Amber) */}
          <path
            d="M 34 20 A 40 40 0 0 1 66 20"
            fill="none"
            className="stroke-amber-500/30"
            strokeWidth="8"
          />
          {/* High Zone (Rose) */}
          <path
            d="M 66 20 A 40 40 0 0 1 90 50"
            fill="none"
            className="stroke-rose-500/30"
            strokeWidth="8"
          />

          {/* Active Fill arc (glowing) */}
          <motion.path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            className={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={126} // Arc length roughly 125.6
            initial={{ strokeDashoffset: 126 }}
            animate={{ strokeDashoffset: 126 - (clampedValue / 100) * 126 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />

          {/* Center Pin */}
          <circle cx="50" cy="50" r="4" className="fill-gray-700 dark:fill-gray-300" />

          {/* Rotating Needle */}
          <motion.g
            transform={`rotate(${angle} 50 50)`}
            initial={{ rotate: -90 }}
            animate={{ rotate: angle }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <line
              x1="50"
              y1="50"
              x2="50"
              y2="15"
              className="stroke-gray-700 dark:stroke-gray-300"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>

        {/* Text readout */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold tracking-tight ${textClass}`}>{clampedValue}%</span>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Probability</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. CORRELATION HEATMAP (For Stat analysis)
// ==========================================
interface HeatmapProps {
  data: number[][]; // N x N matrix
  labels: string[];
}

export function CorrelationHeatmap({ data, labels }: HeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<{ r: number; c: number; val: number } | null>(null);

  const getCellColor = (val: number) => {
    // val is between -1 and 1
    if (val > 0) {
      // Shading emerald
      const opacity = Math.round(val * 100);
      if (opacity < 20) return 'bg-emerald-500/10 dark:bg-emerald-500/5 text-gray-800 dark:text-gray-200';
      if (opacity < 40) return 'bg-emerald-500/25 text-gray-900 dark:text-gray-100';
      if (opacity < 60) return 'bg-emerald-500/40 text-gray-900 dark:text-gray-100 font-medium';
      if (opacity < 80) return 'bg-emerald-500/60 text-white font-semibold';
      return 'bg-emerald-500/85 text-white font-bold';
    } else {
      // Shading rose
      const opacity = Math.round(Math.abs(val) * 100);
      if (opacity < 20) return 'bg-rose-500/10 dark:bg-rose-500/5 text-gray-800 dark:text-gray-200';
      if (opacity < 40) return 'bg-rose-500/25 text-gray-900 dark:text-gray-100';
      if (opacity < 60) return 'bg-rose-500/40 text-gray-900 dark:text-gray-100 font-medium';
      if (opacity < 80) return 'bg-rose-500/60 text-white font-semibold';
      return 'bg-rose-500/85 text-white font-bold';
    }
  };

  return (
    <div className="relative flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Pearson Correlation Matrix</h4>
        <div className="flex items-center gap-3 text-[10px] font-mono">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-rose-500/80"></span> Negative (-1.0)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/80"></span> Positive (+1.0)
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[440px] grid grid-cols-5 gap-1.5 pb-2">
          {/* Top Left Empty corner */}
          <div className="h-10"></div>
          {labels.map((lbl, idx) => (
            <div key={idx} className="h-10 flex items-center justify-center text-center px-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase leading-none truncate max-w-[80px]" title={lbl}>
                {lbl}
              </span>
            </div>
          ))}

          {/* Rows */}
          {data.map((row, rIdx) => (
            <React.Fragment key={rIdx}>
              {/* Left Label */}
              <div className="h-14 flex items-center justify-end pr-2 text-right">
                <span className="text-[10px] font-mono text-gray-500 uppercase leading-none max-w-[90px] truncate" title={labels[rIdx]}>
                  {labels[rIdx]}
                </span>
              </div>
              {/* Heat cells */}
              {row.map((val, cIdx) => (
                <div
                  key={cIdx}
                  className={`h-14 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 relative group border border-transparent ${getCellColor(
                    val
                  )} ${
                    hoveredCell?.r === rIdx && hoveredCell?.c === cIdx
                      ? 'scale-[1.03] shadow-md border-gray-400 dark:border-gray-200 z-10'
                      : 'hover:scale-[1.01]'
                  }`}
                  onMouseEnter={() => setHoveredCell({ r: rIdx, c: cIdx, val })}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  <span className="text-xs font-mono">{val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}</span>
                  {val === 1 && <span className="text-[8px] font-mono opacity-60">Identity</span>}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Interactive Tooltip Bar */}
      <div className="h-6 mt-2 flex items-center justify-center border-t border-gray-50 dark:border-gray-800/80 pt-2">
        <AnimatePresence>
          {hoveredCell ? (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-mono text-gray-600 dark:text-gray-400"
            >
              Correlation between <span className="font-semibold text-gray-900 dark:text-white">{labels[hoveredCell.r]}</span> &{' '}
              <span className="font-semibold text-gray-900 dark:text-white">{labels[hoveredCell.c]}</span> ={' '}
              <span className={`font-bold ${hoveredCell.val > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {hoveredCell.val.toFixed(3)}
              </span>
            </motion.p>
          ) : (
            <span className="text-[10px] font-mono text-gray-400">Hover over any matrix cell to analyze correlation details</span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ==========================================
// 3. BAR CHART / HISTOGRAM / COUNTPLOT
// ==========================================
interface BarChartProps {
  data: { label: string; value: number; count?: number; secondary?: number }[];
  title?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  colorType?: 'emerald' | 'indigo' | 'amber' | 'mixed';
  height?: number;
}

export function BarChart({
  data,
  title,
  xAxisLabel,
  yAxisLabel,
  colorType = 'indigo',
  height = 200,
}: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const chartHeight = height - 40; // reserve space for axis labels

  const getColor = (idx: number) => {
    if (colorType === 'emerald') return 'fill-emerald-500 dark:fill-emerald-400';
    if (colorType === 'amber') return 'fill-amber-500 dark:fill-amber-400';
    if (colorType === 'mixed') {
      const colors = [
        'fill-indigo-500',
        'fill-emerald-500',
        'fill-amber-500',
        'fill-sky-500',
        'fill-rose-500',
        'fill-violet-500',
      ];
      return colors[idx % colors.length];
    }
    return 'fill-indigo-500 dark:fill-indigo-400';
  };

  return (
    <div className="flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl">
      {title && <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">{title}</h4>}
      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full" viewBox={`0 0 500 ${height}`} preserveAspectRatio="none">
          {/* Y Axis Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((ratio, gridIdx) => {
            const y = 20 + (1 - ratio) * chartHeight;
            const gridVal = Math.round(ratio * maxVal * 10) / 10;
            return (
              <g key={gridIdx} className="opacity-40">
                <line
                  x1="45"
                  y1={y}
                  x2="480"
                  y2={y}
                  className="stroke-gray-100 dark:stroke-gray-800/60"
                  strokeWidth="1"
                  strokeDasharray="4"
                />
                <text x="35" y={y + 3} className="text-[10px] font-mono fill-gray-400 text-right" textAnchor="end">
                  {gridVal}
                </text>
              </g>
            );
          })}

          {/* Draw bars */}
          {data.map((item, idx) => {
            const barWidth = Math.floor(410 / data.length) - 8;
            const barHeight = (item.value / maxVal) * chartHeight;
            const x = 50 + idx * Math.floor(410 / data.length) + 4;
            const y = 20 + chartHeight - barHeight;

            return (
              <g key={idx}>
                <motion.rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(2, barHeight)}
                  rx="4"
                  className={`${getColor(idx)} transition-all duration-200 cursor-pointer ${
                    hoveredIdx === idx ? 'opacity-90 stroke-gray-600 dark:stroke-gray-300' : 'opacity-80'
                  }`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  initial={{ height: 0, y: 20 + chartHeight }}
                  animate={{ height: Math.max(2, barHeight), y }}
                  transition={{ duration: 0.6, delay: idx * 0.02, ease: 'easeOut' }}
                />

                {/* X Axis labels */}
                <text
                  x={x + barWidth / 2}
                  y={20 + chartHeight + 15}
                  className="text-[9px] font-mono fill-gray-400"
                  textAnchor="middle"
                  transform={data.length > 7 ? `rotate(-20, ${x + barWidth / 2}, ${20 + chartHeight + 15})` : ''}
                >
                  {item.label.length > 12 ? `${item.label.substring(0, 10)}..` : item.label}
                </text>
              </g>
            );
          })}

          {/* X Axis line */}
          <line x1="45" y1={20 + chartHeight} x2="485" y2={20 + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
        </svg>

        {/* Floating HTML tooltip */}
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bg-gray-900 text-white p-2.5 rounded-lg text-xs shadow-xl pointer-events-none border border-gray-800 font-mono z-30"
              style={{
                left: `${Math.min(380, Math.max(20, 50 + hoveredIdx * Math.floor(410 / data.length)))}px`,
                top: `${Math.max(5, 20 + chartHeight - (data[hoveredIdx].value / maxVal) * chartHeight - 55)}px`,
              }}
            >
              <div className="font-semibold text-gray-300 mb-0.5">{data[hoveredIdx].label}</div>
              <div>Value: <span className="text-emerald-400 font-bold">{data[hoveredIdx].value}</span></div>
              {data[hoveredIdx].count !== undefined && (
                <div>N: <span className="text-indigo-300">{data[hoveredIdx].count} students</span></div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-2.5 text-[10px] font-mono text-gray-400 px-4">
        <span>{xAxisLabel || 'Categories'}</span>
        <span>{yAxisLabel || 'Values'}</span>
      </div>
    </div>
  );
}

// ==========================================
// 4. SCATTER PLOT (With Regression Fit Line)
// ==========================================
interface ScatterPlotProps {
  data: { x: number; y: number; label: string; details?: string }[];
  title?: string;
  xAxisLabel: string;
  yAxisLabel: string;
  xRange?: [number, number];
  yRange?: [number, number];
  slope?: number;
  intercept?: number;
}

export function ScatterPlot({
  data,
  title,
  xAxisLabel,
  yAxisLabel,
  xRange,
  yRange,
  slope,
  intercept,
}: ScatterPlotProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Compute ranges dynamically if not specified
  const xs = data.map((d) => d.x);
  const ys = data.map((d) => d.y);
  const minX = xRange ? xRange[0] : Math.min(...xs, 0);
  const maxX = xRange ? xRange[1] : Math.max(...xs, 1) * 1.05;
  const minY = yRange ? yRange[0] : Math.min(...ys, 0);
  const maxY = yRange ? yRange[1] : Math.max(...ys, 1) * 1.05;

  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const scaleX = (x: number) => paddingLeft + ((x - minX) / (maxX - minX)) * chartWidth;
  const scaleY = (y: number) => paddingTop + chartHeight - ((y - minY) / (maxY - minY)) * chartHeight;

  // Fit Line formula
  const fitLinePoints = () => {
    if (slope === undefined || intercept === undefined) return null;
    const x1 = minX;
    const y1 = slope * x1 + intercept;
    const x2 = maxX * 0.95;
    const y2 = slope * x2 + intercept;

    return {
      x1: scaleX(x1),
      y1: scaleY(y1),
      x2: scaleX(x2),
      y2: scaleY(y2),
    };
  };

  const lineCoords = fitLinePoints();

  return (
    <div className="flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl relative">
      {title && <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">{title}</h4>}
      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full animate-fade-in" viewBox={`0 0 ${width} ${height}`}>
          {/* Y Axis Grid */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((ratio, idx) => {
            const val = minY + ratio * (maxY - minY);
            const y = scaleY(val);
            return (
              <g key={idx} className="opacity-40">
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={paddingLeft - 8} y={y + 3} className="text-[9px] font-mono fill-gray-400" textAnchor="end">
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* X Axis Grid */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((ratio, idx) => {
            const val = minX + ratio * (maxX - minX);
            const x = scaleX(val);
            return (
              <g key={idx} className="opacity-40">
                <line x1={x} y1={paddingTop} x2={x} y2={paddingTop + chartHeight} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={x} y={paddingTop + chartHeight + 12} className="text-[9px] font-mono fill-gray-400" textAnchor="middle">
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Regression Fit Line */}
          {lineCoords && (
            <g>
              <line
                x1={lineCoords.x1}
                y1={lineCoords.y1}
                x2={lineCoords.x2}
                y2={lineCoords.y2}
                className="stroke-rose-500/80 dark:stroke-rose-400/80"
                strokeWidth="2"
                strokeDasharray="4"
              />
              <text
                x={lineCoords.x2 - 15}
                y={lineCoords.y2 - 8}
                className="text-[9px] font-mono fill-rose-500 dark:fill-rose-400"
                textAnchor="end"
              >
                Fit Line (OLS)
              </text>
            </g>
          )}

          {/* Plot Scatter Dots */}
          {data.map((item, idx) => {
            const cx = scaleX(item.x);
            const cy = scaleY(item.y);

            // Bounds check
            if (cx < paddingLeft || cx > width - paddingRight || cy < paddingTop || cy > paddingTop + chartHeight) return null;

            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={hoveredIdx === idx ? 7 : 4}
                className={`transition-all duration-150 cursor-pointer ${
                  hoveredIdx === idx
                    ? 'fill-indigo-500 stroke-white stroke-2 shadow-lg'
                    : 'fill-indigo-500/60 hover:fill-indigo-500'
                }`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}

          {/* Axis borders */}
          <line
            x1={paddingLeft}
            y1={paddingTop + chartHeight}
            x2={width - paddingRight}
            y2={paddingTop + chartHeight}
            className="stroke-gray-200 dark:stroke-gray-800"
            strokeWidth="1"
          />
          <line
            x1={paddingLeft}
            y1={paddingTop}
            x2={paddingLeft}
            y2={paddingTop + chartHeight}
            className="stroke-gray-200 dark:stroke-gray-800"
            strokeWidth="1"
          />
        </svg>

        {/* Floating Tooltip HTML */}
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bg-gray-900 text-white p-2.5 rounded-lg text-xs shadow-xl pointer-events-none border border-gray-800 font-mono z-30"
              style={{
                left: `${Math.min(320, scaleX(data[hoveredIdx].x) - 50)}px`,
                top: `${Math.max(5, scaleY(data[hoveredIdx].y) - 80)}px`,
              }}
            >
              <div className="font-semibold text-emerald-400">{data[hoveredIdx].label}</div>
              <div className="text-[10px] text-gray-300">
                {xAxisLabel}: <span className="text-white font-bold">{data[hoveredIdx].x.toFixed(1)}</span>
              </div>
              <div className="text-[10px] text-gray-300">
                {yAxisLabel}: <span className="text-white font-bold">{data[hoveredIdx].y.toFixed(2)}</span>
              </div>
              {data[hoveredIdx].details && (
                <div className="text-[9px] text-indigo-200 mt-1 border-t border-gray-800 pt-1 leading-normal">
                  {data[hoveredIdx].details}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-1 text-[10px] font-mono text-gray-400 px-4">
        <span>X: {xAxisLabel} (Range: {minX}-{maxX.toFixed(0)})</span>
        <span>Y: {yAxisLabel} (Range: {minY}-{maxY.toFixed(1)})</span>
      </div>
    </div>
  );
}

// ==========================================
// 5. BOX AND WHISKER PLOT
// ==========================================
interface BoxPlotProps {
  data: {
    category: string;
    min: number;
    q1: number;
    median: number;
    q3: number;
    max: number;
    count: number;
  }[];
  title?: string;
  yLabel?: string;
}

export function BoxPlot({ data, title, yLabel }: BoxPlotProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 500;
  const height = 220;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Let's bind Y between 1.0 and 4.2 (ideal for student GPA range)
  const minY = 1.0;
  const maxY = 4.2;

  const scaleY = (y: number) => paddingTop + chartHeight - ((y - minY) / (maxY - minY)) * chartHeight;

  return (
    <div className="flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl relative">
      {title && <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">{title}</h4>}
      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
          {/* Y Axis Grid */}
          {[1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map((val, idx) => {
            const y = scaleY(val);
            return (
              <g key={idx} className="opacity-40">
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={paddingLeft - 8} y={y + 3} className="text-[9px] font-mono fill-gray-400" textAnchor="end">
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Plot boxes */}
          {data.map((item, idx) => {
            const boxSpacing = chartWidth / data.length;
            const xCenter = paddingLeft + idx * boxSpacing + boxSpacing / 2;
            const boxWidth = Math.min(50, boxSpacing * 0.6);

            const yMin = scaleY(item.min);
            const yQ1 = scaleY(item.q1);
            const yMedian = scaleY(item.median);
            const yQ3 = scaleY(item.q3);
            const yMax = scaleY(item.max);

            return (
              <g key={idx} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(idx)} onMouseLeave={() => setHoveredIdx(null)}>
                {/* Outlier limits (Whiskers T-bars) */}
                <line x1={xCenter - 8} y1={yMin} x2={xCenter + 8} y2={yMin} className="stroke-gray-500 dark:stroke-gray-400" strokeWidth="1.5" />
                <line x1={xCenter - 8} y1={yMax} x2={xCenter + 8} y2={yMax} className="stroke-gray-500 dark:stroke-gray-400" strokeWidth="1.5" />

                {/* Vertical whisker line connecting Min -> Q1 and Max -> Q3 */}
                <line x1={xCenter} y1={yMin} x2={xCenter} y2={yQ1} className="stroke-gray-500 dark:stroke-gray-400" strokeWidth="1.5" strokeDasharray="2" />
                <line x1={xCenter} y1={yMax} x2={xCenter} y2={yQ3} className="stroke-gray-500 dark:stroke-gray-400" strokeWidth="1.5" strokeDasharray="2" />

                {/* Box (Q1 -> Q3) */}
                <motion.rect
                  x={xCenter - boxWidth / 2}
                  y={yQ3}
                  width={boxWidth}
                  height={yQ1 - yQ3}
                  rx="3"
                  className={`fill-indigo-500/20 stroke-indigo-500 transition-all duration-200 ${
                    hoveredIdx === idx ? 'stroke-2 fill-indigo-500/35' : 'stroke-[1.5]'
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                />

                {/* Median line inside box */}
                <line x1={xCenter - boxWidth / 2} y1={yMedian} x2={xCenter + boxWidth / 2} y2={yMedian} className="stroke-indigo-600 dark:stroke-indigo-300" strokeWidth="2.5" />

                {/* Categorical labels */}
                <text x={xCenter} y={paddingTop + chartHeight + 15} className="text-[10px] font-mono fill-gray-500" textAnchor="middle">
                  {item.category}
                </text>
              </g>
            );
          })}

          {/* Border */}
          <line x1={paddingLeft} y1={paddingTop + chartHeight} x2={width - paddingRight} y2={paddingTop + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
        </svg>

        {/* Floating Tooltip */}
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bg-gray-900 text-white p-3 rounded-xl text-xs shadow-2xl pointer-events-none border border-gray-800 font-mono z-30 min-w-[150px]"
              style={{
                left: `${Math.min(300, paddingLeft + hoveredIdx * (chartWidth / data.length) + 10)}px`,
                top: `${Math.max(10, scaleY(data[hoveredIdx].median) - 100)}px`,
              }}
            >
              <div className="font-semibold text-emerald-400 border-b border-gray-800 pb-1 mb-1.5">{data[hoveredIdx].category}</div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
                <span className="text-gray-400">Max:</span><span className="text-white font-bold text-right">{data[hoveredIdx].max.toFixed(2)}</span>
                <span className="text-gray-400">Q3 (75%):</span><span className="text-white font-bold text-right">{data[hoveredIdx].q3.toFixed(2)}</span>
                <span className="text-gray-400 text-emerald-300">Median:</span><span className="text-emerald-300 font-bold text-right">{data[hoveredIdx].median.toFixed(2)}</span>
                <span className="text-gray-400">Q1 (25%):</span><span className="text-white font-bold text-right">{data[hoveredIdx].q1.toFixed(2)}</span>
                <span className="text-gray-400">Min:</span><span className="text-white font-bold text-right">{data[hoveredIdx].min.toFixed(2)}</span>
              </div>
              <div className="text-[9px] text-indigo-200 mt-1.5 pt-1 border-t border-gray-800">
                N: {data[hoveredIdx].count} students
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="flex justify-between mt-1 text-[10px] font-mono text-gray-400 px-4">
        <span>Groups ({yLabel || 'Category'})</span>
        <span>Y: Semester GPA</span>
      </div>
    </div>
  );
}

// ==========================================
// 6. ROC / PRECISION-RECALL CURVE
// ==========================================
interface RocPrCurveProps {
  data: Point2D[];
  title?: string;
  type: 'roc' | 'pr';
  aucValue?: number;
}

export function RocPrCurve({ data, title, type, aucValue }: RocPrCurveProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const scaleX = (x: number) => paddingLeft + x * chartWidth;
  const scaleY = (y: number) => paddingTop + chartHeight - y * chartHeight;

  // Draw smooth polyline points
  const pointsStr = data.map((p) => `${scaleX(p.x)},${scaleY(p.y)}`).join(' ');

  return (
    <div className="flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl relative">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{title || (type === 'roc' ? 'ROC Curve' : 'Precision-Recall Curve')}</h4>
        {aucValue !== undefined && (
          <span className="text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded">
            {type === 'roc' ? 'AUC-ROC' : 'AUC-PR'}: {aucValue.toFixed(3)}
          </span>
        )}
      </div>

      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
          {/* Grid lines */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v, idx) => {
            const y = scaleY(v);
            const x = scaleX(v);
            return (
              <g key={idx} className="opacity-30">
                {/* Y grid */}
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={paddingLeft - 8} y={y + 3} className="text-[9px] font-mono fill-gray-400" textAnchor="end">
                  {v.toFixed(1)}
                </text>

                {/* X grid */}
                <line x1={x} y1={paddingTop} x2={x} y2={paddingTop + chartHeight} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={x} y={paddingTop + chartHeight + 12} className="text-[9px] font-mono fill-gray-400" textAnchor="middle">
                  {v.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Diagonal Reference Line (ROC) or Horizontal Line (PR) */}
          {type === 'roc' ? (
            <line
              x1={scaleX(0)}
              y1={scaleY(0)}
              x2={scaleX(1)}
              y2={scaleY(1)}
              className="stroke-gray-300 dark:stroke-gray-700/80"
              strokeWidth="1.5"
              strokeDasharray="4"
            />
          ) : (
            // Average random PR line is around ratio of positives (0.33)
            <line
              x1={scaleX(0)}
              y1={scaleY(0.32)}
              x2={scaleX(1)}
              y2={scaleY(0.32)}
              className="stroke-gray-300 dark:stroke-gray-700/80"
              strokeWidth="1.5"
              strokeDasharray="4"
            />
          )}

          {/* Path curve */}
          <polyline points={pointsStr} fill="none" className="stroke-indigo-500" strokeWidth="2.5" />

          {/* Interactive Dots on curve */}
          {data.map((p, idx) => {
            const cx = scaleX(p.x);
            const cy = scaleY(p.y);

            // Pulse cutoff threshold (typically index around 4 or middle of data)
            const isCutoff = (type === 'roc' && idx === 4) || (type === 'pr' && idx === 4);

            return (
              <g key={idx}>
                {isCutoff && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    className="fill-indigo-500/20 animate-ping"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={hoveredIdx === idx ? 7 : isCutoff ? 5 : 3}
                  className={`transition-all duration-150 cursor-pointer ${
                    isCutoff
                      ? 'fill-indigo-500 stroke-white stroke-2'
                      : hoveredIdx === idx
                        ? 'fill-emerald-500 stroke-white stroke-2'
                        : 'fill-indigo-400 hover:fill-indigo-500'
                  }`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              </g>
            );
          })}

          {/* Axis border */}
          <line x1={paddingLeft} y1={paddingTop + chartHeight} x2={width - paddingRight} y2={paddingTop + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
          <line x1={paddingLeft} y1={paddingTop} x2={paddingLeft} y2={paddingTop + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
        </svg>

        {/* Floating Tooltip */}
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bg-gray-900 text-white p-2.5 rounded-lg text-xs shadow-xl pointer-events-none border border-gray-800 font-mono z-30"
              style={{
                left: `${Math.min(300, scaleX(data[hoveredIdx].x) - 40)}px`,
                top: `${Math.max(5, scaleY(data[hoveredIdx].y) - 75)}px`,
              }}
            >
              {data[hoveredIdx].label && <div className="font-semibold text-emerald-400 mb-0.5">{data[hoveredIdx].label}</div>}
              <div className="grid grid-cols-2 gap-x-2 text-[10px]">
                <span>{type === 'roc' ? 'FPR (1-Spec):' : 'Recall (TPR):'}</span>
                <span className="text-white font-bold">{data[hoveredIdx].x.toFixed(3)}</span>
                <span>{type === 'roc' ? 'TPR (Sens):' : 'Precision:'}</span>
                <span className="text-white font-bold">{data[hoveredIdx].y.toFixed(3)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-1 text-[10px] font-mono text-gray-400 px-4">
        <span>{type === 'roc' ? 'False Positive Rate (FPR)' : 'Recall'}</span>
        <span>{type === 'roc' ? 'True Positive Rate (TPR)' : 'Precision'}</span>
      </div>
    </div>
  );
}

// ==========================================
// 7. INTERACTIVE THRESHOLD SLIDER CHART
// ==========================================
interface ThresholdChartProps {
  data: {
    threshold: number;
    accuracy: number;
    precision: number;
    recall: number;
    f1: number;
  }[];
  activeThreshold: number;
  onChangeThreshold: (val: number) => void;
}

export function ThresholdChart({ data, activeThreshold, onChangeThreshold }: ThresholdChartProps) {
  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const scaleX = (x: number) => paddingLeft + ((x - 0.1) / (0.9 - 0.1)) * chartWidth;
  const scaleY = (y: number) => paddingTop + chartHeight - y * chartHeight;

  // Points mapping for drawing curves
  const accPointsStr = data.map((d) => `${scaleX(d.threshold)},${scaleY(d.accuracy)}`).join(' ');
  const precPointsStr = data.map((d) => `${scaleX(d.threshold)},${scaleY(d.precision)}`).join(' ');
  const recPointsStr = data.map((d) => `${scaleX(d.threshold)},${scaleY(d.recall)}`).join(' ');
  const f1PointsStr = data.map((d) => `${scaleX(d.threshold)},${scaleY(d.f1)}`).join(' ');

  // Coordinates of the active slider
  const sliderX = scaleX(activeThreshold);

  return (
    <div className="flex flex-col w-full p-4 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900/40 rounded-2xl relative">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Cutoff Decision Boundaries</h4>
        <div className="flex items-center gap-2.5 text-[9px] font-mono">
          <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-emerald-500"></span> Acc</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-blue-500"></span> Prec</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-rose-500"></span> Recall</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-amber-500"></span> F1</span>
        </div>
      </div>

      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
          {/* Y Axis Grid */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v, idx) => {
            const y = scaleY(v);
            return (
              <g key={idx} className="opacity-30">
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={paddingLeft - 8} y={y + 3} className="text-[9px] font-mono fill-gray-400" textAnchor="end">
                  {v.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* X Axis Grid */}
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((v, idx) => {
            const x = scaleX(v);
            return (
              <g key={idx} className="opacity-30">
                <line x1={x} y1={paddingTop} x2={x} y2={paddingTop + chartHeight} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="3" />
                <text x={x} y={paddingTop + chartHeight + 12} className="text-[9px] font-mono fill-gray-400" textAnchor="middle">
                  {v.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Curves */}
          <polyline points={accPointsStr} fill="none" className="stroke-emerald-500" strokeWidth="2" />
          <polyline points={precPointsStr} fill="none" className="stroke-blue-500" strokeWidth="2" />
          <polyline points={recPointsStr} fill="none" className="stroke-rose-500" strokeWidth="2" />
          <polyline points={f1PointsStr} fill="none" className="stroke-amber-500" strokeWidth="2" />

          {/* Active Vertical Threshold Line Slider Marker */}
          <line
            x1={sliderX}
            y1={paddingTop}
            x2={sliderX}
            y2={paddingTop + chartHeight}
            className="stroke-indigo-500 dark:stroke-indigo-400"
            strokeWidth="2.5"
            strokeDasharray="2"
          />

          {/* Handle node */}
          <circle
            cx={sliderX}
            cy={paddingTop}
            r="6"
            className="fill-indigo-500 stroke-white stroke-2 cursor-pointer shadow-lg animate-pulse"
          />
          <circle
            cx={sliderX}
            cy={paddingTop + chartHeight}
            r="6"
            className="fill-indigo-500 stroke-white stroke-2 cursor-pointer shadow-lg"
          />

          {/* Axis border */}
          <line x1={paddingLeft} y1={paddingTop + chartHeight} x2={width - paddingRight} y2={paddingTop + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
          <line x1={paddingLeft} y1={paddingTop} x2={paddingLeft} y2={paddingTop + chartHeight} className="stroke-gray-200 dark:stroke-gray-800" strokeWidth="1" />
        </svg>
      </div>

      {/* Threshold Slider Controller */}
      <div className="mt-3 flex flex-col gap-1 px-4">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-gray-500">Adjust Cutoff Threshold:</span>
          <span className="text-indigo-500 font-bold">{activeThreshold.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="0.9"
          step="0.05"
          value={activeThreshold}
          onChange={(e) => onChangeThreshold(parseFloat(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
        <p className="text-[10px] font-mono text-gray-400 leading-normal mt-1 text-center">
          Note: Capstone standard is <span className="text-indigo-400 font-semibold">0.50</span>. Shifting lower increases sensitivity (Recall) but risks false alarms.
        </p>
      </div>
    </div>
  );
}

// ==========================================
// 8. RESIDUAL PLOT (Actual vs Predicted)
// ==========================================
export function ResidualPlot({ actual, predicted }: { actual: number[]; predicted: number[] }) {
  // We can render a scatter of predicted (X) vs Residuals (Actual - Predicted) (Y)
  const residuals = actual.map((act, i) => act - predicted[i]);

  const scatterData = predicted.map((pred, i) => ({
    x: pred,
    y: residuals[i],
    label: `Student ${i + 1}`,
    details: `Actual: ${actual[i].toFixed(2)} | Pred: ${pred.toFixed(2)}`,
  }));

  return (
    <ScatterPlot
      data={scatterData}
      title="Residuals vs Predicted Values"
      xAxisLabel="Fitted / Predicted GPA"
      yAxisLabel="Residual (Error)"
      xRange={[1.5, 4.0]}
      yRange={[-0.6, 0.6]}
      slope={0}
      intercept={0} // Straight line at y=0 representing zero residual error
    />
  );
}
