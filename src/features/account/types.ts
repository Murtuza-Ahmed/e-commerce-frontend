/** Account domain types — S2d me src/types se yahan move hue.
 * Definitions byte-identical hain; src/types inhe re-export karta hai
 * taake purane @/types imports chalte rahen. Admin/shared types
 * (Permission, Role, AuditLog, Coupon, Paginated, UploadResult) abhi
 * src/types me hain — admin sub-phase/S3 me tay honge. */

export type UserRole = "super_admin" | "admin" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  emailVerified: boolean;
  isActive: boolean;
  avatarUrl?: string | null;
  createdAt: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
  expiresIn: string;
}

export interface AuthResponse extends TokenPair {
  user: User;
}
