/** Admin feature ki public surface — bahar se sirf yahan se import
 * karen. Lazy routes screens ko direct import karti hain (screens/*,
 * components/AdminLayout), barrel se nahi. Menu config
 * (admin-menu.ts) S1 se data-driven hai; PermissionGate P4 me aayega,
 * is phase me nahi. src/api/* S3 tak wahin rahega. */
export { adminMobileLabels, adminNavGroups } from "./admin-menu";
export type { AdminNavGroup, AdminNavItem } from "./admin-menu";
export type { AuditLog, Coupon, Permission, Role, UploadResult } from "./types";
