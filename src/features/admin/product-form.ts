import { z } from "zod";
import type { Product, ProductVariant } from "@/features/catalog";

/**
 * Admin ProductForm pattern (Phase S3) — ek hi typed form create aur
 * edit dono ke liye (structure review ka adopt item): edit page
 * fetch-by-id karke `productToFormValues(product)` ko `initialData`
 * ki shakal me dega, create page khali values se shuru hoga.
 *
 * S3 me form ka component + validation structure tayyar hai; Admin
 * Products screen me wiring (Add/Edit modal + save) P4/P1 par hogi —
 * wiring se visible behavior badlega (aaj Add product button inert
 * hai), is liye S3 me screen untouched rehti hai.
 */

export const PRODUCT_SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export type ProductSize = (typeof PRODUCT_SIZES)[number];

export const PRODUCT_STATUSES = ["active", "draft", "scheduled"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export function isProductSize(value: string | undefined): value is ProductSize {
  return value !== undefined && (PRODUCT_SIZES as readonly string[]).includes(value);
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const productVariantSchema = z.object({
  size: z.enum(PRODUCT_SIZES),
  price: z.coerce.number().positive("Variant price 0 se zyada hona chahiye"),
  compareAtPrice: z.coerce.number().positive().optional(),
  stock: z.coerce
    .number()
    .int("Stock poora number hona chahiye")
    .min(0, "Stock negative nahi ho sakta"),
  sku: z.string().trim().min(1, "SKU lazmi hai").max(60),
});

export const productFormSchema = z
  .object({
    name: z.string().trim().min(2, "Name kam az kam 2 characters ka ho").max(120),
    slug: z
      .string()
      .trim()
      .min(1, "Slug lazmi hai")
      .max(120)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug sirf chhote haroof, numbers aur hyphens par ho"),
    shortDescription: z.string().trim().min(1, "Short description lazmi hai").max(300),
    description: z.string().trim().min(1, "Description lazmi hai").max(2000),
    categorySlug: z.string().trim().min(1, "Category select karen"),
    brand: z.string().trim().min(1, "Brand lazmi hai").max(60),
    basePrice: z.coerce.number().positive("Base price 0 se zyada hona chahiye"),
    compareAtPrice: z.coerce.number().positive().optional(),
    status: z.enum(PRODUCT_STATUSES),
    tagsText: z.string().max(300),
    variants: z.array(productVariantSchema).min(1, "Kam az kam ek variant lazmi hai"),
  })
  .refine((d) => d.compareAtPrice === undefined || d.compareAtPrice > d.basePrice, {
    message: "Compare-at price base price se zyada hona chahiye",
    path: ["compareAtPrice"],
  });

export type ProductFormValues = z.infer<typeof productFormSchema>;
export type ProductVariantFormValues = z.infer<typeof productVariantSchema>;

export function emptyProductFormValues(): ProductFormValues {
  return {
    name: "",
    slug: "",
    shortDescription: "",
    description: "",
    categorySlug: "",
    brand: "Al-ucaaz",
    basePrice: 0,
    status: "draft",
    tagsText: "",
    variants: [{ size: "M", price: 0, stock: 0, sku: "" }],
  };
}

export function productToFormValues(product: Product): ProductFormValues {
  return {
    name: product.name,
    slug: product.slug,
    shortDescription: product.shortDescription,
    description: product.description,
    categorySlug: product.categorySlug,
    brand: product.brand,
    basePrice: product.basePrice,
    compareAtPrice: product.compareAtPrice,
    status: product.status,
    tagsText: product.tags.join(", "),
    variants: product.variants.map((v) => ({
      size: isProductSize(v.size) ? v.size : "M",
      price: v.price,
      compareAtPrice: v.compareAtPrice,
      stock: v.stock,
      sku: v.sku,
    })),
  };
}

/** Form se Product-shaped draft — id/rating/images save handler (P1/P4) bharega. */
export interface ProductDraftInput {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  brand: string;
  basePrice: number;
  compareAtPrice?: number;
  tags: string[];
  status: ProductStatus;
  variants: ProductVariant[];
}

export function formValuesToProductDraft(values: ProductFormValues): ProductDraftInput {
  return {
    name: values.name,
    slug: values.slug,
    description: values.description,
    shortDescription: values.shortDescription,
    categorySlug: values.categorySlug,
    brand: values.brand,
    basePrice: values.basePrice,
    compareAtPrice: values.compareAtPrice,
    tags: values.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0),
    status: values.status,
    variants: values.variants.map((v) => ({
      id: `${values.slug}-${v.size.toLowerCase()}`,
      size: v.size,
      price: v.price,
      ...(v.compareAtPrice ? { compareAtPrice: v.compareAtPrice } : {}),
      stock: v.stock,
      sku: v.sku,
    })),
  };
}
