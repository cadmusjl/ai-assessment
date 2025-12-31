import { redirect, notFound } from 'next/navigation';
import { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import {
  calculateScore,
  generateReport,
  responsesToArray,
} from '@/lib/scoring';
import { Assessment, AssessmentReport } from '@/types/assessment';
import { ResultsPreview } from '@/components/results-preview';
import { FullResults } from '@/components/full-results';
import { PaymentSuccessToast } from './payment-success-toast';

interface ResultsPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string }>;
}

export async function generateMetadata({ params }: ResultsPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: 'AI Readiness Assessment Results',
    description: 'View your personalized AI readiness assessment results and recommendations.',
    openGraph: {
      title: 'AI Readiness Assessment Results',
      description: 'View your personalized AI readiness assessment results.',
    },
  };
}

async function getAssessment(id: string): Promise<Assessment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('assessments')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return null;
  }

  return {
    id: data.id,
    leadId: data.lead_id,
    status: data.status,
    currentQuestion: data.current_question,
    responses: data.responses || {},
    totalScore: data.total_score,
    weightedScore: data.weighted_score,
    maturityLevel: data.maturity_level,
    categoryScores: data.category_scores,
    startedAt: data.started_at,
    completedAt: data.completed_at,
    paidAt: data.paid_at,
  };
}

export default async function ResultsPage({ params, searchParams }: ResultsPageProps) {
  const { id } = await params;
  const { payment } = await searchParams;

  // Fetch assessment
  const assessment = await getAssessment(id);

  if (!assessment) {
    notFound();
  }

  // If not completed, redirect to assessment page
  if (assessment.status === 'in_progress') {
    redirect(`/assessment/${id}`);
  }

  // Calculate report from responses
  let report: AssessmentReport;
  try {
    const responsesArray = responsesToArray(assessment.responses);
    const scoringResult = calculateScore(responsesArray);
    report = generateReport(scoringResult);
  } catch (error) {
    console.error('Error generating report:', error);
    notFound();
  }

  const isPaid = assessment.status === 'paid';
  const showPaymentSuccess = payment === 'success';

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Payment Success Toast */}
      {showPaymentSuccess && <PaymentSuccessToast />}

      {/* Render appropriate results view */}
      {isPaid ? (
        <FullResults report={report} assessmentId={id} />
      ) : (
        <ResultsPreview report={report} assessmentId={id} />
      )}

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-500 text-sm">
        <p>
          Questions about your results?{' '}
          <a
            href="mailto:support@example.com"
            className="text-blue-600 hover:underline"
          >
            Contact our team
          </a>
        </p>
      </footer>
    </main>
  );
}
