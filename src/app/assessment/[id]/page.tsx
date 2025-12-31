import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AssessmentFlow } from '@/components/assessment-flow';
import type { Assessment } from '@/types/assessment';
import type { Metadata } from 'next';

interface AssessmentPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: AssessmentPageProps): Promise<Metadata> {
  return {
    title: 'AI Readiness Assessment',
    description: 'Complete your AI readiness assessment to receive a personalized maturity report.',
  };
}

async function getAssessment(id: string): Promise<Assessment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('assessments')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching assessment:', error);
    return null;
  }

  if (!data) {
    return null;
  }

  // Map database fields to Assessment type
  const assessment: Assessment = {
    id: data.id,
    leadId: data.lead_id,
    status: data.status,
    currentQuestion: data.current_question || 1,
    responses: data.responses || {},
    totalScore: data.total_score ?? undefined,
    weightedScore: data.weighted_score ?? undefined,
    maturityLevel: data.maturity_level ?? undefined,
    categoryScores: data.category_scores ?? undefined,
    startedAt: data.started_at,
    completedAt: data.completed_at ?? undefined,
    paidAt: data.paid_at ?? undefined,
  };

  return assessment;
}

export default async function AssessmentPage({ params }: AssessmentPageProps) {
  const { id } = await params;

  const assessment = await getAssessment(id);

  if (!assessment) {
    notFound();
  }

  // If assessment is already completed, redirect to results
  if (assessment.status === 'completed' || assessment.status === 'paid') {
    redirect(`/assessment/${id}/results`);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl">
        <div className="border-b border-zinc-200 bg-white px-4 py-6 dark:border-zinc-800 dark:bg-zinc-900 sm:px-6 lg:px-8">
          <h1 className="text-center text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            AI Readiness Assessment
          </h1>
          <p className="mt-1 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Answer all questions to receive your personalized maturity report
          </p>
        </div>
        <AssessmentFlow assessment={assessment} />
      </div>
    </div>
  );
}
