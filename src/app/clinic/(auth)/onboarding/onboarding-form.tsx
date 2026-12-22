"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import BrandLogo from "../../../../components/brand-logo";
import { submitClinicOnboarding } from "../../../../lib/api/clinic/onboarding";
import { portalTheme } from "../../../../styles/portal-theme";

type OnboardingDetails = {
  centralAccountName: string;
  organizationName: string;
  initialCenterName: string;
  initialCenterAddress: string;
  initialCenterPhone: string;
  initialCenterTimezone: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  password: string;
};

type SubmittedApplication = {
  uid: string;
  status: "PENDING";
  centralAccountUid: string;
  organizationUid: string;
  centerUid: string;
  ownerUserUid: string;
};

const steps = [
  { title: "Clinic details", description: "Account, organization, and center" },
  { title: "Owner account", description: "Primary contact and sign-in" },
  { title: "Review", description: "Confirm before submitting" },
];

const initialDetails: OnboardingDetails = {
  centralAccountName: "",
  organizationName: "",
  initialCenterName: "",
  initialCenterAddress: "",
  initialCenterPhone: "",
  initialCenterTimezone: "Asia/Kolkata",
  ownerName: "",
  ownerEmail: "",
  ownerPhone: "",
  password: "",
};

export default function OnboardingForm() {
  const [details, setDetails] = useState<OnboardingDetails>(initialDetails);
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
        !details.organizationName.trim() ||
        !details.initialCenterName.trim()
      ) {
        setError(
          "Enter the central account, organization, and first center names to continue.",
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
      if (!details.ownerName.trim()) {
        setError("Enter the owner's name to continue.");
        return;
      }
      if (details.password.length < 12) {
        setError("Choose a password with at least 12 characters.");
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
      const response = await submitClinicOnboarding({
        ...details,
        ownerEmail: details.ownerEmail.trim().toLowerCase(),
      });
      setApplication(response);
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
      <div
        className={`flex min-h-screen flex-col bg-panel/40 text-ink ${portalTheme.clinic}`}
        data-portal="clinic"
      >
        <Header />
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <section
            className="w-full max-w-[540px] rounded-xl border border-border-soft bg-surface p-8 shadow-card max-sm:p-6"
            aria-live="polite"
          >
            <div
              className="mb-5 grid size-11 place-items-center rounded-full bg-portal-accent text-lg font-semibold text-white"
              aria-hidden="true"
            >
              ✓
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-portal-accent">
              Application received
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
              Thank you for choosing InspirelyMD.
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Your central account, organization, center, and owner login have
              been created in PENDING status. An administrator must approve them
              before sign-in or workspace access is enabled. No session has been
              started.
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-border-soft bg-portal-accent-soft/60 px-4 py-3 text-xs max-sm:flex-col max-sm:items-start">
              <span className="text-muted">Application reference</span>
              <strong className="font-mono text-ink">{application.uid}</strong>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-muted">
              <span>
                Status:{" "}
                <strong className="capitalize text-ink">
                  {application.status.toLowerCase()}
                </strong>
              </span>
              <Link
                href="/clinic/login"
                className="font-semibold text-portal-accent hover:underline"
              >
                Go to clinic sign in →
              </Link>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div
      className={`flex min-h-screen flex-col bg-panel/40 text-ink ${portalTheme.clinic}`}
      data-portal="clinic"
    >
      <Header />

      <main className="mx-auto w-full max-w-[1040px] flex-1 px-6 py-10 max-md:px-4 max-md:py-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border-soft pb-6">
          <div className="max-w-[620px]">
            <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-portal-accent">
              Clinic network
            </p>
            <h1 className="mt-1.5 text-[clamp(26px,3.2vw,34px)] font-semibold leading-tight tracking-tight text-ink">
              Bring your clinic into better care.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Submit your organization details to start clinic onboarding. Our
              team reviews every application before workspace activation.
            </p>
          </div>
          <p className="text-xs text-muted">
            Already approved?{" "}
            <Link
              href="/clinic/login"
              className="font-semibold text-ink underline underline-offset-4 hover:text-portal-accent"
            >
              Sign in
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-[260px_minmax(0,1fr)] items-start gap-6 max-md:grid-cols-1">
          <aside className="rounded-xl border border-border-soft bg-surface p-3 max-md:p-2">
            <nav
              aria-label="Onboarding progress"
              className="grid gap-1 max-md:grid-cols-3"
            >
              {steps.map((item, index) => {
                const isComplete = index < step;
                const isCurrent = index === step;
                return (
                  <button
                    key={item.title}
                    type="button"
                    disabled={index > step || isSubmitting}
                    onClick={() => {
                      setError("");
                      setStep(index);
                    }}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors max-md:flex-col max-md:items-center max-md:gap-1.5 max-md:px-2 max-md:text-center ${
                      isCurrent
                        ? "bg-portal-accent-soft text-ink"
                        : isComplete
                          ? "text-copy hover:bg-panel/70"
                          : "cursor-default text-subtle"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border text-[11px] font-bold ${
                        isCurrent
                          ? "border-portal-accent bg-portal-accent text-white"
                          : isComplete
                            ? "border-portal-accent/40 bg-surface text-portal-accent"
                            : "border-border bg-surface text-muted"
                      }`}
                    >
                      {isComplete ? "✓" : index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold leading-snug">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-muted max-md:hidden">
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <form
            onSubmit={submitApplication}
            className="rounded-xl border border-border-soft bg-surface shadow-card"
          >
            <div className="border-b border-border-soft px-7 py-5 max-sm:px-5">
              <span className="text-[11px] font-bold uppercase tracking-[1.1px] text-portal-accent">
                Step {step + 1} of {steps.length}
              </span>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
                {steps[step].title}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {steps[step].description}
              </p>
            </div>

            <div className="px-7 py-6 max-sm:px-5">
              {step === 0 && (
                <div className="grid gap-4">
                  <Field
                    id="centralAccountName"
                    label="Central account name"
                    placeholder="e.g. Wellness Group"
                    value={details.centralAccountName}
                    onChange={(value) =>
                      updateField("centralAccountName", value)
                    }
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
                    placeholder="e.g. Hurst Clinic"
                    value={details.initialCenterName}
                    onChange={(value) =>
                      updateField("initialCenterName", value)
                    }
                    required
                  />
                  <Field
                    id="initialCenterAddress"
                    label="Center address"
                    hint="Optional"
                    placeholder="Street address, city, state, postal code"
                    value={details.initialCenterAddress}
                    onChange={(value) =>
                      updateField("initialCenterAddress", value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                    <Field
                      id="initialCenterPhone"
                      label="Center phone"
                      hint="Optional"
                      type="tel"
                      placeholder="+1 (555) 010-0200"
                      value={details.initialCenterPhone}
                      onChange={(value) =>
                        updateField("initialCenterPhone", value)
                      }
                    />
                    <Field
                      id="initialCenterTimezone"
                      label="Center timezone"
                      placeholder="Asia/Kolkata"
                      value={details.initialCenterTimezone}
                      onChange={(value) =>
                        updateField("initialCenterTimezone", value)
                      }
                    />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="grid gap-4">
                  <Field
                    id="ownerName"
                    label="Owner or primary contact"
                    placeholder="Full name"
                    value={details.ownerName}
                    onChange={(value) => updateField("ownerName", value)}
                    required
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
                  <Field
                    id="password"
                    label="Initial password"
                    type="password"
                    placeholder="At least 12 characters"
                    value={details.password}
                    onChange={(value) => updateField("password", value)}
                    required
                  />
                  <p className="-mt-2 text-[11px] leading-relaxed text-muted">
                    This password is stored as a secure hash. It cannot be used
                    until an administrator approves the account.
                  </p>
                </div>
              )}

              {step === 2 && (
                <div>
                  <dl className="divide-y divide-border-soft rounded-lg border border-border-soft bg-panel/30 px-4">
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
                      value={details.initialCenterName}
                    />
                    <ReviewRow
                      label="Center address"
                      value={details.initialCenterAddress || "Not provided"}
                    />
                    <ReviewRow
                      label="Center phone"
                      value={details.initialCenterPhone || "Not provided"}
                    />
                    <ReviewRow
                      label="Center timezone"
                      value={details.initialCenterTimezone || "Asia/Kolkata"}
                    />
                    <ReviewRow
                      label="Owner or primary contact"
                      value={details.ownerName}
                    />
                    <ReviewRow label="Owner email" value={details.ownerEmail} />
                    <ReviewRow label="Initial password" value="Set (hidden)" />
                    <ReviewRow
                      label="Phone number"
                      value={details.ownerPhone || "Not provided"}
                    />
                  </dl>
                  <p className="mt-4 rounded-lg border border-portal-accent/20 bg-portal-accent-soft/60 px-3.5 py-2.5 text-xs leading-relaxed text-copy">
                    Submitting creates the account, organization, initial
                    center, and owner login in PENDING status. None can be used
                    until an administrator approves the onboarding.
                  </p>
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-danger/25 bg-danger/5 px-3.5 py-2.5 text-xs font-medium text-danger"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 rounded-b-xl border-t border-border-soft bg-panel/30 px-7 py-4 max-sm:px-5">
              {step > 0 ? (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    setError("");
                    setStep((current) => current - 1);
                  }}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-surface px-4 text-xs font-semibold text-copy transition-colors hover:bg-panel disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Back
                </button>
              ) : (
                <span className="text-[11px] text-subtle">
                  * Required fields
                </span>
              )}

              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={continueToNextStep}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-portal-accent px-5 text-xs font-semibold text-white transition-colors hover:bg-portal-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
                >
                  Continue
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-portal-accent px-5 text-xs font-semibold text-white transition-colors hover:bg-portal-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmitting ? "Submitting…" : "Submit application"}
                  {!isSubmitting && <span aria-hidden="true">→</span>}
                </button>
              )}
            </div>
          </form>
        </div>

        <p className="mt-4 text-[11px] text-subtle md:pl-[284px]">
          Login and workspace access remain disabled while your onboarding is
          pending review.
        </p>
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border-soft bg-surface px-6 lg:px-[6vw]">
      <Link
        href="/"
        aria-label="InspirelyMD home"
        className="inline-flex items-center gap-2.5"
      >
        <BrandLogo />
      </Link>
      <div className="flex items-center gap-4 text-xs">
        <span className="font-semibold text-muted">Clinic onboarding</span>
        <Link
          href="/clinic/login"
          className="rounded-md border border-border-soft px-3 py-1.5 font-semibold text-copy hover:bg-panel"
        >
          Sign in
        </Link>
      </div>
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
    <div className="grid gap-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-xs font-semibold text-copy"
      >
        <span>
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </span>
        {hint && (
          <span className="text-[11px] font-normal text-subtle">{hint}</span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        autoComplete={
          id === "ownerEmail"
            ? "email"
            : id === "password"
              ? "new-password"
              : undefined
        }
        minLength={id === "password" ? 12 : undefined}
        maxLength={id === "password" ? 72 : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-md border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle transition-colors focus:border-portal-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
      />
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 text-xs max-sm:flex-col max-sm:gap-1">
      <dt className="text-muted">{label}</dt>
      <dd className="max-w-[65%] break-words text-right font-semibold text-ink max-sm:max-w-full max-sm:text-left">
        {value}
      </dd>
    </div>
  );
}
