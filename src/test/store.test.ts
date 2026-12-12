import { beforeEach, describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { MAX_COMPARE, useStore } from "@/store/useStore";

const ids = PRODUCTS.map((p) => p.id);
const id = (i: number) => ids[i] ?? "";

beforeEach(() => {
  useStore.setState({ products: PRODUCTS, cart: [], wishlist: [], compare: [] });
});

describe("catalog", () => {
  it("has at least 15 products across the three categories", () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(15);
    expect(new Set(PRODUCTS.map((p) => p.category))).toEqual(new Set(["shoes", "accessories", "gear"]));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("compare", () => {
  it("holds at most 3 products", () => {
    const { toggleCompare } = useStore.getState();
    expect(MAX_COMPARE).toBe(3);
    expect(toggleCompare(id(0))).toBe(true);
    expect(toggleCompare(id(1))).toBe(true);
    expect(toggleCompare(id(2))).toBe(true);
    expect(toggleCompare(id(3))).toBe(false);
    expect(useStore.getState().compare).toEqual([id(0), id(1), id(2)]);
  });
});

describe("cart", () => {
  it("adds up quantity for the same product instead of duplicating it", () => {
    const { addToCart } = useStore.getState();
    addToCart(id(0));
    addToCart(id(0));
    expect(useStore.getState().cart).toHaveLength(1);
    expect(useStore.getState().cart[0]?.quantity).toBe(2);
  });

  it("moves a wishlist item into the cart", () => {
    const { toggleWishlist, moveToCart } = useStore.getState();
    toggleWishlist(id(1));
    moveToCart(id(1));
    expect(useStore.getState().wishlist).toEqual([]);
    expect(useStore.getState().cart[0]?.productId).toBe(id(1));
  });

  it("deleting a product removes it from the shop, cart, wishlist and compare", () => {
    const s = useStore.getState();
    s.addToCart(id(0));
    s.toggleWishlist(id(0));
    s.toggleCompare(id(0));
    s.deleteProduct(id(0));
    const after = useStore.getState();
    expect(after.products.some((p) => p.id === id(0))).toBe(false);
    expect(after.cart).toEqual([]);
    expect(after.wishlist).toEqual([]);
    expect(after.compare).toEqual([]);
  });
});
