"use client";

import { useEffect, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

const emailCaptureSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters"),
  companyName: z
    .string()
    .min(1, "Company name is required")
    .min(2, "Company name must be at least 2 characters"),
  companySize: z.enum(["1-10", "11-50", "51-100", "100+"], {
    message: "Please select your company size",
  }),
  privacyConsent: z
    .boolean()
    .refine((val) => val === true, "You must agree to the privacy policy"),
});

type EmailCaptureFormData = z.infer<typeof emailCaptureSchema>;

interface EmailCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const companySizeOptions = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-100", label: "51-100 employees" },
  { value: "100+", label: "100+ employees" },
] as const;

export function EmailCaptureModal({ isOpen, onClose }: EmailCaptureModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EmailCaptureFormData>({
    resolver: zodResolver(emailCaptureSchema),
    defaultValues: {
      email: "",
      firstName: "",
      companyName: "",
      companySize: undefined,
      privacyConsent: false,
    },
  });

  // Handle escape key
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  // Focus trap and keyboard handling
  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      // Focus first input after modal animation
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 100);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const onSubmit = async (data: EmailCaptureFormData) => {
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          firstName: data.firstName,
          companyName: data.companyName,
          companySize: data.companySize,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create lead");
      }

      const result = await response.json();

      // Redirect to assessment page
      window.location.href = `/assessment/${result.assessmentId}`;
    } catch (error) {
      console.error("Error creating lead:", error);
      // For now, show alert - in production, use proper error state
      alert("Something went wrong. Please try again.");
    }
  };

  // Handle backdrop click
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className={cn(
          "relative w-full max-w-md bg-white rounded-xl shadow-2xl animate-slide-up",
          "dark:bg-slate-900"
        )}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className={cn(
            "absolute top-4 right-4 p-2 rounded-full transition-colors",
            "text-slate-400 hover:text-slate-600 hover:bg-slate-100",
            "dark:hover:text-slate-300 dark:hover:bg-slate-800",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          )}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal content */}
        <div className="p-6 sm:p-8">
          <h2
            id="modal-title"
            className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
          >
            Start Your Free Assessment
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Get your AI readiness score in just 5 minutes.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                {...register("email")}
                ref={(e) => {
                  register("email").ref(e);
                  (firstInputRef as React.MutableRefObject<HTMLInputElement | null>).current = e;
                }}
                type="email"
                id="email"
                placeholder="you@company.com"
                className={cn(
                  "w-full px-4 py-2.5 rounded-lg border transition-colors",
                  "bg-white dark:bg-slate-800",
                  "text-slate-900 dark:text-white",
                  "placeholder:text-slate-400",
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 dark:border-slate-600 focus:border-primary-500 focus:ring-primary-500",
                  "focus:outline-none focus:ring-2 focus:ring-offset-0"
                )}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="mt-1 text-sm text-red-500 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register("firstName")}
                type="text"
                id="firstName"
                placeholder="John"
                className={cn(
                  "w-full px-4 py-2.5 rounded-lg border transition-colors",
                  "bg-white dark:bg-slate-800",
                  "text-slate-900 dark:text-white",
                  "placeholder:text-slate-400",
                  errors.firstName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 dark:border-slate-600 focus:border-primary-500 focus:ring-primary-500",
                  "focus:outline-none focus:ring-2 focus:ring-offset-0"
                )}
                aria-invalid={errors.firstName ? "true" : "false"}
                aria-describedby={errors.firstName ? "firstName-error" : undefined}
              />
              {errors.firstName && (
                <p
                  id="firstName-error"
                  className="mt-1 text-sm text-red-500 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Company Name */}
            <div>
              <label
                htmlFor="companyName"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register("companyName")}
                type="text"
                id="companyName"
                placeholder="Acme Government Solutions"
                className={cn(
                  "w-full px-4 py-2.5 rounded-lg border transition-colors",
                  "bg-white dark:bg-slate-800",
                  "text-slate-900 dark:text-white",
                  "placeholder:text-slate-400",
                  errors.companyName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 dark:border-slate-600 focus:border-primary-500 focus:ring-primary-500",
                  "focus:outline-none focus:ring-2 focus:ring-offset-0"
                )}
                aria-invalid={errors.companyName ? "true" : "false"}
                aria-describedby={errors.companyName ? "companyName-error" : undefined}
              />
              {errors.companyName && (
                <p
                  id="companyName-error"
                  className="mt-1 text-sm text-red-500 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.companyName.message}
                </p>
              )}
            </div>

            {/* Company Size */}
            <div>
              <label
                htmlFor="companySize"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Company Size <span className="text-red-500">*</span>
              </label>
              <select
                {...register("companySize")}
                id="companySize"
                className={cn(
                  "w-full px-4 py-2.5 rounded-lg border transition-colors",
                  "bg-white dark:bg-slate-800",
                  "text-slate-900 dark:text-white",
                  errors.companySize
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 dark:border-slate-600 focus:border-primary-500 focus:ring-primary-500",
                  "focus:outline-none focus:ring-2 focus:ring-offset-0"
                )}
                aria-invalid={errors.companySize ? "true" : "false"}
                aria-describedby={errors.companySize ? "companySize-error" : undefined}
              >
                <option value="">Select company size</option>
                {companySizeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.companySize && (
                <p
                  id="companySize-error"
                  className="mt-1 text-sm text-red-500 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.companySize.message}
                </p>
              )}
            </div>

            {/* Privacy Consent */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  {...register("privacyConsent")}
                  type="checkbox"
                  className={cn(
                    "mt-1 w-4 h-4 rounded border transition-colors",
                    "text-primary-600 focus:ring-primary-500",
                    errors.privacyConsent
                      ? "border-red-500"
                      : "border-slate-300 dark:border-slate-600"
                  )}
                  aria-invalid={errors.privacyConsent ? "true" : "false"}
                  aria-describedby={
                    errors.privacyConsent ? "privacyConsent-error" : undefined
                  }
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  I agree to the{" "}
                  <a
                    href="https://innovixdynamix.com/privacy"
                    className="text-primary-600 hover:text-primary-700 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy
                  </a>{" "}
                  and consent to receive marketing communications from Innovix
                  Dynamix. <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.privacyConsent && (
                <p
                  id="privacyConsent-error"
                  className="mt-1 text-sm text-red-500 flex items-center gap-1 ml-7"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.privacyConsent.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "w-full py-3 px-6 rounded-lg font-semibold text-white transition-all",
                "bg-primary-600 hover:bg-primary-700",
                "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "flex items-center justify-center gap-2"
              )}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Starting Assessment...
                </>
              ) : (
                "Start Assessment"
              )}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
            Your information is secure and will never be shared.
          </p>
        </div>
      </div>
    </div>
  );
}
