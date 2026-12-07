import { describe, it, expect } from "vitest";
import {
  emptyProductFormValues,
  formValuesToProductDraft,
  productFormSchema,
  productToFormValues,
  slugify,
} from "@/features/admin";
import { products } from "@/features/catalog";

describe("productFormSchema", () => {
  it("valid product accept karta hai", () => {
    const r = productFormSchema.safeParse({
      name: "Test Night Suit",
      slug: "test-night-suit",
      shortDescription: "Short",
      description: "Long description",
      categorySlug: "womens",
      brand: "Al-ucaaz",
      basePrice: 2499,
      compareAtPrice: 4998,
      status: "active",
      tagsText: "night suit, cotton",
      variants: [{ size: "M", price: 2499, stock: 10, sku: "TEST-M" }],
    });
    expect(r.success).toBe(true);
  });

  it("khali form reject karta hai (name/slug/price/variant sku)", () => {
    const r = productFormSchema.safeParse(emptyProductFormValues());
    expect(r.success).toBe(false);
    if (!r.success) {
      const paths = r.error.issues.map((i) => i.path.join("."));
      expect(paths).toContain("name");
      expect(paths).toContain("slug");
      expect(paths).toContain("basePrice");
      expect(paths).toContain("variants.0.sku");
    }
  });

  it("ghalat slug reject karta hai", () => {
    const base = productToFormValues(products[0]);
    const r = productFormSchema.safeParse({ ...base, slug: "Bad Slug!" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.error.issues.some((i) => i.path.includes("slug"))).toBe(true);
    }
  });

  it("compareAtPrice basePrice se kam ho to reject karta hai", () => {
    const base = productToFormValues(products[0]);
    const r = productFormSchema.safeParse({
      ...base,
      basePrice: 3000,
      compareAtPrice: 2000,
    });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.error.issues.some((i) => i.path.includes("compareAtPrice"))).toBe(true);
    }
  });

  it("variant stock negative reject karta hai", () => {
    const base = productToFormValues(products[0]);
    const r = productFormSchema.safeParse({
      ...base,
      variants: [{ size: "M", price: 2499, stock: -1, sku: "X-M" }],
    });
    expect(r.success).toBe(false);
  });
});

describe("product form mapping", () => {
  it("dummy product round-trip: Product -> values -> draft fields barqarar", () => {
    const product = products.find((p) => p.slug === "charcoal-starry-dream-set")!;
    const values = productToFormValues(product);
    const parsed = productFormSchema.safeParse(values);
    expect(parsed.success).toBe(true);

    const draft = formValuesToProductDraft(values);
    expect(draft.name).toBe(product.name);
    expect(draft.slug).toBe(product.slug);
    expect(draft.basePrice).toBe(product.basePrice);
    expect(draft.categorySlug).toBe(product.categorySlug);
    expect(draft.tags).toEqual(product.tags);
    expect(draft.variants).toHaveLength(product.variants.length);
    expect(draft.variants[0].sku).toBe(product.variants[0].sku);
    expect(draft.variants[0].stock).toBe(product.variants[0].stock);
  });

  it("slugify naam ko slug banata hai", () => {
    expect(slugify("Wifey & Hubby Couple Set")).toBe("wifey-hubby-couple-set");
    expect(slugify("  Faith Blossom — Navy ")).toBe("faith-blossom-navy");
  });
});
