"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerTasksService = registerTasksService;
exports.getTasksService = getTasksService;
function registerTasksService(service) {
    globalThis.taskService = service;
}
function getTasksService() {
    const taskService = globalThis.taskService;
    if (!taskService) {
        throw new Error("Nest TasksService is not available in the server runtime.");
    }
    return taskService;
}
