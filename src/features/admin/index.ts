/** Admin feature ki public surface — bahar se sirf yahan se import
 * karen. Lazy routes screens ko direct import karti hain (screens/*,
 * components/AdminLayout), barrel se nahi. Menu config
 * (admin-menu.ts) S1 se data-driven hai; PermissionGate P4 me aayega,
 * is phase me nahi. src/api/* S3 tak wahin rahega. */
export { adminMobileLabels, adminNavGroups } from "./admin-menu";
export type { AdminNavGroup, AdminNavItem } from "./admin-menu";
export type { AuditLog, Coupon, Permission, Role, UploadResult } from "./types";
export {
  useAdminProducts,
  useAdminOrders,
  useAdminUsers,
  useAdminRoles,
  useAdminPermissions,
  useAdminAuditLogs,
} from "./hooks/use-admin-lists";
export { ProductForm } from "./components/ProductForm";
export type { ProductFormProps } from "./components/ProductForm";
export {
  productFormSchema,
  productVariantSchema,
  emptyProductFormValues,
  productToFormValues,
  formValuesToProductDraft,
  slugify,
  PRODUCT_SIZES,
  PRODUCT_STATUSES,
} from "./product-form";
export type {
  ProductFormValues,
  ProductVariantFormValues,
  ProductDraftInput,
  ProductSize,
  ProductStatus,
} from "./product-form";
