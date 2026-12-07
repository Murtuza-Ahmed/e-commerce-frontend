import { Link, useNavigate } from "react-router-dom";
import { useWishlistStore } from "../store/wishlist";
import { useCartStore } from "../store/cart";
import { Heart, ShoppingBag, X } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import { formatPrice } from "@/lib";
import { useRequireAuth } from "@/features/account";
import { countAwareGrid } from "@/features/product";
import { Recommendations } from "@/features/product";

const Wishlist = () => {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);
  const navigate = useNavigate();
  const { requireAuth } = useRequireAuth();

  const handleAddToCart = (item: (typeof items)[number]) => {
    const needsSelection = item.product.variants.some((v) => v.size || v.color);
    if (needsSelection) {
      // Products with size/color options need the user to pick a variant first
      navigate(`/product/${item.product.slug}`);
      return;
    }
    // Cart me add sirf logged-in user ke liye — guest pehle login kare
    if (
      !requireAuth({ slug: item.product.slug, variantId: item.product.variants[0].id, quantity: 1 })
    ) {
      toast.info("Please login first — the item will be added to your cart after login");
      return;
    }
    addToCart(item.product, item.product.variants[0], 1);
    toast.success("Added to cart");
  };

  if (items.length === 0) {
    return (
      <div className="container py-16 md:py-20">
        <SEO title="Wishlist" />
        <div className="max-w-md mx-auto text-center card px-6 py-14">
          <div className="empty-state-icon">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-display font-semibold text-display-4 mb-3">Your wishlist is empty</h1>
          <p className="text-sm font-body text-muted-foreground mb-8">
            Save items you love for later.
          </p>
          <Link to="/shop" className="btn-primary">
            Browse Collection
          </Link>
        </div>
        {/* Recommendations (Phase 4B, audit L-7): existing products only. */}
        <Recommendations />
      </div>
    );
  }

  // Grid columns follow the item count (Phase 4A — same shared rule as
  // ProductGrid): 2 saved items render 2-up at every width, never 2 cards
  // in a 4-column grid; a single saved item is centered and width-capped.
  const { gridClass, lastItemSpanClass } = countAwareGrid(items.length, 4);

  return (
    <div className="container py-8 md:py-12">
      <SEO title="Wishlist" description="Your saved items at Al-ucaaz." />
      <p className="eyebrow mb-2">Saved for later</p>
      <h1 className="text-display-2 mb-2">Wishlist</h1>
      <p className="text-small text-muted-foreground mb-8">
        {items.length} saved item{items.length !== 1 ? "s" : ""}
      </p>

      <div
        className={`grid ${gridClass} gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 ${items.length === 1 ? "mx-auto max-w-sm" : ""}`}
      >
        <AnimatePresence>
          {items.map((item, i) => {
            // Truthful label (Phase 4B, audit M-3): handleAddToCart navigates
            // to the product page when a size/color must be chosen first, so
            // the button must say that — "Add to Cart" would overpromise.
            // Every current product has sized variants, so this is
            // "Choose Size" in practice; a size-less product keeps the
            // direct "Add to Cart" label.
            const needsSelection = item.product.variants.some((v) => v.size || v.color);
            return (
              <motion.div
                key={item.product.id}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
                className={`group ${i === items.length - 1 ? lastItemSpanClass : ""}`}
              >
                <div className="product-frame">
                  <Link to={`/product/${item.product.slug}`}>
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="absolute top-3 right-3 icon-btn-overlay"
                    aria-label={`Remove ${item.product.name} from wishlist`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {/* Always visible (Phase 4B, audit M-3): the old
                    md:opacity-0 md:group-hover:opacity-100 hid the only
                    action on touch tablets, where there is no hover. */}
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full min-h-11 flex items-center justify-center gap-2 bg-background/90 backdrop-blur-sm py-3 rounded-sm text-xs font-body font-semibold tracking-wider uppercase"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {needsSelection ? "Choose Size" : "Add to Cart"}
                    </button>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <p className="text-xs text-muted-foreground font-body tracking-wide uppercase">
                    {item.product.brand}
                  </p>
                  <Link to={`/product/${item.product.slug}`}>
                    <h3 className="product-title">{item.product.name}</h3>
                  </Link>
                  <p className="text-price">{formatPrice(item.product.basePrice)}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;
