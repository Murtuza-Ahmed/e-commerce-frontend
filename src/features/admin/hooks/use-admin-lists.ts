import { useQuery } from "@tanstack/react-query";
import { auditKeys, catalogKeys, orderKeys, rbacKeys, userKeys } from "@/lib";
import { listAuditLogs, listPermissions, listRoles, listUsers } from "@/api";
import type { ListAuditParams, ListUsersParams } from "@/api";
import type { AuditLog, Paginated, Permission, Product, Role } from "@/types";
import type { Order, User } from "@/types";
import { catalogAdapter } from "@/features/catalog";
import { ordersAdapter } from "@/features/cart";

/**
 * Admin list queries (Phase S3 — React Query pilot, sirf admin lists).
 *
 * Behavior-preserving options: S3 se pehle admin lists har mount par
 * fetch karti theen (skeleton → data, error par fori toast). Pilot
 * wahi behavior rakhta hai:
 * - `retry: false` — error toast pehle ki tarah fori aata hai, retry
 *   backoff ke baad nahi.
 * - `staleTime: 0, gcTime: 0` — har mount par fresh fetch + skeleton,
 *   cache se purani list nahi dikhti. P1/P4 par staleTime tune hoga.
 *
 * Dummy-backed lists (products/orders) `initialData` adapter se leti
 * hain, is liye pehli paint pehle jaisi hai — koi loading flash nahi.
 * P1 par in hooks ke queryFn API calls ban jayenge; screens nahi
 * badlengi.
 */

const liveListOptions = {
  retry: false,
  staleTime: 0,
  gcTime: 0,
} as const;

export function useAdminProducts() {
  return useQuery<Product[]>({
    queryKey: catalogKeys.products(),
    queryFn: async () => catalogAdapter.listProducts(),
    initialData: () => catalogAdapter.listProducts(),
    staleTime: Infinity,
  });
}

export function useAdminOrders() {
  return useQuery<Order[]>({
    queryKey: orderKeys.list(),
    queryFn: async () => ordersAdapter.listOrders(),
    initialData: () => ordersAdapter.listOrders(),
    staleTime: Infinity,
  });
}

export function useAdminUsers(params: ListUsersParams) {
  return useQuery<Paginated<User>>({
    queryKey: userKeys.list(params),
    queryFn: () => listUsers(params),
    ...liveListOptions,
  });
}

export function useAdminRoles() {
  return useQuery<Role[]>({
    queryKey: rbacKeys.roles(),
    queryFn: () => listRoles(),
    ...liveListOptions,
  });
}

export function useAdminPermissions() {
  return useQuery<Permission[]>({
    queryKey: rbacKeys.permissions(),
    queryFn: () => listPermissions(),
    ...liveListOptions,
  });
}

export function useAdminAuditLogs(params: ListAuditParams) {
  return useQuery<Paginated<AuditLog>>({
    queryKey: auditKeys.list(params),
    queryFn: () => listAuditLogs(params),
    ...liveListOptions,
  });
}
