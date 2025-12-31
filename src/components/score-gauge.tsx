'use client';

import { useEffect, useState } from 'react';
import { MaturityLevel } from '@/types/assessment';

interface ScoreGaugeProps {
  score: number;
  maturityLevel: MaturityLevel;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const MATURITY_COLORS: Record<MaturityLevel, { stroke: string; text: string; bg: string }> = {
  [MaturityLevel.FOUNDATIONAL]: {
    stroke: '#ef4444', // red-500
    text: 'text-red-600',
    bg: 'bg-red-100',
  },
  [MaturityLevel.DEVELOPING]: {
    stroke: '#f59e0b', // amber-500
    text: 'text-amber-600',
    bg: 'bg-amber-100',
  },
  [MaturityLevel.ESTABLISHED]: {
    stroke: '#3b82f6', // blue-500
    text: 'text-blue-600',
    bg: 'bg-blue-100',
  },
  [MaturityLevel.ADVANCED]: {
    stroke: '#22c55e', // green-500
    text: 'text-green-600',
    bg: 'bg-green-100',
  },
};

const SIZE_CONFIG = {
  sm: { width: 120, strokeWidth: 8, fontSize: 'text-2xl', labelSize: 'text-xs' },
  md: { width: 180, strokeWidth: 10, fontSize: 'text-4xl', labelSize: 'text-sm' },
  lg: { width: 240, strokeWidth: 12, fontSize: 'text-5xl', labelSize: 'text-base' },
};

export function ScoreGauge({
  score,
  maturityLevel,
  size = 'md',
  animated = true,
}: ScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  const [strokeOffset, setStrokeOffset] = useState(animated ? 283 : 283 - (score / 100) * 283);

  const config = SIZE_CONFIG[size];
  const colors = MATURITY_COLORS[maturityLevel];
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const normalizedScore = Math.max(0, Math.min(100, score));

  useEffect(() => {
    if (!animated) {
      setDisplayScore(normalizedScore);
      setStrokeOffset(circumference - (normalizedScore / 100) * circumference);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    const startScore = 0;
    const startOffset = circumference;
    const targetOffset = circumference - (normalizedScore / 100) * circumference;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      const currentScore = Math.round(startScore + (normalizedScore - startScore) * easeOutQuart);
      const currentOffset = startOffset + (targetOffset - startOffset) * easeOutQuart;

      setDisplayScore(currentScore);
      setStrokeOffset(currentOffset);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [normalizedScore, animated, circumference]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        <svg
          className="transform -rotate-90"
          width={config.width}
          height={config.width}
          viewBox="0 0 100 100"
        >
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={config.strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
            className="transition-colors duration-300"
          />
        </svg>
        {/* Score display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${config.fontSize} font-bold ${colors.text}`}>
            {displayScore}
          </span>
          <span className={`${config.labelSize} text-gray-500 font-medium`}>
            out of 100
          </span>
        </div>
      </div>
    </div>
  );
}

export default ScoreGauge;
