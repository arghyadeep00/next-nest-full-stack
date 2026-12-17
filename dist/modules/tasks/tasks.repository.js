"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksRepository = void 0;
const common_1 = require("@nestjs/common");
let TasksRepository = class TasksRepository {
    constructor() {
        this.tasks = [{ id: 1, title: "Verify single Node.js PID" }];
    }
    async findAll() {
        console.log("[7. Repository] Querying tasks");
        return this.tasks;
    }
    async findOne(id) {
        console.log("[7. Repository] Querying task by ID");
        return this.tasks.find((task) => task.id === id);
    }
    async save(title) {
        console.log("[7. Repository] Saving task");
        const task = { id: this.tasks.length + 1, title };
        this.tasks.push(task);
        return task;
    }
};
exports.TasksRepository = TasksRepository;
exports.TasksRepository = TasksRepository = __decorate([
    (0, common_1.Injectable)()
], TasksRepository);
