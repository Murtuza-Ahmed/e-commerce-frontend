/**
 * Shared API response shapes (Phase S3) — wo responses jo ek se zyada
 * domain service istemal karti hai. Domain-specific request/response
 * types apni service file me rehte hain (masalan `ListUsersParams`
 * users.ts me).
 */

/** Backend ka aam `{ message }` response (OTP, password flows waghera). */
export interface MessageResponse {
  message: string;
}
