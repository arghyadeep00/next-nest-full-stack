"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerNestApplication = registerNestApplication;
exports.getNestProvider = getNestProvider;
function registerNestApplication(app) {
    globalThis.nestApplication = app;
}
function getNestProvider(providerToken) {
    const app = globalThis.nestApplication;
    if (!app) {
        throw new Error("Nest application is not available in the server runtime.");
    }
    return app.get(providerToken, { strict: false });
}
