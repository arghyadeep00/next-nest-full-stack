"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerNextServices = registerNextServices;
exports.getNextService = getNextService;
const tasks_service_1 = require("./modules/tasks/tasks.service");
const nextServiceTokens = {
    tasks: tasks_service_1.TasksService,
};
function registerNextServices(app) {
    const services = {};
    for (const [name, token] of Object.entries(nextServiceTokens)) {
        services[name] = app.get(token, { strict: false });
    }
    globalThis.__nextServices = services;
}
function getNextService(name) {
    const service = globalThis.__nextServices?.[name];
    if (!service) {
        throw new Error(`Service "${String(name)}" is not registered on globalThis.`);
    }
    return service;
}
