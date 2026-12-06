/**
 * Route configuration — storefront / admin areas ki route tables.
 *
 * `App.tsx` in arrays ko JSX `<Route>` tree me map karta hai; layout
 * nesting (`Layout` wrapper, `/admin` parent + `Outlet`) aur guards
 * (`ProtectedRoute` / `StaffRoute` / `SuperAdminRoute`) bilkul pehle
 * jaisi hain — sirf route definitions yahan ikathi ho gayi hain.
 * Lazy screens `screens.ts` me hain.
 *
 * Note: `src/prerender-entry.tsx` SSR ke liye storefront paths ki static
 * copy rakhta hai (lazy + renderToString sirf fallback deta hai).
 * Storefront route add/change karte waqt wahan bhi update karen.
 */
import { createElement } from "react";
import type { RouteObject } from "react-router-dom";
import { ProtectedRoute, SuperAdminRoute } from "@/features/account";
import {
  AdminAuditLogs,
  AdminDashboard,
  AdminOrders,
  AdminPlaceholder,
  AdminProducts,
  AdminRoles,
  AdminUsers,
  Auth,
  Cart,
  Category,
  Checkout,
  Index,
  NotFound,
  ProductDetail,
  Search,
  Shop,
  UserDashboard,
  Wishlist,
} from "./screens";

/** Customer routes — `Layout` wrapper ke andar render hoti hain. */
export const storefrontRoutes: RouteObject[] = [
  { path: "/", element: createElement(Index) },
  { path: "/shop", element: createElement(Shop) },
  { path: "/product/:slug", element: createElement(ProductDetail) },
  { path: "/category/:slug", element: createElement(Category) },
  { path: "/cart", element: createElement(Cart) },
  { path: "/wishlist", element: createElement(Wishlist) },
  { path: "/auth", element: createElement(Auth) },
  {
    path: "/checkout",
    element: createElement(ProtectedRoute, null, createElement(Checkout)),
  },
  { path: "/search", element: createElement(Search) },
  {
    path: "/dashboard",
    element: createElement(ProtectedRoute, null, createElement(UserDashboard)),
  },
];

/** Admin child routes — `/admin` parent (StaffRoute + AdminLayout) ke andar. */
export const adminRoutes: RouteObject[] = [
  { index: true, element: createElement(AdminDashboard) },
  { path: "products", element: createElement(AdminProducts) },
  { path: "orders", element: createElement(AdminOrders) },
  { path: "users", element: createElement(AdminUsers) },
  {
    path: "roles",
    element: createElement(SuperAdminRoute, null, createElement(AdminRoles)),
  },
  {
    path: "audit-logs",
    element: createElement(SuperAdminRoute, null, createElement(AdminAuditLogs)),
  },
  { path: "coupons", element: createElement(AdminPlaceholder) },
  { path: "cms", element: createElement(AdminPlaceholder) },
  { path: "analytics", element: createElement(AdminPlaceholder) },
  { path: "settings", element: createElement(AdminPlaceholder) },
];

/** Catch-all — koi route match na ho to NotFound. */
export const notFoundRoute: RouteObject = { path: "*", element: createElement(NotFound) };
