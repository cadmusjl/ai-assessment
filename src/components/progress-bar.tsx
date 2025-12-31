'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
  categoryLabel: string;
  className?: string;
}

export function ProgressBar({
  currentQuestion,
  totalQuestions,
  categoryLabel,
  className,
}: ProgressBarProps) {
  const progressPercentage = (currentQuestion / totalQuestions) * 100;

  return (
    <div className={cn('w-full space-y-3', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">
          Question {currentQuestion} of {totalQuestions}
        </span>
        <span className="text-zinc-500 dark:text-zinc-400">
          {Math.round(progressPercentage)}% complete
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={currentQuestion}
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
        aria-label={`Progress: Question ${currentQuestion} of ${totalQuestions}`}
        className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300 ease-out dark:bg-blue-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="text-center">
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
          {categoryLabel}
        </span>
      </div>
    </div>
  );
}
