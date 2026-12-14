import type { Product } from "@/data/products";

/** Other products in the same category or sport: closest match first, then most popular. */
export function relatedProducts(product: Product, all: Product[], limit = 4): Product[] {
  const score = (p: Product) =>
    (p.category === product.category ? 2 : 0) + (p.sport === product.sport ? 1 : 0);
  return all
    .filter((p) => p.id !== product.id && score(p) > 0)
    .sort((a, b) => score(b) - score(a) || b.popularity - a.popularity)
    .slice(0, limit);
}
