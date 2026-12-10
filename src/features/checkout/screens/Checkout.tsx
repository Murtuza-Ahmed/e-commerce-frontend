import { useCartStore } from "@/features/cart";
import { Link } from "react-router";
import { useState } from "react";
import { SEO } from "@/components/SEO";
import { FormField } from "@/components/ui";
import { CheckoutInput } from "@/lib";
import { formatPrice } from "@/lib";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST, TAX_RATE } from "@/constants";

// Option A (2026-12-09): online ordering is paused until the orders
// backend exists (P1). Checkout renders the cart and totals honestly —
// no simulated order, no fake confirmation, cart is never cleared.
const Checkout = () => {
  const { items, totalPrice } = useCartStore();
  const [form, setForm] = useState<CheckoutInput>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const subtotal = totalPrice();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  const updateField = (field: keyof CheckoutInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center">
        <SEO title="Checkout" />
        <h1 className="text-2xl font-display font-bold mb-4">No items to checkout</h1>
        <p className="text-sm font-body text-muted-foreground mb-8">
          Your cart is empty — add a piece first.
        </p>
        <Link to="/shop" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <SEO title="Checkout" description="Checkout — online orders are coming soon at Al-ucaaz." />
      <p className="eyebrow mb-2">Opening soon</p>
      <h1 className="text-display-2 mb-8">Checkout</h1>

      <div className="card p-6 mb-10">
        <h2 className="font-display font-semibold text-display-4 mb-2">
          Online orders are coming soon
        </h2>
        <p className="text-sm font-body text-muted-foreground">
          We're putting the finishing touches on our store, so online ordering isn't open just yet.
          Your cart is saved — you'll be able to complete your purchase here shortly. Thank you for
          your patience.
        </p>
      </div>

      <ol
        className="flex items-center gap-2 md:gap-4 mb-10 text-xs font-body text-muted-foreground"
        aria-label="Checkout steps"
      >
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
            1
          </span>
          Contact
        </li>
        <li className="divider flex-1" aria-hidden="true" />
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-forest-mist text-primary flex items-center justify-center font-semibold">
            2
          </span>
          Shipping
        </li>
        <li className="divider flex-1" aria-hidden="true" />
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-forest-mist text-primary flex items-center justify-center font-semibold">
            3
          </span>
          Payment
        </li>
      </ol>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Form */}
        <div className="lg:col-span-3 space-y-8">
          <div>
            <h2 className="font-display font-semibold text-display-4 mb-4">Contact Information</h2>
            <FormField
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={updateField("email")}
              autoComplete="email"
              disabled
            />
          </div>

          <div>
            <h2 className="font-display font-semibold text-display-4 mb-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-3">
              <FormField
                placeholder="First name"
                value={form.firstName}
                onChange={updateField("firstName")}
                autoComplete="given-name"
                disabled
              />
              <FormField
                placeholder="Last name"
                value={form.lastName}
                onChange={updateField("lastName")}
                autoComplete="family-name"
                disabled
              />
              <div className="col-span-2">
                <FormField
                  placeholder="Address"
                  value={form.address}
                  onChange={updateField("address")}
                  autoComplete="street-address"
                  disabled
                />
              </div>
              <FormField
                placeholder="City"
                value={form.city}
                onChange={updateField("city")}
                autoComplete="address-level2"
                disabled
              />
              <FormField
                placeholder="Postal code"
                value={form.postalCode}
                onChange={updateField("postalCode")}
                autoComplete="postal-code"
                disabled
              />
              <div className="col-span-2">
                <FormField
                  placeholder="Country"
                  value={form.country}
                  onChange={updateField("country")}
                  autoComplete="country-name"
                  disabled
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display font-semibold text-display-4 mb-4">Payment</h2>
            <div className="card p-6 text-center">
              <p className="text-sm font-body text-muted-foreground">
                Payment will be available when online ordering opens.
              </p>
              <p className="text-xs font-body text-muted-foreground mt-2">
                No payment is taken on this page right now.
              </p>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-28">
            <h2 className="font-display font-semibold text-display-4 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.variant.id} className="flex gap-3">
                  <div className="w-14 h-20 flex-shrink-0 overflow-hidden rounded-sm bg-muted relative">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute -top-1 -right-1 bg-foreground text-background text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-body font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex justify-between items-start">
                    <div>
                      <p className="text-xs font-body font-medium">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground font-body">
                        {item.variant.size} {item.variant.color}
                      </p>
                    </div>
                    <p className="text-xs font-body font-medium">
                      {formatPrice(item.variant.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2 text-sm font-body">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              {tax > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-lg">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="mt-6 rounded-md bg-forest-mist border border-border p-4 text-center">
              <p className="text-sm font-body font-semibold text-primary">
                Online orders are coming soon
              </p>
              <p className="text-xs font-body text-muted-foreground mt-1">
                Ordering opens shortly — your cart stays saved.
              </p>
            </div>
            <Link to="/shop" className="btn-secondary w-full mt-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
