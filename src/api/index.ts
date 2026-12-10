/**
 * API services ki public surface — bahar se sirf yahan se import karen.
 * Namespace exports un jagahon ke liye hain jahan poora module chahiye
 * (masalan `authApi.login(...)`).
 */
export * from "./types";
export * from "./auth";
export * from "./users";
export * from "./rbac";
export * from "./audit";
export * from "./uploads";
export * as authApi from "./auth";
export * as usersApi from "./users";
export * as rbacApi from "./rbac";
export * as auditApi from "./audit";
export * as uploadsApi from "./uploads";
