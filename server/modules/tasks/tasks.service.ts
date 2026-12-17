import { Injectable } from "@nestjs/common";
import { TasksRepository } from "./tasks.repository";

@Injectable()
export class TasksService {
  constructor(private readonly repo: TasksRepository) {}

  getTasks() {
    console.log("[6. Service] getTasks()");
    return this.repo.findAll();
  }

  getTask(id: number) {
    console.log("[6. Service] getTask()");
    return this.repo.findOne(id);
  }

  createTask(title: string) {
    console.log("[6. Service] createTask()");
    return this.repo.save(title);
  }
}
