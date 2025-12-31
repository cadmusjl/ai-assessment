'use client';

import { useState } from 'react';
import { Loader2, Lock, CreditCard } from 'lucide-react';

interface PaymentButtonProps {
  assessmentId: string;
  price?: string;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export function PaymentButton({
  assessmentId,
  price = '$99',
  className = '',
  variant = 'primary',
}: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/payments/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ assessmentId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setIsLoading(false);
    }
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl',
    secondary:
      'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handlePayment}
        disabled={isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CreditCard className="w-5 h-5" aria-hidden="true" />
            <span>Unlock Full Report - {price}</span>
          </>
        )}
      </button>

      {error && (
        <p className="text-red-600 text-sm" role="alert">
          {error}
        </p>
      )}

      <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
        <Lock className="w-3 h-3" aria-hidden="true" />
        <span>Secure payment via Stripe</span>
      </div>
    </div>
  );
}

// Compact version for inline use
export function PaymentButtonCompact({
  assessmentId,
  className = '',
}: {
  assessmentId: string;
  className?: string;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/payments/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ assessmentId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isLoading}
      className={`inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Lock className="w-4 h-4" />
      )}
      <span>Unlock for $99</span>
    </button>
  );
}

export default PaymentButton;
