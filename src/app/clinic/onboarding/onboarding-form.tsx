"use client";

import { useState, type FormEvent } from "react";
import BrandLogo from "../../../components/brand-logo";
import { api } from "../../../lib/api/client";
import { portalTheme } from "../../../styles/portal-theme";

type OnboardingDetails = {
  centralAccountName: string;
  organizationName: string;
  initialCenterName: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
};

type SubmittedApplication = {
  uid: string;
  status: string;
  created_at: string;
};

const steps = [
  { title: "Clinic details", description: "Tell us about your organization" },
  { title: "Owner contact", description: "Who should we get in touch with?" },
  { title: "Review", description: "Check your details before submitting" },
];

const initialDetails: OnboardingDetails = {
  centralAccountName: "",
  organizationName: "",
  initialCenterName: "",
  ownerName: "",
  ownerEmail: "",
  ownerPhone: "",
};

export default function OnboardingForm() {
  const [details, setDetails] = useState(initialDetails);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [application, setApplication] = useState<SubmittedApplication | null>(
    null,
  );

  function updateField(field: keyof OnboardingDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function continueToNextStep() {
    setError("");

    if (step === 0) {
      if (
        !details.centralAccountName.trim() ||
        !details.organizationName.trim()
      ) {
        setError(
          "Enter both the account name and organization name to continue.",
        );
        return;
      }
    }

    if (step === 1) {
      const email = details.ownerEmail.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Enter a valid owner email address to continue.");
        return;
      }
    }

    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post<SubmittedApplication>(
        "/clinic/onboarding",
        {
          ...details,
          ownerEmail: details.ownerEmail.trim(),
        },
      );

      if (!response.success || !response.data) {
        throw new Error(
          response.message || "We couldn't submit your application.",
        );
      }

      setApplication(response.data);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We couldn't submit your application. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (application) {
    return (
      <main
        className={`min-h-screen text-ink ${portalTheme.clinic}`}
        data-portal="clinic"
      >
        <Header />
        <section
          className="mx-auto mt-[12vh] w-[calc(100%-40px)] max-w-[570px] rounded-card border border-border-soft bg-surface p-[42px] shadow-card max-[420px]:p-6"
          aria-live="polite"
        >
          <div
            className="mb-6 grid size-12 place-items-center rounded-full bg-portal-accent text-[22px] text-white"
            aria-hidden="true"
          >
            ✓
          </div>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[1.5px] text-portal-accent">
            Application received
          </p>
          <h1 className="m-0 font-sans text-[clamp(30px,4vw,42px)] font-semibold leading-[1.14] tracking-[-1.6px] text-ink">
            Thank you for choosing InspirelyMD.
          </h1>
          <p className="mb-6 mt-3.5 text-sm leading-[1.7] text-muted">
            Your clinic onboarding application is submitted for review. Account,
            organization, and center setup will happen after the application is
            reviewed.
          </p>
          <div className="flex justify-between gap-3 rounded-md bg-portal-accent-soft p-4 text-xs max-[420px]:flex-col">
            <span>Application reference</span>
            <strong>{application.uid}</strong>
          </div>
          <p className="mt-[18px] text-xs text-muted">
            Status:{" "}
            <strong className="capitalize text-ink">
              {application.status.toLowerCase()}
            </strong>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen text-ink ${portalTheme.clinic}`}
      data-portal="clinic"
    >
      <Header />
      <div className="mx-auto w-full max-w-[1050px] px-6 pb-10 pt-[58px] max-md:max-w-[560px] max-md:px-4 max-md:pt-[38px]">
        <div className="mb-9 max-w-[650px] max-md:mb-6">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[1.5px] text-portal-accent">
            Clinic network
          </p>
          <h1 className="m-0 font-sans text-[clamp(30px,4vw,42px)] font-semibold leading-[1.14] tracking-[-1.6px] text-ink">
            Bring your clinic into better care.
          </h1>
          <p className="mt-3.5 max-w-[580px] text-[15px] leading-[1.65] text-muted">
            Share a few details to start your InspirelyMD clinic onboarding. Our
            team will review your application before setup begins.
          </p>
        </div>

        <div className="grid grid-cols-[260px_minmax(0,1fr)] items-start gap-7 max-md:grid-cols-1 max-md:gap-4">
          <nav
            className="grid gap-2 pt-3 max-md:grid-cols-3 max-md:gap-1 max-md:pt-0"
            aria-label="Onboarding progress"
          >
            {steps.map((item, index) => {
              const isComplete = index < step;
              const isCurrent = index === step;
              return (
                <div
                  className={`flex items-start gap-[13px] rounded-lg px-3 py-3.5 text-subtle max-md:grid max-md:justify-items-center max-md:gap-2 max-md:px-1 max-md:py-2 max-md:text-center ${
                    isCurrent ? "bg-portal-accent-soft text-ink" : ""
                  }`}
                  key={item.title}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full border border-border bg-surface text-xs font-bold text-muted ${
                      isCurrent
                        ? "border-portal-accent bg-portal-accent text-white"
                        : ""
                    }`}
                  >
                    {isComplete ? "✓" : index + 1}
                  </span>
                  <span className="grid gap-1">
                    <strong>{item.title}</strong>
                    <small className="text-[11px] leading-[1.45] text-subtle max-md:hidden">
                      {item.description}
                    </small>
                  </span>
                </div>
              );
            })}
          </nav>

          <form
            className="min-h-[425px] rounded-card border border-border-soft bg-surface p-8 shadow-card max-md:min-h-0 max-md:p-5"
            onSubmit={submitApplication}
          >
            <div className="border-b border-panel pb-5">
              <span className="text-[11px] font-bold uppercase tracking-[1px] text-portal-accent">
                Step {step + 1} of {steps.length}
              </span>
              <h2 className="mb-1 mt-2.5 text-[22px] font-semibold tracking-[-0.5px]">
                {steps[step].title}
              </h2>
              <p className="text-[13px] text-muted">
                {steps[step].description}
              </p>
            </div>

            {step === 0 && (
              <div className="grid gap-5 py-6">
                <Field
                  id="centralAccountName"
                  label="Central account name"
                  placeholder="e.g. Wellness Group"
                  value={details.centralAccountName}
                  onChange={(value) => updateField("centralAccountName", value)}
                  required
                />
                <Field
                  id="organizationName"
                  label="Organization name"
                  placeholder="e.g. Wellness Texas"
                  value={details.organizationName}
                  onChange={(value) => updateField("organizationName", value)}
                  required
                />
                <Field
                  id="initialCenterName"
                  label="First clinic or center"
                  hint="Optional"
                  placeholder="e.g. Hurst Clinic"
                  value={details.initialCenterName}
                  onChange={(value) => updateField("initialCenterName", value)}
                />
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-5 py-6">
                <Field
                  id="ownerName"
                  label="Owner or primary contact"
                  hint="Optional"
                  placeholder="Full name"
                  value={details.ownerName}
                  onChange={(value) => updateField("ownerName", value)}
                />
                <Field
                  id="ownerEmail"
                  label="Owner email"
                  type="email"
                  placeholder="name@clinic.com"
                  value={details.ownerEmail}
                  onChange={(value) => updateField("ownerEmail", value)}
                  required
                />
                <Field
                  id="ownerPhone"
                  label="Phone number"
                  hint="Optional"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={details.ownerPhone}
                  onChange={(value) => updateField("ownerPhone", value)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="grid py-3 pb-5">
                <ReviewRow
                  label="Central account"
                  value={details.centralAccountName}
                />
                <ReviewRow
                  label="Organization"
                  value={details.organizationName}
                />
                <ReviewRow
                  label="First clinic or center"
                  value={details.initialCenterName || "Not provided"}
                />
                <ReviewRow
                  label="Owner or primary contact"
                  value={details.ownerName || "Not provided"}
                />
                <ReviewRow label="Owner email" value={details.ownerEmail} />
                <ReviewRow
                  label="Phone number"
                  value={details.ownerPhone || "Not provided"}
                />
                <p className="mt-4 rounded-md bg-portal-accent-soft px-3.5 py-3 text-xs leading-[1.55] text-copy">
                  Submitting creates an application for review. It does not
                  create or activate an account yet.
                </p>
              </div>
            )}

            {error && (
              <p className="mb-4 text-xs text-danger" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-panel pt-5">
              {step > 0 ? (
                <button
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-surface px-4 text-xs font-semibold text-copy hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-not-allowed"
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep((current) => current - 1);
                  }}
                  disabled={isSubmitting}
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < steps.length - 1 ? (
                <button
                  className="inline-flex min-h-11 items-center justify-center gap-3 rounded-md border border-portal-accent bg-portal-accent px-[18px] text-xs font-semibold text-white transition-colors hover:bg-portal-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-wait disabled:opacity-70"
                  type="button"
                  onClick={continueToNextStep}
                >
                  Continue
                  <span className="text-[17px] leading-none" aria-hidden="true">
                    →
                  </span>
                </button>
              ) : (
                <button
                  className="inline-flex min-h-11 items-center justify-center gap-3 rounded-md border border-portal-accent bg-portal-accent px-[18px] text-xs font-semibold text-white transition-colors hover:bg-portal-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-wait disabled:opacity-70"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting…" : "Submit application"}
                  {!isSubmitting && (
                    <span
                      className="text-[17px] leading-none"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        <p className="ml-[288px] mt-5 text-[11px] leading-[1.5] text-subtle max-md:ml-0">
          Your application is used to prepare account, organization, and center
          setup after review.
        </p>
      </div>
    </main>
  );
}

function Header() {
  return (
    <header className="flex h-[76px] items-center justify-between border-b border-border-soft bg-surface px-6 lg:px-[6vw]">
      <a
        className="inline-flex items-center gap-2.5"
        href="/"
        aria-label="InspirelyMD home"
      >
        <BrandLogo />
      </a>
      <span className="text-[13px] font-semibold text-muted">
        Clinic onboarding
      </span>
    </header>
  );
}

function Field({
  id,
  label,
  hint,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}: {
  id: string;
  label: string;
  hint?: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <label
        className="flex items-center gap-2 text-xs font-semibold text-copy"
        htmlFor={id}
      >
        {label}
        {hint && (
          <span className="text-[11px] font-normal text-subtle">{hint}</span>
        )}
      </label>
      <input
        autoComplete={id === "ownerEmail" ? "email" : undefined}
        id={id}
        name={id}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[46px] w-full rounded-md border border-border bg-surface px-[13px] text-[13px] text-ink placeholder:text-subtle focus:border-portal-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-[18px] border-b border-panel py-[13px] text-xs max-[420px]:grid max-[420px]:gap-1">
      <span className="text-muted">{label}</span>
      <strong className="max-w-[60%] break-words text-right font-semibold text-copy max-[420px]:max-w-full max-[420px]:text-left">
        {value}
      </strong>
    </div>
  );
}
