import { useRef, useState } from "react";
import { FormField } from "@/components/ui";
import type { Category, Product } from "@/features/catalog";
import {
  PRODUCT_SIZES,
  PRODUCT_STATUSES,
  emptyProductFormValues,
  productFormSchema,
  productToFormValues,
  slugify,
  type ProductFormValues,
  type ProductSize,
  type ProductStatus,
  type ProductVariantFormValues,
} from "../product-form";

/**
 * Admin ProductForm (Phase S3 pattern) — create/edit ek hi form.
 * Edit: `initialData` (fetch-by-id wala Product) + `isEditMode`.
 * Create: dono khali. Validation `productFormSchema` se hoti hai;
 * field errors wahi dikhte hain jahan field hai.
 *
 * S3 me ye component Admin Products screen se wired nahi hai — wiring
 * (Add/Edit modal + API save) P4/P1 par hogi, kyunke wiring visible
 * behavior badlegi. Pattern + tests S3 me tayyar hain.
 */

export interface ProductFormProps {
  initialData?: Product;
  isEditMode?: boolean;
  categories: Category[];
  busy?: boolean;
  onSubmit: (values: ProductFormValues) => void | Promise<void>;
  onCancel?: () => void;
}

function fieldErrorsOf(error: unknown): Record<string, string> {
  const err = error as { issues?: { path: (string | number)[]; message: string }[] };
  const out: Record<string, string> = {};
  for (const issue of err.issues ?? []) {
    const key = issue.path.map(String).join(".") || "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

function numberInputValue(value: number | undefined): string {
  return value === undefined || Number.isNaN(value) ? "" : String(value);
}

function parseNumberInput(raw: string): number {
  return raw.trim() === "" ? Number.NaN : Number(raw);
}

const selectCls = "input";
const labelCls = "label text-muted-foreground tracking-wider";

export function ProductForm({
  initialData,
  isEditMode = false,
  categories,
  busy = false,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(() =>
    initialData ? productToFormValues(initialData) : emptyProductFormValues(),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const slugTouched = useRef(Boolean(initialData));

  const set = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const setName = (name: string) => {
    setValues((prev) => ({
      ...prev,
      name,
      slug: slugTouched.current ? prev.slug : slugify(name),
    }));
  };

  const setVariant = (index: number, patch: Partial<ProductVariantFormValues>) => {
    setValues((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) => (i === index ? { ...v, ...patch } : v)),
    }));
  };

  const addVariant = () => {
    setValues((prev) => ({
      ...prev,
      variants: [...prev.variants, { size: "M", price: prev.basePrice, stock: 0, sku: "" }],
    }));
  };

  const removeVariant = (index: number) => {
    setValues((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = productFormSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrorsOf(result.error));
      return;
    }
    setErrors({});
    await onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Product name"
          type="text"
          value={values.name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          required
        />
        <FormField
          label="Slug"
          type="text"
          value={values.slug}
          onChange={(e) => {
            slugTouched.current = true;
            set("slug", e.target.value);
          }}
          error={errors.slug}
          required
        />
      </div>

      <FormField
        label="Short description"
        type="text"
        value={values.shortDescription}
        onChange={(e) => set("shortDescription", e.target.value)}
        error={errors.shortDescription}
        required
      />

      <div className="space-y-1.5">
        <label className={labelCls} htmlFor="product-description">
          Description
        </label>
        <textarea
          id="product-description"
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          className="input min-h-28"
          required
        />
        {errors.description && <p className="error-text">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className={labelCls} htmlFor="product-category">
            Category
          </label>
          <select
            id="product-category"
            value={values.categorySlug}
            onChange={(e) => set("categorySlug", e.target.value)}
            className={selectCls}
          >
            <option value="">Select category…</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.categorySlug && <p className="error-text">{errors.categorySlug}</p>}
        </div>
        <div className="space-y-1.5">
          <label className={labelCls} htmlFor="product-status">
            Status
          </label>
          <select
            id="product-status"
            value={values.status}
            onChange={(e) => set("status", e.target.value as ProductStatus)}
            className={selectCls}
          >
            {PRODUCT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.status && <p className="error-text">{errors.status}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormField
          label="Base price (Rs)"
          type="number"
          min={0}
          value={numberInputValue(values.basePrice)}
          onChange={(e) => set("basePrice", parseNumberInput(e.target.value))}
          error={errors.basePrice}
          required
        />
        <FormField
          label="Compare-at price (Rs, optional)"
          type="number"
          min={0}
          value={numberInputValue(values.compareAtPrice)}
          onChange={(e) =>
            set("compareAtPrice", e.target.value.trim() === "" ? undefined : Number(e.target.value))
          }
          error={errors.compareAtPrice}
        />
        <FormField
          label="Brand"
          type="text"
          value={values.brand}
          onChange={(e) => set("brand", e.target.value)}
          error={errors.brand}
          required
        />
      </div>

      <FormField
        label="Tags (comma separated)"
        type="text"
        value={values.tagsText}
        onChange={(e) => set("tagsText", e.target.value)}
        error={errors.tagsText}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className={labelCls}>Variants</p>
          <button type="button" onClick={addVariant} className="btn-outline btn-sm">
            Add variant
          </button>
        </div>
        {errors.variants && <p className="error-text">{errors.variants}</p>}
        {values.variants.map((variant, i) => (
          <div key={i} className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
            <div className="space-y-1.5">
              <label className={labelCls} htmlFor={`variant-size-${i}`}>
                Size
              </label>
              <select
                id={`variant-size-${i}`}
                value={variant.size}
                onChange={(e) => setVariant(i, { size: e.target.value as ProductSize })}
                className={selectCls}
              >
                {PRODUCT_SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <FormField
              label="Price (Rs)"
              type="number"
              min={0}
              value={numberInputValue(variant.price)}
              onChange={(e) => setVariant(i, { price: parseNumberInput(e.target.value) })}
              error={errors[`variants.${i}.price`]}
            />
            <FormField
              label="Stock"
              type="number"
              min={0}
              value={numberInputValue(variant.stock)}
              onChange={(e) => setVariant(i, { stock: parseNumberInput(e.target.value) })}
              error={errors[`variants.${i}.stock`]}
            />
            <FormField
              label="SKU"
              type="text"
              value={variant.sku}
              onChange={(e) => setVariant(i, { sku: e.target.value })}
              error={errors[`variants.${i}.sku`]}
            />
            <button
              type="button"
              onClick={() => removeVariant(i)}
              disabled={values.variants.length <= 1}
              className="btn-outline btn-sm disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-2">
        <button type="submit" disabled={busy} className="btn-primary">
          {busy ? "Saving…" : isEditMode ? "Save changes" : "Create product"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
