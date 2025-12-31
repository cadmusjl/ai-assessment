'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProgressBar } from './progress-bar';
import { QuestionCard } from './question-card';
import { questions, TOTAL_QUESTIONS } from '@/lib/questions';
import type { Assessment } from '@/types/assessment';
import { cn } from '@/lib/utils';

interface AssessmentFlowProps {
  assessment: Assessment;
}

interface SaveStatus {
  isSaving: boolean;
  error: string | null;
  lastSaved: Date | null;
}

export function AssessmentFlow({ assessment }: AssessmentFlowProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(
    Math.max(0, (assessment.currentQuestion || 1) - 1)
  );
  const [responses, setResponses] = useState<Record<string, number>>(
    assessment.responses || {}
  );
  const [saveStatus, setSaveStatus] = useState<SaveStatus>({
    isSaving: false,
    error: null,
    lastSaved: null,
  });
  const [isCompleting, setIsCompleting] = useState(false);
  const [completionError, setCompletionError] = useState<string | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const selectedValue = currentQuestion
    ? responses[currentQuestion.id] ?? null
    : null;
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === TOTAL_QUESTIONS - 1;
  const canProceed = selectedValue !== null;

  // Calculate answered questions count
  const answeredCount = Object.keys(responses).length;
  const allQuestionsAnswered = answeredCount === TOTAL_QUESTIONS;

  const saveAnswer = useCallback(
    async (questionId: string, score: number) => {
      setSaveStatus((prev) => ({ ...prev, isSaving: true, error: null }));

      try {
        const response = await fetch(`/api/assessments/${assessment.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ questionId, score }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || 'Failed to save answer');
        }

        setSaveStatus({
          isSaving: false,
          error: null,
          lastSaved: new Date(),
        });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to save answer';
        setSaveStatus({
          isSaving: false,
          error: errorMessage,
          lastSaved: null,
        });
        console.error('Error saving answer:', error);
      }
    },
    [assessment.id]
  );

  const handleSelectAnswer = useCallback(
    (value: number) => {
      if (!currentQuestion) return;

      setResponses((prev) => ({
        ...prev,
        [currentQuestion.id]: value,
      }));

      // Auto-save answer
      saveAnswer(currentQuestion.id, value);
    },
    [currentQuestion, saveAnswer]
  );

  const handlePrevious = useCallback(() => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [isFirstQuestion]);

  const handleNext = useCallback(() => {
    if (canProceed && !isLastQuestion) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [canProceed, isLastQuestion]);

  const handleComplete = useCallback(async () => {
    if (!allQuestionsAnswered) return;

    setIsCompleting(true);
    setCompletionError(null);

    try {
      const response = await fetch(
        `/api/assessments/${assessment.id}/complete`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to complete assessment');
      }

      // Redirect to results page
      router.push(`/assessment/${assessment.id}/results`);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to complete assessment';
      setCompletionError(errorMessage);
      setIsCompleting(false);
      console.error('Error completing assessment:', error);
    }
  }, [assessment.id, allQuestionsAnswered, router]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Option selection with number keys
      if (event.key >= '1' && event.key <= '4' && currentQuestion) {
        const value = parseInt(event.key, 10);
        handleSelectAnswer(value);
      }

      // Option selection with letter keys
      if (['a', 'b', 'c', 'd'].includes(event.key.toLowerCase()) && currentQuestion) {
        const letterMap: Record<string, number> = { a: 1, b: 2, c: 3, d: 4 };
        handleSelectAnswer(letterMap[event.key.toLowerCase()]);
      }

      // Navigation
      if (event.key === 'ArrowLeft' && !isFirstQuestion) {
        handlePrevious();
      }
      if (event.key === 'ArrowRight' && canProceed && !isLastQuestion) {
        handleNext();
      }
      if (event.key === 'Enter' && canProceed) {
        if (isLastQuestion && allQuestionsAnswered) {
          handleComplete();
        } else if (!isLastQuestion) {
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentQuestion,
    handleSelectAnswer,
    handlePrevious,
    handleNext,
    handleComplete,
    isFirstQuestion,
    isLastQuestion,
    canProceed,
    allQuestionsAnswered,
  ]);

  if (!currentQuestion) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-zinc-500 dark:text-zinc-400">
          Error loading questions. Please refresh the page.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header with progress */}
      <header className="mb-8">
        <ProgressBar
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={TOTAL_QUESTIONS}
          categoryLabel={currentQuestion.categoryLabel}
        />
      </header>

      {/* Save status indicator */}
      <div
        className="mb-4 flex items-center justify-end gap-2 text-sm"
        aria-live="polite"
      >
        {saveStatus.isSaving && (
          <span className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Saving...
          </span>
        )}
        {saveStatus.lastSaved && !saveStatus.isSaving && (
          <span className="text-green-600 dark:text-green-400">
            Saved
          </span>
        )}
        {saveStatus.error && (
          <span className="text-red-600 dark:text-red-400">
            {saveStatus.error}
          </span>
        )}
      </div>

      {/* Question card */}
      <main>
        <QuestionCard
          question={currentQuestion}
          selectedValue={selectedValue}
          onSelect={handleSelectAnswer}
          disabled={saveStatus.isSaving || isCompleting}
        />
      </main>

      {/* Completion error */}
      {completionError && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
        >
          {completionError}
        </div>
      )}

      {/* Navigation */}
      <nav
        className="mt-8 flex items-center justify-between gap-4"
        aria-label="Assessment navigation"
      >
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirstQuestion || isCompleting}
          className={cn(
            'flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200',
            isFirstQuestion
              ? 'cursor-not-allowed text-zinc-400 dark:text-zinc-600'
              : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
          )}
          aria-label="Previous question"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Previous
        </button>

        <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <span>
            {answeredCount} of {TOTAL_QUESTIONS} answered
          </span>
        </div>

        {isLastQuestion ? (
          <button
            type="button"
            onClick={handleComplete}
            disabled={!allQuestionsAnswered || isCompleting}
            className={cn(
              'flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-all duration-200',
              allQuestionsAnswered && !isCompleting
                ? 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600'
                : 'cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400'
            )}
            aria-label="Complete assessment"
          >
            {isCompleting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Completing...
              </>
            ) : (
              <>
                Complete Assessment
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            disabled={!canProceed || isCompleting}
            className={cn(
              'flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-all duration-200',
              canProceed && !isCompleting
                ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
                : 'cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400'
            )}
            aria-label="Next question"
          >
            Next
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </nav>

      {/* Keyboard shortcuts hint */}
      <footer className="mt-8 border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <p className="text-center text-xs text-zinc-400 dark:text-zinc-500">
          Keyboard shortcuts: Press{' '}
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            A-D
          </kbd>{' '}
          or{' '}
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            1-4
          </kbd>{' '}
          to select,{' '}
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            Arrow keys
          </kbd>{' '}
          to navigate
        </p>
      </footer>
    </div>
  );
}
