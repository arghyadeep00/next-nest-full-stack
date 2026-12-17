"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nextServiceTokens = void 0;
const tasks_service_1 = require("./tasks/tasks.service");
// Add services here. Names and types are derived automatically.
exports.nextServiceTokens = {
    tasks: tasks_service_1.TasksService,
};
