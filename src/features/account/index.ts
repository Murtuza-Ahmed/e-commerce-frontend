/** Account feature ki public surface — bahar se sirf yahan se import
 * karen. Lazy routes screens ko direct import karti hain (screens/*),
 * barrel se nahi. Auth store ka persist key "al-ucaaz-auth" aur
 * refresh-token handling S2d me bilkul same hai; src/api/auth.ts S3
 * tak wahin rahega. */
export { useAuthStore, isStaff, isSuperAdmin } from "./store/auth";
export { ProtectedRoute, StaffRoute, SuperAdminRoute } from "./components/Guards";
export { useRequireAuth } from "./hooks/use-require-auth";
export type { PendingCartItem } from "./hooks/use-require-auth";
export type { AuthResponse, TokenPair, User, UserRole } from "./types";
