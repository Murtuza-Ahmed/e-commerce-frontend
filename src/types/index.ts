/** Shared types ki public surface. Catalog domain types (Product,
 * ProductVariant, Category) S2b se src/features/catalog/types.ts me,
 * cart domain types (CartItem, WishlistItem, Order) S2c se
 * src/features/cart/types.ts me, account domain types (User,
 * UserRole, TokenPair, AuthResponse) S2d se
 * src/features/account/types.ts me aur admin domain types
 * (Permission, Role, AuditLog, UploadResult, Coupon) S2 admin
 * sub-phase se src/features/admin/types.ts me hain; yahan se
 * re-export hote hain taake @/types imports na tooten. Paginated
 * shared hai, is liye yahin rehta hai. */

export type { Category, Product, ProductVariant } from "@/features/catalog/types";
export type { CartItem, Order, WishlistItem } from "@/features/cart/types";
export type { AuthResponse, TokenPair, User, UserRole } from "@/features/account/types";
export type { AuditLog, Coupon, Permission, Role, UploadResult } from "@/features/admin/types";

export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}
