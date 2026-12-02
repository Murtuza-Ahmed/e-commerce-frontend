/** Product feature ki public surface — bahar se sirf yahan se import karen.
 * Lazy routes screen ko direct import karti hain (screens/ProductDetail),
 * barrel se nahi, taake sibling code chunk me na kheenche. */
export { ProductCard } from "./components/ProductCard";
export { ProductGrid } from "./components/ProductGrid";
export { QuickView } from "./components/QuickView";
export { Recommendations } from "./components/Recommendations";
export { countAwareGrid } from "./components/grid-columns";
export type { CountAwareGrid } from "./components/grid-columns";
export { SizeGuideModal, SizeGuideTable } from "./components/SizeGuide";
export { default as ProductDetailScreen } from "./screens/ProductDetail";
