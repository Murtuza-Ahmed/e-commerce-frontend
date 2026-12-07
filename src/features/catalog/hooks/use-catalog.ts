import { useMemo } from "react";
import type { Category, Product } from "../types";
import { catalogAdapter } from "../data/catalog-adapter";

/**
 * Catalog data hooks (Phase S3) — customer screens dummy data seedha
 * import karne ke bajaye in hooks se parhti hain. Hooks aaj synchronous
 * hain (dummy adapter fori jawab deta hai), is liye pehli paint aur
 * prerendered HTML bilkul pehle jaisi rehti hai — koi loading state
 * customer screens me nahi aati.
 *
 * P1 Catalog API par ye hooks `useQuery` (catalogKeys ke sath) par
 * shift honge aur adapter API-backed hoga; screens ka code nahi
 * badlega, sirf hooks ke andar loading/error handling add hogi.
 */

export function useProducts(): Product[] {
  return useMemo(() => catalogAdapter.listProducts(), []);
}

export function useCategories(): Category[] {
  return useMemo(() => catalogAdapter.listCategories(), []);
}

export function useProductBySlug(slug: string | undefined): Product | undefined {
  return useMemo(
    () => (slug ? catalogAdapter.getProductBySlug(slug) : undefined),
    [slug]
  );
}

export function useCategoryBySlug(slug: string | undefined): Category | undefined {
  return useMemo(
    () => (slug ? catalogAdapter.getCategoryBySlug(slug) : undefined),
    [slug]
  );
}

export function useProductsByCategory(categorySlug: string | undefined): Product[] {
  return useMemo(
    () =>
      categorySlug ? catalogAdapter.listProductsByCategory(categorySlug) : [],
    [categorySlug]
  );
}
