import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { filterProducts, parseShopSearch, priceBounds } from "@/features/shop/filter";

describe("shop filters", () => {
  it("shows everything, most popular first, when nothing is selected", () => {
    const list = filterProducts(PRODUCTS, {});
    expect(list).toHaveLength(PRODUCTS.length);
    expect(list[0]?.popularity).toBe(Math.max(...PRODUCTS.map((p) => p.popularity)));
  });

  it("filters by category, brand, price range and rating together", () => {
    const list = filterProducts(PRODUCTS, {
      category: "shoes",
      brand: ["Nike"],
      min: 135,
      max: 200,
      rating: 4.5,
    });
    expect(list.map((p) => p.id)).toEqual(["nike-air-zoom-pegasus-41"]);
  });

  it("keeps only products at or above the chosen rating", () => {
    const list = filterProducts(PRODUCTS, { rating: 4.8 });
    expect(list.length).toBeGreaterThan(0);
    expect(list.length).toBeLessThan(PRODUCTS.length);
    expect(list.every((p) => p.rating >= 4.8)).toBe(true);
  });

  it("searches name, brand and sport without caring about case", () => {
    expect(filterProducts(PRODUCTS, { q: "YONEX" }).map((p) => p.brand)).toEqual(["Yonex"]);
    expect(filterProducts(PRODUCTS, { q: "zzzz" })).toEqual([]);
  });

  it("sorts by price in both directions", () => {
    const up = filterProducts(PRODUCTS, { sort: "price-asc" }).map((p) => p.price);
    const down = filterProducts(PRODUCTS, { sort: "price-desc" }).map((p) => p.price);
    expect(up).toEqual([...up].sort((a, b) => a - b));
    expect(down).toEqual([...up].reverse());
    const { lo, hi } = priceBounds(PRODUCTS);
    expect(lo).toBeLessThanOrEqual(up[0] ?? 0);
    expect(hi).toBeGreaterThanOrEqual(down[0] ?? 0);
  });

  it("drops empty and unknown values from the URL", () => {
    expect(
      parseShopSearch({
        q: "",
        brand: [],
        sort: "bogus",
        view: "grid",
        min: "x",
        category: "gear",
      }),
    ).toEqual({
      category: "gear",
    });
  });
});
