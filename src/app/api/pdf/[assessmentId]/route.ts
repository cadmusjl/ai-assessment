import { NextRequest, NextResponse } from 'next/server';
import { renderToBuffer, DocumentProps } from '@react-pdf/renderer';
import { createClient } from '@/lib/supabase/server';
import { responsesToArray, calculateScore, generateReport } from '@/lib/scoring';
import { ReportDocument } from '@/components/pdf/report-document';
import React, { ReactElement } from 'react';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  try {
    const { assessmentId } = await params;
    const supabase = await createClient();

    // Fetch assessment with lead info
    const { data: assessment, error } = await supabase
      .from('assessments')
      .select(`
        *,
        leads (
          email,
          first_name,
          company_name
        )
      `)
      .eq('id', assessmentId)
      .single();

    if (error || !assessment) {
      return NextResponse.json(
        { error: 'Assessment not found' },
        { status: 404 }
      );
    }

    // Check if paid
    if (assessment.status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment required to download report' },
        { status: 403 }
      );
    }

    // Generate report from stored responses
    const responses = responsesToArray(assessment.responses || {});
    const scoringResult = calculateScore(responses);
    const report = generateReport(scoringResult);

    // Get company name from lead
    const lead = assessment.leads as { company_name?: string } | null;
    const companyName = lead?.company_name || 'Your Organization';

    // Generate PDF
    const pdfBuffer = await renderToBuffer(
      React.createElement(ReportDocument, { report, companyName }) as unknown as ReactElement<DocumentProps>
    );

    // Return PDF
    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="ai-readiness-report-${assessmentId}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}
