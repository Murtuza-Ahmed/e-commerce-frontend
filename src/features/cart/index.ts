/** Cart feature ki public surface — bahar se sirf yahan se import karen.
 * Lazy routes screens ko direct import karti hain (screens/*), barrel se
 * nahi. Wishlist isi feature me hai — cart+wishlist ek hi shopping-state
 * family hain aur stores sath move hue hain (S2c). */
export { useCartStore } from "./store/cart";
export { useWishlistStore } from "./store/wishlist";
export { CartDrawer } from "./components/CartDrawer";
export { dummyOrders } from "./data/orders";
export { ordersAdapter, dummyOrdersAdapter } from "./data/orders-adapter";
export type { OrdersAdapter } from "./data/orders-adapter";
export type { CartItem, WishlistItem, Order } from "./types";
