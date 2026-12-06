/**
 * Lazy-loaded route screens — code splitting ke liye har screen apne
 * chunk me. Screens direct import hoti hain (barrels se nahi) taake
 * sibling screens ek hi chunk me na kheench jayen.
 */
import { lazy } from "react";

export const Index = lazy(() => import("../pages/Index"));
export const Shop = lazy(() => import("../features/catalog/screens/Shop"));
export const ProductDetail = lazy(() => import("../features/product/screens/ProductDetail"));
export const Cart = lazy(() => import("../features/cart/screens/Cart"));
export const Wishlist = lazy(() => import("../features/cart/screens/Wishlist"));
export const Auth = lazy(() => import("../features/account/screens/Auth"));
export const Checkout = lazy(() => import("../features/checkout/screens/Checkout"));
export const Search = lazy(() => import("../features/catalog/screens/Search"));
export const Category = lazy(() => import("../features/catalog/screens/Category"));
export const UserDashboard = lazy(() => import("../features/account/screens/UserDashboard"));
export const AdminLayout = lazy(() => import("../pages/admin/AdminLayout"));
export const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));
export const AdminProducts = lazy(() => import("../pages/admin/AdminProducts"));
export const AdminOrders = lazy(() => import("../pages/admin/AdminOrders"));
export const AdminUsers = lazy(() => import("../pages/admin/AdminUsers"));
export const AdminRoles = lazy(() => import("../pages/admin/AdminRoles"));
export const AdminAuditLogs = lazy(() => import("../pages/admin/AdminAuditLogs"));
export const AdminPlaceholder = lazy(() => import("../pages/admin/AdminPlaceholder"));
export const NotFound = lazy(() => import("../pages/NotFound"));
