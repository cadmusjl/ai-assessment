import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { questions } from '@/lib/questions';

interface PatchRequestBody {
  questionId: string;
  score: number;
}

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Parse and validate request body
    const body: PatchRequestBody = await request.json();

    if (!body.questionId || typeof body.questionId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid questionId: must be a non-empty string' },
        { status: 400 }
      );
    }

    if (typeof body.score !== 'number' || body.score < 1 || body.score > 4) {
      return NextResponse.json(
        { error: 'Invalid score: must be a number between 1 and 4' },
        { status: 400 }
      );
    }

    // Validate that questionId exists in our questions
    const questionExists = questions.some((q) => q.id === body.questionId);
    if (!questionExists) {
      return NextResponse.json(
        { error: 'Invalid questionId: question not found' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Fetch current assessment
    const { data: assessment, error: fetchError } = await supabase
      .from('assessments')
      .select('id, status, responses, current_question')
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

    // Update responses JSONB
    const currentResponses = assessment.responses || {};
    const updatedResponses = {
      ...currentResponses,
      [body.questionId]: body.score,
    };

    // Find the question number from questionId to potentially update current_question
    const question = questions.find((q) => q.id === body.questionId);
    const questionNumber = question?.number || assessment.current_question || 1;

    // Update current_question to be the max of current and this question
    const newCurrentQuestion = Math.max(
      assessment.current_question || 1,
      questionNumber
    );

    // Update assessment
    const { data: updatedAssessment, error: updateError } = await supabase
      .from('assessments')
      .update({
        responses: updatedResponses,
        current_question: newCurrentQuestion,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select('id, responses, current_question')
      .single();

    if (updateError) {
      console.error('Error updating assessment:', updateError);
      return NextResponse.json(
        { error: 'Failed to save answer' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: updatedAssessment.id,
        responses: updatedAssessment.responses,
        currentQuestion: updatedAssessment.current_question,
      },
    });
  } catch (error) {
    console.error('Unexpected error in PATCH /api/assessments/[id]:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const supabase = await createClient();

    const { data: assessment, error } = await supabase
      .from('assessments')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching assessment:', error);
      if (error.code === 'PGRST116') {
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

    return NextResponse.json({
      success: true,
      data: {
        id: assessment.id,
        leadId: assessment.lead_id,
        status: assessment.status,
        currentQuestion: assessment.current_question,
        responses: assessment.responses,
        totalScore: assessment.total_score,
        weightedScore: assessment.weighted_score,
        maturityLevel: assessment.maturity_level,
        categoryScores: assessment.category_scores,
        startedAt: assessment.started_at,
        completedAt: assessment.completed_at,
        paidAt: assessment.paid_at,
      },
    });
  } catch (error) {
    console.error('Unexpected error in GET /api/assessments/[id]:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
