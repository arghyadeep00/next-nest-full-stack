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
    <div style={{ fontFamily: "sans-serif", padding: "2rem", maxWidth: 600 }}>
      <h1>Single Node.js Runtime Check</h1>
      <div
        style={{ padding: "1rem", background: "#f4f4f4", marginBottom: "1rem" }}
      >
        <p>
          <strong>Next.js SSR Process PID:</strong> {nextPid}
        </p>
        <p>
          <strong>NestJS API Process PID:</strong>{" "}
          {backendPid ?? "Click Load Tasks"}
        </p>
        {backendPid && (
          <p
            style={{
              color: nextPid === backendPid ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {nextPid === backendPid
              ? "✅ CONFIRMED: Identical Node.js Runtime!"
              : "❌ Different Processes"}
          </p>
        )}
      </div>

      <button onClick={fetchTasks} style={{ marginBottom: "1rem" }}>
        Load Tasks (GET /api/tasks)
      </button>

      <form onSubmit={createTask} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title (min 3 chars)"
        />
        <button type="submit">Create (POST)</button>
      </form>

      {log && <p style={{ color: "crimson" }}>{log}</p>}
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title}{" "}
            <button onClick={() => router.push(`/task/${t.id}`)}>Show</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
