/** Shared types ki public surface. Catalog domain types (Product,
 * ProductVariant, Category) S2b se src/features/catalog/types.ts me,
 * cart domain types (CartItem, WishlistItem, Order) S2c se
 * src/features/cart/types.ts me aur account domain types (User,
 * UserRole, TokenPair, AuthResponse) S2d se
 * src/features/account/types.ts me hain; yahan se re-export hote hain
 * taake @/types imports na tooten. Neeche wale admin/shared types
 * (Paginated, Permission, Role, AuditLog, UploadResult, Coupon) abhi
 * yahin hain — admin sub-phase/S3 me tay honge. */

export type { Category, Product, ProductVariant } from "@/features/catalog/types";
export type { CartItem, Order, WishlistItem } from "@/features/cart/types";
export type { AuthResponse, TokenPair, User, UserRole } from "@/features/account/types";

export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export interface Permission {
  id: string;
  key: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string | null;
  level: number;
  isSystem: boolean;
  permissions?: Permission[];
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  targetType?: string | null;
  targetId?: string | null;
  details?: Record<string, unknown> | null;
  createdAt: string;
}

export interface UploadResult {
  url: string;
  publicId: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}
