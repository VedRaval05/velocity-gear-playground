import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Scale, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, type Accent, type Product } from "@/data/products";
import { MAX_COMPARE, useStore } from "@/store/useStore";

const ACCENT: Record<Accent, { text: string; bg: string }> = {
  cyan: { text: "text-cyan", bg: "bg-cyan" },
  coral: { text: "text-coral", bg: "bg-coral" },
  volt: { text: "text-volt", bg: "bg-volt" },
  purple: { text: "text-purple", bg: "bg-purple" },
};

const roundButton =
  "glass grid size-10 place-items-center rounded-full transition-colors hover:bg-foreground/20";

interface ProductCardProps {
  product: Product;
  className?: string;
  /** "list" lays the card out as a wide row with the description. */
  layout?: "grid" | "list";
}

export function ProductCard({ product, className = "", layout = "grid" }: ProductCardProps) {
  const row = layout === "list";
  const wished = useStore((s) => s.wishlist.includes(product.id));
  const compared = useStore((s) => s.compare.includes(product.id));
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const accent = ACCENT[product.accent];
  const soldOut = product.stock <= 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`glass group relative flex overflow-hidden rounded-3xl ${row ? "flex-row" : "flex-col"} ${className}`}
    >
      <div
        className={`relative overflow-hidden ${row ? "w-32 shrink-0 sm:w-56" : "aspect-square"}`}
      >
        <Link to="/product/$id" params={{ id: product.id }} className="absolute inset-0">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            width={600}
            height={600}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <div
          className={`absolute ${row ? "inset-y-0 right-0 w-1" : "inset-x-0 bottom-0 h-1"} ${accent.bg}`}
        />
        {product.compareAtPrice ? (
          <span className="absolute top-3 left-3 rounded-full bg-coral px-2.5 py-1 text-xs font-extrabold text-primary-foreground">
            Sale
          </span>
        ) : null}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            aria-pressed={wished}
            aria-label={
              wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
            }
            onClick={() => {
              toggleWishlist(product.id);
              toast(wished ? "Removed from wishlist" : "Saved to wishlist");
            }}
            className={`${roundButton} ${wished ? "text-coral" : ""}`}
          >
            <Heart className="size-4" fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-pressed={compared}
            aria-label={
              compared ? `Remove ${product.name} from compare` : `Add ${product.name} to compare`
            }
            onClick={() => {
              const ok = toggleCompare(product.id);
              if (!ok) toast.error(`You can compare up to ${MAX_COMPARE} products`);
              else toast(compared ? "Removed from compare" : "Added to compare");
            }}
            className={`${roundButton} ${compared ? "text-volt" : ""}`}
          >
            <Scale className="size-4" />
          </button>
        </div>
      </div>

      <div className={`flex min-w-0 flex-1 flex-col p-4 ${row ? "sm:p-6" : ""}`}>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className={`font-bold tracking-widest uppercase ${accent.text}`}>
            {product.brand}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Star className="size-3.5 text-volt" fill="currentColor" /> {product.rating.toFixed(1)}
          </span>
        </div>
        <h3
          className={`mt-1.5 line-clamp-2 leading-snug font-bold ${row ? "sm:text-xl" : "min-h-12"}`}
        >
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="transition-colors hover:text-cyan"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground">{product.sport}</p>
        {row ? (
          <p className="mt-3 hidden text-sm text-muted-foreground sm:line-clamp-2">
            {product.description}
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-4">
          <p className="font-display text-3xl leading-none font-extrabold italic">
            {formatPrice(product.price)}
            {product.compareAtPrice ? (
              <span className="ml-2 font-sans text-xs font-medium text-muted-foreground line-through not-italic">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </p>
          <button
            type="button"
            disabled={soldOut}
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              addToCart(product.id);
              toast.success(`${product.name} added to cart`);
            }}
            className="bg-energy inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 disabled:opacity-40"
          >
            <ShoppingBag className="size-4" /> {soldOut ? "Sold out" : "Add"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
