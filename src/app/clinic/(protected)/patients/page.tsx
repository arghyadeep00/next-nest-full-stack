"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IconPlus, IconSend, IconUpload } from "@tabler/icons-react";
import PatientsTable from "../../../../components/clinic/clinic-patients/patients-table";
import PatientsToolbar from "../../../../components/clinic/clinic-patients/patients-toolbar";
import type {
  PaginatedPatientsResponse,
  PatientQueueFilter,
} from "../../../../components/clinic/clinic-patients/types";
import { fetchPatients } from "../../../../lib/api/clinic/patients";
import SendMagicLinkModal from "@/components/clinic/clinic-patients/send-magic-link-modal";
import AddPatientModal from "@/components/clinic/clinic-patients/add-patient-modal";

const EMPTY_RESPONSE: PaginatedPatientsResponse = {
  data: [],
  meta: { page: 1, limit: 20, total: 0, totalPages: 1 },
  counts: { all: 0, needsAction: 0, refillDue14d: 0, formsPending: 0 },
  facets: { programs: [], providers: [], states: [] },
};

export default function ClinicPatientsPage() {
  const router = useRouter();

  const [queue, setQueue] = useState<PatientQueueFilter>("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [program, setProgram] = useState("");
  const [provider, setProvider] = useState("");
  const [state, setState] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [magicLinkOpen, setMagicLinkOpen] = useState(false);
  const [addPatientOpen, setAddPatientOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const [payload, setPayload] =
    useState<PaginatedPatientsResponse>(EMPTY_RESPONSE);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setDebouncedSearch(searchInput);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (controller.signal.aborted) return;
      setIsLoading(true);
      setError("");
    });

    fetchPatients(
      {
        page,
        limit,
        queue,
        search: debouncedSearch,
        program,
        provider,
        state,
        sortBy: "lastActivity",
        sortOrder: "desc",
      },
      controller.signal,
    )
      .then((res) => setPayload(res))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to load patients.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [
    page,
    limit,
    queue,
    debouncedSearch,
    program,
    provider,
    state,
    reloadToken,
  ]);

  return (
    <section className="space-y-5 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">Patients</h2>
          <p className="text-xs text-muted">
            Everyone enrolled at Wellness Spot. Click a patient to open their
            record.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-semibold text-copy hover:bg-panel"
          >
            <IconUpload className="size-4" stroke={1.75} />
            Bulk import
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-semibold text-copy hover:bg-panel"
            onClick={() => setMagicLinkOpen(true)}
          >
            <IconSend className="size-4" stroke={1.75} />
            Send magic link
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-3.5 text-xs font-semibold text-white hover:opacity-90"
            onClick={() => setAddPatientOpen(true)}
          >
            <IconPlus className="size-4" stroke={1.75} />
            Add patient
          </button>
        </div>
      </div>

      <PatientsToolbar
        counts={payload.counts}
        queue={queue}
        search={searchInput}
        program={program}
        provider={provider}
        state={state}
        programs={payload.facets.programs}
        providers={payload.facets.providers}
        states={payload.facets.states}
        onQueueChange={(next) => {
          setPage(1);
          setQueue(next);
        }}
        onSearchChange={setSearchInput}
        onProgramChange={(next) => {
          setPage(1);
          setProgram(next);
        }}
        onProviderChange={(next) => {
          setPage(1);
          setProvider(next);
        }}
        onStateChange={(next) => {
          setPage(1);
          setState(next);
        }}
      />

      {error && (
        <div
          role="alert"
          className="rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-xs text-danger"
        >
          {error}
        </div>
      )}

      <PatientsTable
        rows={payload.data}
        isLoading={isLoading}
        page={payload.meta.page}
        limit={payload.meta.limit}
        total={payload.meta.total}
        totalPages={payload.meta.totalPages}
        onPageChange={setPage}
        onLimitChange={(nextLimit) => {
          setPage(1);
          setLimit(nextLimit);
        }}
        onRowClick={(patient) => router.push(`/clinic/patients/${patient.id}`)}
      />

      <SendMagicLinkModal
        open={magicLinkOpen}
        onClose={() => setMagicLinkOpen(false)}
        onSent={(msg) => setToast(msg)}
      />

      <AddPatientModal
        open={addPatientOpen}
        onClose={() => setAddPatientOpen(false)}
        onCreated={(msg) => {
          setToast(msg);
          setPage(1);
          setReloadToken((n) => n + 1);
        }}
      />
    </section>
  );
}
