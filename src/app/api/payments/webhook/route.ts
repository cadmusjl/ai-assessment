import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

function getStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }
  return new Stripe(key, {
    apiVersion: '2025-12-15.clover',
  });
}

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error('Supabase environment variables are not configured');
  }
  return createClient(url, key);
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  const stripe = getStripeClient();
  const supabaseAdmin = getSupabaseAdmin();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const assessmentId = session.metadata?.assessmentId;

    if (!assessmentId) {
      console.error('No assessmentId in session metadata');
      return NextResponse.json(
        { error: 'Missing assessmentId' },
        { status: 400 }
      );
    }

    try {
      // Update payment record
      await supabaseAdmin
        .from('payments')
        .update({
          status: 'succeeded',
          stripe_payment_intent_id: session.payment_intent as string,
          stripe_customer_id: session.customer as string,
        })
        .eq('stripe_checkout_session_id', session.id);

      // Update assessment status to paid
      await supabaseAdmin
        .from('assessments')
        .update({
          status: 'paid',
          paid_at: new Date().toISOString(),
        })
        .eq('id', assessmentId);

      // Update lead status
      const { data: assessment } = await supabaseAdmin
        .from('assessments')
        .select('lead_id')
        .eq('id', assessmentId)
        .single();

      if (assessment?.lead_id) {
        await supabaseAdmin
          .from('leads')
          .update({ status: 'paid' })
          .eq('id', assessment.lead_id);
      }

      console.log(`Payment completed for assessment ${assessmentId}`);
    } catch (error) {
      console.error('Error processing payment:', error);
      return NextResponse.json(
        { error: 'Failed to process payment' },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}
