"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiSuccess = apiSuccess;
exports.apiError = apiError;
function apiSuccess(data, message) {
    return {
        success: true,
        ...(message !== undefined && { message }),
        ...(data !== undefined && { data }),
    };
}
function apiError(statusCode, message) {
    return { success: false, statusCode, message };
}
