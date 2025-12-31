'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  LabelList,
  Tooltip,
} from 'recharts';
import { CategoryScore } from '@/types/assessment';

interface CategoryChartProps {
  categoryScores: CategoryScore[];
  showLabels?: boolean;
  height?: number;
}

function getScoreColor(score: number): string {
  if (score < 40) return '#ef4444'; // red-500
  if (score <= 70) return '#f59e0b'; // amber-500
  return '#22c55e'; // green-500
}

function getScoreColorClass(score: number): string {
  if (score < 40) return 'text-red-600';
  if (score <= 70) return 'text-amber-600';
  return 'text-green-600';
}

interface ChartDataItem {
  name: string;
  fullName: string;
  score: number;
  color: string;
}

export function CategoryChart({
  categoryScores,
  showLabels = true,
  height = 350,
}: CategoryChartProps) {
  const data: ChartDataItem[] = categoryScores.map((cs) => ({
    name: cs.categoryLabel.split(' ')[0], // Short name for chart
    fullName: cs.categoryLabel,
    score: Math.round(cs.normalizedScore),
    color: getScoreColor(cs.normalizedScore),
  }));

  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ payload: ChartDataItem }>;
  }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3">
          <p className="font-medium text-gray-900">{item.fullName}</p>
          <p className={`text-lg font-bold ${getScoreColorClass(item.score)}`}>
            {item.score}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 40, left: 20, bottom: 5 }}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: '#374151', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={100}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
          <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            {showLabels && (
              <LabelList
                dataKey="score"
                position="right"
                formatter={(value) => `${value}%`}
                style={{ fill: '#374151', fontSize: 12, fontWeight: 500 }}
              />
            )}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-sm text-gray-600">Needs Work (&lt;40%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-500" />
          <span className="text-sm text-gray-600">Developing (40-70%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-sm text-gray-600">Strong (&gt;70%)</span>
        </div>
      </div>
    </div>
  );
}

// Compact version for preview
export function CategoryChartCompact({
  categoryScores,
}: {
  categoryScores: CategoryScore[];
}) {
  return (
    <div className="space-y-3">
      {categoryScores.map((cs) => (
        <div key={cs.category} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-gray-700 font-medium truncate max-w-[70%]">
              {cs.categoryLabel}
            </span>
            <span className={`font-semibold ${getScoreColorClass(cs.normalizedScore)}`}>
              {Math.round(cs.normalizedScore)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${cs.normalizedScore}%`,
                backgroundColor: getScoreColor(cs.normalizedScore),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CategoryChart;
