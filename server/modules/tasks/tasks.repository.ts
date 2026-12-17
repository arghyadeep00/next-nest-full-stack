import { Injectable } from "@nestjs/common";

export interface Task {
  id: number;
  title: string;
}

@Injectable()
export class TasksRepository {
  private tasks: Task[] = [{ id: 1, title: "Verify single Node.js PID" }];

  async findAll(): Promise<Task[]> {
    console.log("[7. Repository] Querying tasks");
    return this.tasks;
  }

  async findOne(id: number): Promise<Task | undefined> {
    console.log("[7. Repository] Querying task by ID");
    return this.tasks.find((task) => task.id === id);
  }

  async save(title: string): Promise<Task> {
    console.log("[7. Repository] Saving task");
    const task = { id: this.tasks.length + 1, title };
    this.tasks.push(task);
    return task;
  }
}
