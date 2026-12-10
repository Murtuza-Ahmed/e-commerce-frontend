/** Catalog feature ki public surface — bahar se sirf yahan se import karen.
 * Lazy routes screens ko direct import karti hain (screens/*), barrel se
 * nahi, taake sibling screens chunk me na kheenche. Dummy data P1 Catalog
 * API tak yahi rahega. */
export { categories, products } from "./data/products";
export { catalogAdapter, dummyCatalogAdapter } from "./data/catalog-adapter";
export type { CatalogAdapter } from "./data/catalog-adapter";
export {
  useProducts,
  useCategories,
  useProductBySlug,
  useCategoryBySlug,
  useProductsByCategory,
} from "./hooks/use-catalog";
export type { Category, Product, ProductVariant } from "./types";
