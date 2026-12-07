/**
 * Query-key conventions (Phase S3) — React Query cache keys ki ek hi
 * jagah. Har feature ka apna key factory hai:
 *
 * - `all`     — feature ka root; invalidation yahan se poori feature
 *               cache saaf kar sakti hai.
 * - `lists()` — saari list queries ka prefix.
 * - `list(p)` — ek makhsoos list (params ke sath).
 * - `detail(id)` / `product(slug)` — ek makhsoos record.
 *
 * Keys hamesha array hoti hain aur params aakhir me ek object ki
 * shakal me jate hain, taake cache identity params par depend kare,
 * object ki property order par nahi. Nayi query ho to pehle yahan key
 * add karen, phir hook me istemal karen — string keys kahin aur na
 * likhen. Tafseel STRUCTURE.md ke "API/state layering (S3)" section me.
 */

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface AuditListParams {
  page?: number;
  limit?: number;
  action?: string;
  actor?: string;
  targetId?: string;
}

export const catalogKeys = {
  all: ["catalog"] as const,
  products: () => [...catalogKeys.all, "products"] as const,
  product: (slug: string) => [...catalogKeys.all, "product", slug] as const,
  categories: () => [...catalogKeys.all, "categories"] as const,
  categoryProducts: (slug: string) =>
    [...catalogKeys.all, "category-products", slug] as const,
};

export const orderKeys = {
  all: ["orders"] as const,
  lists: () => [...orderKeys.all, "list"] as const,
  list: () => [...orderKeys.lists()] as const,
};

export const userKeys = {
  all: ["users"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (params: UserListParams) => [...userKeys.lists(), params] as const,
  detail: (id: string) => [...userKeys.all, "detail", id] as const,
};

export const rbacKeys = {
  all: ["rbac"] as const,
  roles: () => [...rbacKeys.all, "roles"] as const,
  permissions: () => [...rbacKeys.all, "permissions"] as const,
};

export const auditKeys = {
  all: ["audit-logs"] as const,
  lists: () => [...auditKeys.all, "list"] as const,
  list: (params: AuditListParams) => [...auditKeys.lists(), params] as const,
};
