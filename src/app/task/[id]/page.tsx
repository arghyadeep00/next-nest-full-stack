import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getNextService } from "../../../../server/next-services";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Loading task...</p>}>
      <TaskDetails params={params} />
    </Suspense>
  );
}

async function TaskDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const taskId = Number(id);
  if (!Number.isInteger(taskId)) notFound();

  const taskService = await getNextService("tasks");
  const task = await taskService.getTask(taskId);

  if (!task) notFound();

  return (
    <div>
      <h2>Task {task.id}</h2>
      <p>{task.title}</p>
    </div>
  );
}
