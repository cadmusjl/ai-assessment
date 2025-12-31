import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { calculateScore, responsesToArray } from '@/lib/scoring';
import { TOTAL_QUESTIONS } from '@/lib/questions';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const supabase = await createClient();

    // Fetch current assessment
    const { data: assessment, error: fetchError } = await supabase
      .from('assessments')
      .select('id, status, responses, lead_id')
      .eq('id', id)
      .single();

    if (fetchError) {
      console.error('Error fetching assessment:', fetchError);
      if (fetchError.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Assessment not found' },
          { status: 404 }
        );
      }
      return NextResponse.json(
        { error: 'Failed to fetch assessment' },
        { status: 500 }
      );
    }

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment not found' },
        { status: 404 }
      );
    }

    // Check if assessment is already completed
    if (assessment.status === 'completed' || assessment.status === 'paid') {
      return NextResponse.json(
        { error: 'Assessment has already been completed' },
        { status: 400 }
      );
    }

    // Validate all questions are answered
    const responses = assessment.responses || {};
    const answeredCount = Object.keys(responses).length;

    if (answeredCount < TOTAL_QUESTIONS) {
      return NextResponse.json(
        {
          error: `All questions must be answered. Answered: ${answeredCount}/${TOTAL_QUESTIONS}`,
        },
        { status: 400 }
      );
    }

    // Convert responses to array format for scoring
    const responsesArray = responsesToArray(responses);

    // Calculate scores using the scoring library
    let scoringResult;
    try {
      scoringResult = calculateScore(responsesArray);
    } catch (scoringError) {
      console.error('Error calculating scores:', scoringError);
      return NextResponse.json(
        { error: 'Failed to calculate assessment scores' },
        { status: 500 }
      );
    }

    // Prepare category scores as a serializable object
    const categoryScoresMap: Record<string, object> = {};
    scoringResult.categoryScores.forEach((cs) => {
      categoryScoresMap[cs.category] = {
        category: cs.category,
        categoryLabel: cs.categoryLabel,
        rawScore: cs.rawScore,
        maxScore: cs.maxScore,
        normalizedScore: cs.normalizedScore,
        questionsAnswered: cs.questionsAnswered,
      };
    });

    // Update assessment with scores
    const { data: updatedAssessment, error: updateError } = await supabase
      .from('assessments')
      .update({
        status: 'completed',
        total_score: scoringResult.rawScore,
        weighted_score: scoringResult.weightedScore,
        maturity_level: scoringResult.maturityLevel,
        category_scores: categoryScoresMap,
        current_question: TOTAL_QUESTIONS,
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select('id, status, total_score, weighted_score, maturity_level, completed_at')
      .single();

    if (updateError) {
      console.error('Error updating assessment:', updateError);
      return NextResponse.json(
        { error: 'Failed to complete assessment' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: updatedAssessment.id,
        status: updatedAssessment.status,
        totalScore: updatedAssessment.total_score,
        weightedScore: updatedAssessment.weighted_score,
        maturityLevel: updatedAssessment.maturity_level,
        completedAt: updatedAssessment.completed_at,
        scoring: {
          rawScore: scoringResult.rawScore,
          maxScore: scoringResult.maxScore,
          normalizedScore: scoringResult.normalizedScore,
          weightedScore: scoringResult.weightedScore,
          maturityLevel: scoringResult.maturityLevel,
          maturityLabel: scoringResult.maturityLabel,
          maturityDescription: scoringResult.maturityDescription,
        },
      },
    });
  } catch (error) {
    console.error('Unexpected error in POST /api/assessments/[id]/complete:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
