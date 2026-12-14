import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, type Product } from "@/data/products";

export const MAX_COMPARE = 3;

export interface CartItem {
  productId: string;
  quantity: number;
  color: string;
  size: string;
}

interface AddToCartOptions {
  color?: string;
  size?: string;
  quantity?: number;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  compare: string[];

  addToCart: (productId: string, options?: AddToCartOptions) => void;
  setQuantity: (item: Pick<CartItem, "productId" | "color" | "size">, quantity: number) => void;
  removeFromCart: (item: Pick<CartItem, "productId" | "color" | "size">) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  moveToCart: (productId: string) => void;

  /** Returns false when the compare list is already full. */
  toggleCompare: (productId: string) => boolean;
  clearCompare: () => void;

  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
}

const sameLine = (a: Pick<CartItem, "productId" | "color" | "size">, b: CartItem) =>
  a.productId === b.productId && a.color === b.color && a.size === b.size;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: PRODUCTS,
      cart: [],
      wishlist: [],
      compare: [],

      addToCart: (productId, options) => {
        const product = get().products.find((p) => p.id === productId);
        if (!product) return;
        const line = {
          productId,
          color: options?.color ?? product.colors[0]?.name ?? "Default",
          size: options?.size ?? product.sizes[0] ?? "One Size",
        };
        const quantity = Math.max(1, options?.quantity ?? 1);
        set((state) => {
          const existing = state.cart.find((item) => sameLine(line, item));
          return {
            cart: existing
              ? state.cart.map((item) =>
                  sameLine(line, item) ? { ...item, quantity: item.quantity + quantity } : item,
                )
              : [...state.cart, { ...line, quantity }],
          };
        });
      },
      setQuantity: (line, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => !sameLine(line, item))
              : state.cart.map((item) => (sameLine(line, item) ? { ...item, quantity } : item)),
        })),
      removeFromCart: (line) =>
        set((state) => ({ cart: state.cart.filter((item) => !sameLine(line, item)) })),
      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      moveToCart: (productId) => {
        get().addToCart(productId);
        set((state) => ({ wishlist: state.wishlist.filter((id) => id !== productId) }));
      },

      toggleCompare: (productId) => {
        const { compare } = get();
        if (compare.includes(productId)) {
          set({ compare: compare.filter((id) => id !== productId) });
          return true;
        }
        if (compare.length >= MAX_COMPARE) return false;
        set({ compare: [...compare, productId] });
        return true;
      },
      clearCompare: () => set({ compare: [] }),

      addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
          cart: state.cart.filter((item) => item.productId !== id),
          wishlist: state.wishlist.filter((pid) => pid !== id),
          compare: state.compare.filter((pid) => pid !== id),
        })),
      resetProducts: () => set({ products: PRODUCTS }),
    }),
    {
      name: "apex-athletics-store",
      version: 1,
      // Rehydrated from an effect in __root.tsx so server and first client render match.
      skipHydration: true,
    },
  ),
);

export const selectCartCount = (state: StoreState) =>
  state.cart.reduce((total, item) => total + item.quantity, 0);

/** True once the saved browser state has been loaded; until then the store holds the seed. */
export function useStoreHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(useStore.persist.hasHydrated());
    return useStore.persist.onFinishHydration(() => setHydrated(true));
  }, []);
  return hydrated;
}
