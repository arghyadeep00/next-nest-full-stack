"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { IconX } from "@tabler/icons-react";
import { createPatientInvite } from "../../../lib/api/clinic/patients";
import type { PatientLanguage } from "./types";

type AddPatientModalProps = {
  open: boolean;
  onClose: () => void;
  onCreated?: (message: string) => void;
};

const US_STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
];

export default function AddPatientModal({
  open,
  onClose,
  onCreated,
}: AddPatientModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [state, setState] = useState("TX");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("Semaglutide Weight Loss Program");
  const [language, setLanguage] = useState<PatientLanguage>("en");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!open || typeof document === "undefined") return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !dob.trim() ||
      !mobile.trim()
    ) {
      setError("Complete all required fields before sending the invite.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await createPatientInvite({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        dob: dob.trim(),
        state,
        mobile: mobile.trim(),
        email: email.trim() || undefined,
        program,
        language,
      });

      onCreated?.(`Invited ${created.name}.`);
      setFirstName("");
      setLastName("");
      setDob("");
      setMobile("");
      setEmail("");
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not add patient.");
    } finally {
      setSubmitting(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-patient-title"
    >
      <div className="w-full max-w-[560px] rounded-xl border border-border-soft bg-surface p-6 shadow-card">
        <div className="flex items-start justify-between gap-4 border-b border-panel pb-4">
          <div>
            <h2
              id="add-patient-title"
              className="text-lg font-semibold text-ink"
            >
              Add patient
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              They get an invite to finish forms and consents
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid size-8 place-items-center rounded-md text-muted hover:bg-panel hover:text-ink"
          >
            <IconX className="size-4" stroke={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            <div>
              <label
                htmlFor="first-name"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                First name <span className="text-danger">*</span>
              </label>
              <input
                id="first-name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink"
              />
            </div>

            <div>
              <label
                htmlFor="last-name"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                Last name <span className="text-danger">*</span>
              </label>
              <input
                id="last-name"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            <div>
              <label
                htmlFor="dob"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                Date of birth <span className="text-danger">*</span>
              </label>
              <input
                id="dob"
                required
                placeholder="MM/DD/YYYY"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink placeholder:text-subtle"
              />
            </div>

            <div>
              <label
                htmlFor="state"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                State <span className="text-danger">*</span>
              </label>
              <select
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink"
              >
                {US_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            <div>
              <label
                htmlFor="mobile"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                Mobile <span className="text-danger">*</span>
              </label>
              <input
                id="mobile"
                type="tel"
                required
                placeholder="(555) 000-0000"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink placeholder:text-subtle"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold text-copy"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="program"
              className="mb-1.5 block text-xs font-semibold text-copy"
            >
              Program
            </label>
            <select
              id="program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-ink"
            >
              <option value="Semaglutide Weight Loss Program">
                Semaglutide Weight Loss Program
              </option>
              <option value="Tirzepatide Program">Tirzepatide Program</option>
              <option value="Men's TRT Program">Men&apos;s TRT Program</option>
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-copy">
              Language
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs font-medium ${
                  language === "en"
                    ? "border-ink bg-portal-accent-soft/60 text-ink"
                    : "border-border-soft bg-surface text-copy hover:bg-panel/50"
                }`}
              >
                <input
                  type="radio"
                  name="language"
                  checked={language === "en"}
                  onChange={() => setLanguage("en")}
                  className="accent-ink"
                />
                English
              </button>

              <button
                type="button"
                onClick={() => setLanguage("es")}
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs font-medium ${
                  language === "es"
                    ? "border-ink bg-portal-accent-soft/60 text-ink"
                    : "border-border-soft bg-surface text-copy hover:bg-panel/50"
                }`}
              >
                <input
                  type="radio"
                  name="language"
                  checked={language === "es"}
                  onChange={() => setLanguage("es")}
                  className="accent-ink"
                />
                Español
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-danger">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 border-t border-panel pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="h-10 rounded-md border border-border bg-surface px-4 text-xs font-semibold text-copy hover:bg-panel"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-10 rounded-md bg-ink px-4 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Sending invite..." : "Add and send invite"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
