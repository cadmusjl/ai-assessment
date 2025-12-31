import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createCheckoutSession } from '@/lib/stripe';

interface CreateCheckoutBody {
  assessmentId: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateCheckoutBody = await request.json();
    const { assessmentId } = body;

    if (!assessmentId) {
      return NextResponse.json(
        { error: 'Assessment ID is required' },
        { status: 400 }
      );
    }

    // Get Supabase client
    const supabase = await createClient();

    // Fetch assessment to verify it exists and get associated email
    const { data: assessment, error: assessmentError } = await supabase
      .from('assessments')
      .select('id, status, lead_id')
      .eq('id', assessmentId)
      .single();

    if (assessmentError || !assessment) {
      return NextResponse.json(
        { error: 'Assessment not found' },
        { status: 404 }
      );
    }

    // Check if already paid
    if (assessment.status === 'paid') {
      return NextResponse.json(
        { error: 'Assessment report already purchased' },
        { status: 400 }
      );
    }

    // Get lead email for Stripe customer
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('email')
      .eq('id', assessment.lead_id)
      .single();

    if (leadError || !lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }

    // Create Stripe Checkout session
    const session = await createCheckoutSession(assessmentId, lead.email);

    if (!session.url) {
      return NextResponse.json(
        { error: 'Failed to create checkout session' },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Create checkout error:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
