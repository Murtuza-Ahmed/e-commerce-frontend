import { useParams, Link } from "react-router-dom";
import { useCategoryBySlug, useProductsByCategory } from "../hooks/use-catalog";
import { ProductGrid } from "@/features/product";
import { ChevronRight, SearchX } from "lucide-react";
import { SEO } from "@/components/SEO";
import { SITE_URL } from "@/constants";

const Category = () => {
  const { slug } = useParams();
  const category = useCategoryBySlug(slug);
  const categoryProducts = useProductsByCategory(slug);

  if (!category) {
    return (
      <div className="container py-20 text-center">
        <SEO title="Category Not Found" />
        <h1 className="text-display-3 mb-4">Category not found</h1>
        <p className="text-sm font-body text-muted-foreground mb-8">
          This collection doesn&apos;t exist or has been moved.
        </p>
        <Link to="/shop" className="btn-primary">
          Browse All
        </Link>
      </div>
    );
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `${SITE_URL}/category/${category.slug}`,
      },
    ],
  };

  return (
    <div>
      <SEO
        title={category.name}
        description={category.description}
        image={category.image}
        schema={breadcrumbSchema}
      />

      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
        {/* Gradient scrim (Phase 4A — audit M-2): the old flat bg-background/85
            washed the photo out to a ghost. The scrim is solid ivory behind
            the left-aligned text and fades to the photo on the right, so the
            photography visibly contributes while the text stays readable.
            Stronger wash on mobile, where the text spans the full width. */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40 md:via-background/60 md:to-background/10" />
        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <nav className="breadcrumb mb-3" aria-label="Breadcrumb">
              <Link to="/" className="breadcrumb-link">
                Home
              </Link>
              <ChevronRight className="w-3 h-3" />
              <Link to="/shop" className="breadcrumb-link">
                Shop
              </Link>
              <ChevronRight className="w-3 h-3" />
              <span className="breadcrumb-current" aria-current="page">
                {category.name}
              </span>
            </nav>
            <p className="eyebrow mb-2">Collection</p>
            <h1 className="text-display-2 text-foreground">{category.name}</h1>
            <p className="text-body text-foreground/70 mt-2 max-w-xl">{category.description}</p>
          </div>
        </div>
      </div>

      <div className="container py-8 md:py-12">
        <p className="text-small text-muted-foreground mb-8 pb-4 border-b border-border">
          {categoryProducts.length} piece{categoryProducts.length === 1 ? "" : "s"}
        </p>
        {categoryProducts.length > 0 ? (
          <>
            {/* Column count is owned by ProductGrid now (Phase 4A): it follows
                the item count at every breakpoint, and a single product gets
                the centered editorial treatment instead of a grid cell. */}
            <ProductGrid products={categoryProducts} />
            {categoryProducts.length === 1 && (
              <div className="mt-10 text-center">
                <Link to="/shop" className="link">
                  Browse All Night Suits
                  <ChevronRight className="ml-1 inline w-4 h-4" />
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 md:py-24 bg-card border border-border rounded-md shadow-card">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-forest-mist flex items-center justify-center">
              <SearchX className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display font-semibold text-display-4 mb-2">Nothing here yet</h2>
            <p className="text-sm font-body text-muted-foreground mb-8">
              This collection is empty for now — explore the rest of the shop instead.
            </p>
            <Link to="/shop" className="btn-primary">
              Browse All Night Suits
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
