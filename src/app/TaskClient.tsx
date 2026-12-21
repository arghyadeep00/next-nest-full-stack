"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TaskClient({ nextPid }: { nextPid: number }) {
  const [tasks, setTasks] = useState<{ id: number; title: string }[]>([]);
  const [backendPid, setBackendPid] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [log, setLog] = useState("");

  const router = useRouter();

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks", {
      headers: { "x-api-key": "secret-123" },
    });
    const json = await res.json();
    setBackendPid(json.backendPid);
    if (json.success) setTasks(json.data);
  };

  const createTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setLog("");
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "secret-123",
      },
      body: JSON.stringify({ title }),
    });
    const json = await res.json();
    setBackendPid(json.backendPid);
    if (!json.success) {
      setLog(`Filter Caught Error: ${JSON.stringify(json.message)}`);
      return;
    }
    setTitle("");
    fetchTasks();
  };

  return (
    <div className="max-w-[600px] p-8 font-sans">
      <h1 className="mb-4 text-xl font-semibold">
        Single Node.js Runtime Check
      </h1>
      <div className="mb-4 bg-panel p-4">
        <p>
          <strong>Next.js SSR Process PID:</strong> {nextPid}
        </p>
        <p>
          <strong>NestJS API Process PID:</strong>{" "}
          {backendPid ?? "Click Load Tasks"}
        </p>
        {backendPid && (
          <p
            className={
              nextPid === backendPid
                ? "font-bold text-success"
                : "font-bold text-danger"
            }
          >
            {nextPid === backendPid
              ? "✅ CONFIRMED: Identical Node.js Runtime!"
              : "❌ Different Processes"}
          </p>
        )}
      </div>

      <button
        className="mb-4 rounded-md bg-brand-navy px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-link focus-visible:outline-offset-2"
        onClick={fetchTasks}
      >
        Load Tasks (GET /api/tasks)
      </button>

      <form className="flex gap-2" onSubmit={createTask}>
        <input
          className="min-w-0 flex-1 rounded-md border border-border bg-surface px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-link focus-visible:outline-offset-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title (min 3 chars)"
        />
        <button
          className="rounded-md bg-brand-navy px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-link focus-visible:outline-offset-2"
          type="submit"
        >
          Create (POST)
        </button>
      </form>

      {log && <p className="my-3 text-danger">{log}</p>}
      <ul className="mt-4 grid gap-2">
        {tasks.map((t) => (
          <li className="flex items-center justify-between gap-3" key={t.id}>
            {t.title}{" "}
            <button
              className="rounded-md border border-border px-3 py-1 text-copy focus-visible:outline-2 focus-visible:outline-link focus-visible:outline-offset-2"
              onClick={() => router.push(`/task/${t.id}`)}
            >
              Show
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
