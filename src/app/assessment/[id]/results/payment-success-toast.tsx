'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, X } from 'lucide-react';

export function PaymentSuccessToast() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 animate-slide-in-right"
    >
      <div className="bg-green-50 border border-green-200 rounded-lg shadow-lg p-4 max-w-md flex items-start gap-3">
        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
        <div className="flex-grow">
          <h3 className="font-semibold text-green-800">Payment Successful!</h3>
          <p className="text-sm text-green-700 mt-1">
            Thank you for your purchase. Your full AI Readiness Report is now unlocked.
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 text-green-600 hover:text-green-800 transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default PaymentSuccessToast;
