/** Zustand stores ki public surface — bahar se sirf yahan se import karen.
 * Teeno stores ab features me hain (auth S2d se features/account me;
 * cart/wishlist S2c se features/cart me); yahan se re-export hote hain
 * taake @/store imports chalte rahen. */
export { useAuthStore, isStaff, isSuperAdmin } from "@/features/account/store/auth";
export { useCartStore } from "@/features/cart/store/cart";
export { useWishlistStore } from "@/features/cart/store/wishlist";
