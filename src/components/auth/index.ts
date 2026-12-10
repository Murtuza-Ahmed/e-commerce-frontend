/** Auth components ki public surface — bahar se sirf yahan se import karen.
 * Guards S2d se features/account me hain; yahan se re-export hote hain
 * taake @/components/auth imports chalte rahen. */
export { ProtectedRoute, StaffRoute, SuperAdminRoute } from "@/features/account/components/Guards";
