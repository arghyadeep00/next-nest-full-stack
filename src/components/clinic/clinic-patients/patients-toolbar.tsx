"use client";

import { IconSearch } from "@tabler/icons-react";
import type { PatientCounts, PatientQueueFilter } from "./types";

type PatientsToolbarProps = {
  counts: PatientCounts;
  queue: PatientQueueFilter;
  search: string;
  program: string;
  provider: string;
  state: string;
  programs: string[];
  providers: string[];
  states: string[];
  onQueueChange: (queue: PatientQueueFilter) => void;
  onSearchChange: (value: string) => void;
  onProgramChange: (value: string) => void;
  onProviderChange: (value: string) => void;
  onStateChange: (value: string) => void;
};

export default function PatientsToolbar({
  counts,
  queue,
  search,
  program,
  provider,
  state,
  programs,
  providers,
  states,
  onQueueChange,
  onSearchChange,
  onProgramChange,
  onProviderChange,
  onStateChange,
}: PatientsToolbarProps) {
  const tabs: { key: PatientQueueFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "needs_action", label: "Needs action", count: counts.needsAction },
    {
      key: "refill_due_14d",
      label: "Refill due in 14 days",
      count: counts.refillDue14d,
    },
    {
      key: "forms_pending",
      label: "Forms pending",
      count: counts.formsPending,
    },
  ];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = queue === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onQueueChange(tab.key)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-border-soft bg-surface text-copy hover:bg-panel"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                  active ? "bg-white/15 text-white" : "bg-panel text-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="relative w-[260px]">
            <span className="sr-only">Search name, phone or email</span>
            <IconSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              stroke={1.75}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Name, phone or email"
              className="h-9 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-xs text-ink placeholder:text-subtle focus:border-portal-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
            />
          </label>

          <select
            aria-label="Filter by program"
            value={program}
            onChange={(e) => onProgramChange(e.target.value)}
            className="h-9 rounded-md border border-border bg-surface px-3 text-xs font-medium text-copy"
          >
            <option value="">Program: All</option>
            {programs.map((item) => (
              <option key={item} value={item}>
                Program: {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by provider"
            value={provider}
            onChange={(e) => onProviderChange(e.target.value)}
            className="h-9 rounded-md border border-border bg-surface px-3 text-xs font-medium text-copy"
          >
            <option value="">Provider: Any</option>
            {providers.map((item) => (
              <option key={item} value={item}>
                Provider: {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by state"
            value={state}
            onChange={(e) => onStateChange(e.target.value)}
            className="h-9 rounded-md border border-border bg-surface px-3 text-xs font-medium text-copy"
          >
            <option value="">State: Any</option>
            {states.map((item) => (
              <option key={item} value={item}>
                State: {item}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-muted">Sorted by last activity</p>
      </div>
    </div>
  );
}
