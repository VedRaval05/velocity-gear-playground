import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { modelKind } from "@/features/product/model";
import { relatedProducts } from "@/features/product/related";
import { ratingBreakdown } from "@/features/product/reviews";

const byId = (id: string) => {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`missing ${id}`);
  return product;
};

describe("related gear", () => {
  it("never lists the product itself and shows at most four", () => {
    const pegasus = byId("nike-air-zoom-pegasus-41");
    const related = relatedProducts(pegasus, PRODUCTS);
    expect(related).toHaveLength(4);
    expect(related.map((p) => p.id)).not.toContain(pegasus.id);
  });

  it("puts same-category, same-sport products first", () => {
    const related = relatedProducts(byId("nike-air-zoom-pegasus-41"), PRODUCTS);
    expect(
      related.slice(0, 3).every((p) => p.category === "shoes" && p.sport === "Road Running"),
    ).toBe(true);
  });
});

describe("3D model choice", () => {
  it("gives every catalog product a specific model", () => {
    expect(PRODUCTS.filter((p) => modelKind(p) === "generic")).toEqual([]);
    expect(modelKind(byId("nike-elite-crew-socks"))).toBe("socks");
    expect(modelKind(byId("under-armour-curry-11"))).toBe("shoe");
  });
});

describe("rating breakdown", () => {
  it("always adds up to 100%", () => {
    for (const rating of [0, 3.4, 4.4, 4.9, 5]) {
      expect(ratingBreakdown(rating).reduce((a, b) => a + b, 0)).toBe(100);
    }
  });
});
