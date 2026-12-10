import { Product } from "@/features/catalog";
import { ProductCard } from "./ProductCard";
import { countAwareGrid } from "./grid-columns";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
}

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const count = products.length;
  if (count === 0) return null;

  // Single product — editorial treatment, never a stretched grid cell
  // (Phase 4A Task 3). The card is centered and capped at max-w-sm, which
  // also keeps the Couple photo (379px source) at ~1:1, not upscaled 2x.
  if (count === 1) {
    return (
      <div className="mx-auto max-w-sm">
        <ProductCard product={products[0]} index={0} />
      </div>
    );
  }

  // Column count follows the item count at every breakpoint (Phase 4A Task 1
  // — see grid-columns.ts for the rule). A lone last card spans its row.
  const { gridClass, lastItemSpanClass } = countAwareGrid(count, columns);
  return (
    <div className={`grid ${gridClass} gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10`}>
      {products.map((product, i) => (
        <ProductCard
          key={product.id}
          product={product}
          index={i}
          className={i === count - 1 ? lastItemSpanClass || undefined : undefined}
        />
      ))}
    </div>
  );
}
