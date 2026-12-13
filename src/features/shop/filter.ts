import { CATEGORIES, type Product } from "@/data/products";

export const SORTS = [
  { id: "popular", label: "Most popular" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
] as const;

/** Minimum-rating choices offered in the filter panel. */
export const RATINGS = [4.5, 4.7, 4.8] as const;

/** Shop filters as they live in the URL. Every key is omitted when unset. */
export interface ShopSearch {
  category?: string;
  q?: string;
  brand?: string[];
  min?: number;
  max?: number;
  rating?: number;
  sort?: string;
  view?: string;
}

export type ShopSearchPatch = { [K in keyof ShopSearch]?: ShopSearch[K] | undefined };

const finite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

/** Turns raw URL params (or a merged patch) into a clean ShopSearch without empty or default keys. */
export function parseShopSearch(raw: Record<string, unknown>): ShopSearch {
  const out: ShopSearch = {};

  const category = raw["category"];
  if (typeof category === "string" && category) out.category = category;

  const q = raw["q"];
  if ((typeof q === "string" || typeof q === "number") && String(q) !== "") out.q = String(q);

  const brand = raw["brand"];
  const brands = (Array.isArray(brand) ? brand : [brand]).filter(
    (b): b is string => typeof b === "string" && b !== "",
  );
  if (brands.length > 0) out.brand = brands;

  const min = raw["min"];
  if (finite(min)) out.min = min;
  const max = raw["max"];
  if (finite(max)) out.max = max;
  const rating = raw["rating"];
  if (finite(rating) && rating > 0) out.rating = rating;

  const sort = raw["sort"];
  if (typeof sort === "string" && sort !== "popular" && SORTS.some((s) => s.id === sort))
    out.sort = sort;
  if (raw["view"] === "list") out.view = "list";

  return out;
}

/** Lowest and highest price in the catalog, rounded outward to whole dollars. */
export function priceBounds(products: Product[]): { lo: number; hi: number } {
  if (products.length === 0) return { lo: 0, hi: 0 };
  const prices = products.map((p) => p.price);
  return { lo: Math.floor(Math.min(...prices)), hi: Math.ceil(Math.max(...prices)) };
}

function matchesText(product: Product, text: string) {
  const label = CATEGORIES.find((c) => c.id === product.category)?.label ?? "";
  const haystack = `${product.name} ${product.brand} ${product.sport} ${label}`.toLowerCase();
  return text
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function filterProducts(products: Product[], search: ShopSearch): Product[] {
  const { category, q, brand, min, max, rating } = search;
  const list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!q || matchesText(p, q)) &&
      (!brand || brand.includes(p.brand)) &&
      (min === undefined || p.price >= min) &&
      (max === undefined || p.price <= max) &&
      (rating === undefined || p.rating >= rating),
  );

  switch (search.sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    default:
      return list.sort((a, b) => b.popularity - a.popularity);
  }
}

/** Number of filters narrowing the list (sort and view do not count). */
export function activeFilterCount(search: ShopSearch): number {
  return (
    (search.category ? 1 : 0) +
    (search.q?.trim() ? 1 : 0) +
    (search.brand?.length ?? 0) +
    (search.min !== undefined || search.max !== undefined ? 1 : 0) +
    (search.rating !== undefined ? 1 : 0)
  );
}
