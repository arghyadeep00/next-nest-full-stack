import {
  Body,
  Controller,
  Get,
  Post,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { ApiKeyGuard } from "../../common/api-key.guard";
import { TransformInterceptor } from "../../common/transform.interceptor";
import { HttpExceptionFilter } from "../../common/http-exception.filter";

@Controller("api/tasks")
@UseGuards(ApiKeyGuard)
@UseInterceptors(TransformInterceptor)
@UseFilters(HttpExceptionFilter)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll() {
    console.log("[5. Controller] GET /api/tasks");
    return this.tasksService.getTasks();
  }

  @Post()
  create(@Body(new ValidationPipe({ whitelist: true })) dto: CreateTaskDto) {
    console.log("[5. Controller] POST /api/tasks🤣");
    return this.tasksService.createTask(dto.title);
  }
}
