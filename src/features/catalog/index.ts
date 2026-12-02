/** Catalog feature ki public surface — bahar se sirf yahan se import karen.
 * Lazy routes screens ko direct import karti hain (screens/*), barrel se
 * nahi, taake sibling screens chunk me na kheenche. Dummy data P1 Catalog
 * API tak yahi rahega. */
export { categories, dummyOrders, products } from "./data/products";
export type { Category, Product, ProductVariant } from "./types";
