/**
 * Admin sidebar menu config — data-driven nav (label / icon / href /
 * permission flag). `AdminLayout` isi data se sidebar + mobile nav
 * render karta hai; rendering/filtering logic wahan hi rehti hai.
 *
 * `superAdmin: true` wale items sirf super_admin ko dikhte hain
 * (AdminLayout `isSuperAdmin` se filter karta hai). PermissionGate
 * component P4 (admin phase) me ayega — abhi ye flag hi permission
 * marker hai, bilkul pehle jaisa behavior.
 */
import {
  BarChart3,
  FileText,
  LayoutDashboard,
  Package,
  ScrollText,
  Settings,
  Shield,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface AdminNavItem {
  icon: LucideIcon;
  label: string;
  href: string;
  superAdmin?: boolean;
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

export const adminNavGroups: AdminNavGroup[] = [
  {
    label: "Store",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
      { icon: Package, label: "Products", href: "/admin/products" },
      { icon: ShoppingCart, label: "Orders", href: "/admin/orders" },
      { icon: Users, label: "Users", href: "/admin/users" },
    ],
  },
  {
    label: "Content",
    items: [
      { icon: Tag, label: "Coupons", href: "/admin/coupons" },
      { icon: FileText, label: "CMS", href: "/admin/cms" },
      { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
      { icon: Settings, label: "Settings", href: "/admin/settings" },
    ],
  },
  {
    label: "Administration",
    items: [
      { icon: Shield, label: "Roles", href: "/admin/roles", superAdmin: true },
      { icon: ScrollText, label: "Audit Logs", href: "/admin/audit-logs", superAdmin: true },
    ],
  },
];

/** Mobile bottom nav me dikhne wale labels (sidebar ka subset). */
export const adminMobileLabels = [
  "Dashboard",
  "Products",
  "Orders",
  "Users",
  "Coupons",
  "Roles",
  "Audit Logs",
];
