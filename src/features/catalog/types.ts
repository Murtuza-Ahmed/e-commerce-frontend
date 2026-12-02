/** Catalog domain types — S2b me src/types se yahan move hue.
 * Definitions byte-identical hain; src/types inhe re-export karta hai
 * taake purane @/types imports (homepage, stores) chalte rahen. */

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  images: string[];
  category: string;
  categorySlug: string;
  brand: string;
  variants: ProductVariant[];
  basePrice: number;
  compareAtPrice?: number;
  tags: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isSale?: boolean;
  isFlashSale?: boolean;
  /** Card/gallery crop hint for wide (detail-card) photos, e.g. model on the right. */
  imageFocus?: "center" | "right";
  /** Per-image fit for the detail gallery: detail cards read better with "contain". */
  imagesFit?: ("cover" | "contain")[];
  /** Free delivery promo for this product. */
  freeDelivery?: boolean;
  /** Only filled in where the product's detail card states fabric/fit/contents. */
  details?: {
    fabric?: string;
    fit?: string;
    includes?: string[];
    care?: string[];
  };
  status: 'active' | 'draft' | 'scheduled';
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  shortLabel?: string;
  image: string;
  description: string;
  productCount: number;
}
