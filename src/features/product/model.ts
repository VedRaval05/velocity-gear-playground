import type { Product } from "@/data/products";

export type ModelKind =
  | "shoe"
  | "ball"
  | "racket"
  | "dumbbell"
  | "mat"
  | "watch"
  | "earbuds"
  | "massager"
  | "bottle"
  | "socks"
  | "glasses"
  | "generic";

/** Picks the procedural 3D model for a product, so admin-added products get one too. */
export function modelKind(product: Pick<Product, "name" | "category">): ModelKind {
  const name = product.name.toLowerCase();
  if (/sock/.test(name)) return "socks";
  if (/sunglass|glasses|goggle/.test(name)) return "glasses";
  if (/racket|racquet/.test(name)) return "racket";
  if (/dumbbell|kettlebell/.test(name)) return "dumbbell";
  if (/\bmat\b/.test(name)) return "mat";
  if (/watch/.test(name)) return "watch";
  if (/earbud|headphone/.test(name)) return "earbuds";
  if (/massage/.test(name)) return "massager";
  if (/bottle|tumbler|flask/.test(name)) return "bottle";
  if (/ball\b/.test(name)) return "ball";
  if (product.category === "shoes") return "shoe";
  return "generic";
}
