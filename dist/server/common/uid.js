"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUid = createUid;
exports.isUidCollision = isUidCollision;
exports.withUidRetry = withUidRetry;
const nanoid_1 = require("nanoid");
function createUid() {
    return (0, nanoid_1.nanoid)(8);
}
function isUidCollision(error) {
    if (!error ||
        typeof error !== "object" ||
        !("code" in error) ||
        error.code !== "P2002")
        return false;
    const meta = "meta" in error && error.meta && typeof error.meta === "object"
        ? error.meta
        : {};
    const adapter = meta.driverAdapterError;
    const constraint = adapter?.cause?.constraint;
    const target = meta.target ?? constraint?.fields ?? constraint?.index;
    if (Array.isArray(target))
        return target.length === 1 && target[0] === "uid";
    return (typeof target === "string" &&
        (target === "uid" ||
            /^(admin|admin_session|platform_admin_login_attempt|country|state|pharmacy|pharmacy_location|pharmacy_service_area)_uid_key$/.test(target)));
}
async function withUidRetry(operation) {
    for (let attempt = 0;; attempt++) {
        try {
            return await operation();
        }
        catch (error) {
            if (attempt >= 2 || !isUidCollision(error))
                throw error;
        }
    }
}
