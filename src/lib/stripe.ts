import Stripe from 'stripe';

function getStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }
  return new Stripe(key, {
    apiVersion: '2025-12-15.clover',
    typescript: true,
  });
}

export async function createCheckoutSession(assessmentId: string, email: string) {
  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'AI Readiness Assessment Report',
            description: 'Full detailed report with personalized recommendations for your GovCon firm',
          },
          unit_amount: 9900, // $99.00
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/assessment/${assessmentId}/results?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/assessment/${assessmentId}/results?payment=cancelled`,
    customer_email: email,
    metadata: {
      assessmentId,
    },
  });

  return session;
}
