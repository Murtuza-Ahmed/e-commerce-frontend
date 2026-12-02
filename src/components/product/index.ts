/** S2a shim barrel — product feature ab src/features/product me hai.
 * Naya code @/features/product se import kare; ye shim purane imports ko
 * chalata rakhta hai (screen ko chunk me kheenche baghair, direct paths se). */
export { ProductCard } from "@/features/product/components/ProductCard";
export { ProductGrid } from "@/features/product/components/ProductGrid";
export { QuickView } from "@/features/product/components/QuickView";
export { Recommendations } from "@/features/product/components/Recommendations";
export { countAwareGrid } from "@/features/product/components/grid-columns";
export type { CountAwareGrid } from "@/features/product/components/grid-columns";
