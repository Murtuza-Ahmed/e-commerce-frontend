import { useProducts } from "@/features/catalog";
import { Product } from "@/features/catalog";
import { ProductGrid } from "./ProductGrid";

// "You may also like" for the empty Cart and empty Wishlist states
// (Phase 4B, audit L-7). The picks reuse the homepage Featured curation's
// first four slugs — best-photography sets first — so no new products,
// photos or prices are invented. The homepage itself keeps its own
// FEATURED_SLUGS list (Index.tsx is FROZEN); this mirrors its first four.
const RECOMMENDED_SLUGS = [
  "charcoal-starry-dream-set",
  "faith-blossom-orange",
  "black-abstract-line-art-set",
  "im-not-perfect-set",
];

export function Recommendations() {
  const products = useProducts();
  const recommended = RECOMMENDED_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is Product => Boolean(p),
  );
  if (recommended.length === 0) return null;

  return (
    <section className="mt-16 md:mt-20" aria-label="Recommended products">
      <p className="eyebrow mb-2 text-center">Keep browsing</p>
      <h2 className="section-title text-center mb-8">You may also like</h2>
      <ProductGrid products={recommended} />
    </section>
  );
}
