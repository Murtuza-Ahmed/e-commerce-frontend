/** Cart domain types — S2c me src/types se yahan move hue.
 * Definitions byte-identical hain; src/types inhe re-export karta hai
 * taake purane @/types imports chalte rahen. */
import type { Product, ProductVariant } from "@/features/catalog/types";

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  total: number;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
}

