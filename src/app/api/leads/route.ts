import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, firstName, companyName, companySize } = body;

    if (!email || !firstName || !companyName) {
      return NextResponse.json(
        { error: 'Email, first name, and company name are required' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Check if lead already exists
    const { data: existingLead } = await supabase
      .from('leads')
      .select('id')
      .eq('email', email)
      .single();

    let leadId: string;

    if (existingLead) {
      // Update existing lead
      const { data: updatedLead, error: updateError } = await supabase
        .from('leads')
        .update({
          first_name: firstName,
          company_name: companyName,
          company_size: companySize,
          status: 'assessment_started',
        })
        .eq('id', existingLead.id)
        .select('id')
        .single();

      if (updateError) throw updateError;
      leadId = updatedLead!.id;
    } else {
      // Create new lead
      const { data: newLead, error: insertError } = await supabase
        .from('leads')
        .insert({
          email,
          first_name: firstName,
          company_name: companyName,
          company_size: companySize,
          status: 'assessment_started',
        })
        .select('id')
        .single();

      if (insertError) throw insertError;
      leadId = newLead!.id;
    }

    // Create new assessment for this lead
    const { data: assessment, error: assessmentError } = await supabase
      .from('assessments')
      .insert({
        lead_id: leadId,
        status: 'in_progress',
        current_question: 1,
        responses: {},
      })
      .select('id')
      .single();

    if (assessmentError) throw assessmentError;

    return NextResponse.json({
      leadId,
      assessmentId: assessment!.id,
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    );
  }
}
