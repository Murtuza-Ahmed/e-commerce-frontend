import type { Category, Product } from "../types";
import { categories, products } from "./products";

/**
 * Catalog data adapter (Phase S3) — screens aur dummy data ke darmiyan
 * ek typed boundary. Aaj ki implementation dummy data
 * (`data/products.ts`) parhti hai; P1 Catalog API par sirf
 * `catalogAdapter` ki implementation API-backed adapter se badlegi —
 * hooks aur screens ko haath nahi lagega.
 *
 * Dummy data file (`data/products.ts`) is phase me byte-identical
 * rehti hai: build scripts (prerender/sitemap) usi file ko path aur
 * `export const categories` / `export const products` markers se
 * parhte hain, is liye data file na move hoti hai na uske exports
 * badalte hain.
 */
export interface CatalogAdapter {
  listProducts(): Product[];
  listCategories(): Category[];
  getProductBySlug(slug: string): Product | undefined;
  getCategoryBySlug(slug: string): Category | undefined;
  listProductsByCategory(categorySlug: string): Product[];
}

export const dummyCatalogAdapter: CatalogAdapter = {
  listProducts: () => products,
  listCategories: () => categories,
  getProductBySlug: (slug) => products.find((p) => p.slug === slug),
  getCategoryBySlug: (slug) => categories.find((c) => c.slug === slug),
  listProductsByCategory: (categorySlug) =>
    products.filter((p) => p.categorySlug === categorySlug),
};

/** P1 swap point: Catalog API adapter yahan lagega. */
export const catalogAdapter: CatalogAdapter = dummyCatalogAdapter;
