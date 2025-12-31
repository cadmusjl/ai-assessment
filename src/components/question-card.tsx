'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { Question, QuestionOption } from '@/types/assessment';

interface QuestionCardProps {
  question: Question;
  selectedValue: number | null;
  onSelect: (value: number) => void;
  disabled?: boolean;
}

interface OptionCardProps {
  option: QuestionOption;
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  questionId: string;
}

function OptionCard({
  option,
  isSelected,
  onSelect,
  disabled,
  questionId,
}: OptionCardProps) {
  const [isPressed, setIsPressed] = useState(false);
  const inputId = `${questionId}-option-${option.label}`;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'group relative flex cursor-pointer rounded-lg border-2 p-4 transition-all duration-200',
        isSelected
          ? 'border-blue-600 bg-blue-50 shadow-md dark:border-blue-500 dark:bg-blue-950/30'
          : 'border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600',
        disabled && 'cursor-not-allowed opacity-60',
        isPressed && !disabled && 'scale-[0.98]'
      )}
      onMouseDown={() => !disabled && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
    >
      <input
        type="radio"
        id={inputId}
        name={questionId}
        value={option.value}
        checked={isSelected}
        onChange={onSelect}
        disabled={disabled}
        className="sr-only"
        aria-describedby={`${inputId}-description`}
      />

      <div className="flex w-full items-start gap-4">
        <div
          className={cn(
            'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-200',
            isSelected
              ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
              : 'border-zinc-300 bg-zinc-100 text-zinc-600 group-hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
          )}
        >
          {option.label}
        </div>

        <div className="flex-1 pt-0.5">
          <p
            id={`${inputId}-description`}
            className={cn(
              'text-sm leading-relaxed transition-colors duration-200',
              isSelected
                ? 'text-blue-900 dark:text-blue-100'
                : 'text-zinc-700 dark:text-zinc-300'
            )}
          >
            {option.description}
          </p>
        </div>

        <div
          className={cn(
            'mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 transition-all duration-200',
            isSelected
              ? 'border-blue-600 bg-blue-600 dark:border-blue-500 dark:bg-blue-500'
              : 'border-zinc-300 bg-white group-hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-800'
          )}
        >
          {isSelected && (
            <svg
              className="h-full w-full text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
      </div>
    </label>
  );
}

export function QuestionCard({
  question,
  selectedValue,
  onSelect,
  disabled = false,
}: QuestionCardProps) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={`question-${question.id}-text`}
      className="space-y-6"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Question {question.number}
        </p>
        <h2
          id={`question-${question.id}-text`}
          className="text-xl font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100 md:text-2xl"
        >
          {question.text}
        </h2>
        {question.helpText && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {question.helpText}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {question.options.map((option) => (
          <OptionCard
            key={option.label}
            option={option}
            isSelected={selectedValue === option.value}
            onSelect={() => onSelect(option.value)}
            disabled={disabled}
            questionId={question.id}
          />
        ))}
      </div>
    </div>
  );
}
