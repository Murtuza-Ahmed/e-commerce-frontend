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
export const AdminLayout = lazy(() => import("../features/admin/components/AdminLayout"));
export const AdminDashboard = lazy(() => import("../features/admin/screens/AdminDashboard"));
export const AdminProducts = lazy(() => import("../features/admin/screens/AdminProducts"));
export const AdminOrders = lazy(() => import("../features/admin/screens/AdminOrders"));
export const AdminUsers = lazy(() => import("../features/admin/screens/AdminUsers"));
export const AdminRoles = lazy(() => import("../features/admin/screens/AdminRoles"));
export const AdminAuditLogs = lazy(() => import("../features/admin/screens/AdminAuditLogs"));
export const AdminPlaceholder = lazy(() => import("../features/admin/screens/AdminPlaceholder"));
export const NotFound = lazy(() => import("../pages/NotFound"));
