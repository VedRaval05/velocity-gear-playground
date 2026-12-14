import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ChevronRight, Heart, Minus, Plus, Scale, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, formatPrice, PRODUCTS, type Accent, type Product } from "@/data/products";
import { ProductGallery } from "@/features/product/ProductGallery";
import { ProductReviews, Stars } from "@/features/product/ProductReviews";
import { relatedProducts } from "@/features/product/related";
import { MAX_COMPARE, useStore, useStoreHydrated } from "@/store/useStore";

const fallbackTitle = "Product — Apex Athletics";

export const Route = createFileRoute("/product/$id")({
  // Head tags only: the page itself reads the product from the store so admin edits show.
  loader: ({ params }) => {
    const seed = PRODUCTS.find((p) => p.id === params.id);
    if (!seed) return null;
    const image = seed.images[0];
    return {
      name: seed.name,
      description: seed.description,
      image: image ? image.replace(/w=\d+/, "w=1200&h=630") : null,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: fallbackTitle }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} — Apex Athletics`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: loaderData.image ? "summary_large_image" : "summary" },
        ...(loaderData.image
          ? [
              { property: "og:image", content: loaderData.image },
              { name: "twitter:image", content: loaderData.image },
            ]
          : []),
      ],
    };
  },
  errorComponent: ProductError,
  notFoundComponent: ProductMissing,
  component: ProductPage,
});

const ACCENT_TEXT: Record<Accent, string> = {
  cyan: "text-cyan",
  coral: "text-coral",
  volt: "text-volt",
  purple: "text-purple",
};

const pill =
  "glass rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-cyan aria-pressed:bg-cyan aria-pressed:text-primary-foreground";
const iconButton =
  "glass grid size-12 shrink-0 place-items-center rounded-full transition-colors hover:bg-foreground/20";

function ProductMissing() {
  return (
    <main className="mx-auto grid min-h-screen max-w-6xl place-items-center px-5 pt-28 pb-20 text-center">
      <div>
        <h1 className="font-display text-6xl leading-none font-extrabold uppercase italic">
          Product not found
        </h1>
        <p className="mt-4 text-muted-foreground">
          This item may have been removed from the store.
        </p>
        <Link
          to="/shop"
          className="bg-energy mt-6 inline-flex rounded-full px-6 py-3 font-bold text-primary-foreground"
        >
          Back to the shop
        </Link>
      </div>
    </main>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return <ProductMissing />;
}

function ProductPage() {
  const { id } = Route.useParams();
  const product = useStore((s) => s.products.find((p) => p.id === id));
  const hydrated = useStoreHydrated();

  if (!product) {
    // Products added in the admin only exist in saved browser state, loaded after first paint.
    return hydrated ? <ProductMissing /> : <main className="min-h-screen" aria-busy="true" />;
  }
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const products = useStore((s) => s.products);
  const wished = useStore((s) => s.wishlist.includes(product.id));
  const compared = useStore((s) => s.compare.includes(product.id));
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);

  const [colorName, setColorName] = useState<string>();
  const [sizeName, setSizeName] = useState<string>();
  const [quantity, setQuantity] = useState(1);

  const color = product.colors.find((c) => c.name === colorName) ?? product.colors[0];
  const size = product.sizes.find((s) => s === sizeName) ?? product.sizes[0];
  const soldOut = product.stock <= 0;
  const maxQuantity = Math.max(1, product.stock);
  const count = Math.min(quantity, maxQuantity);
  const category = CATEGORIES.find((c) => c.id === product.category);
  const related = relatedProducts(product, products);
  const saving = product.compareAtPrice ? product.compareAtPrice - product.price : 0;

  const specs: [string, string][] = [
    ["Brand", product.brand],
    ["Category", category?.label ?? product.category],
    ["Sport", product.sport],
    ["Weight", product.weight],
    ["Material", product.material],
    ["Colors", product.colors.map((c) => c.name).join(", ")],
    ["Sizes", product.sizes.join(", ")],
    ["Availability", soldOut ? "Sold out" : `${product.stock} in stock`],
  ];

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 pt-28 pb-20">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link to="/shop" className="hover:text-cyan">
          Shop
        </Link>
        <ChevronRight className="size-3.5" />
        <Link to="/shop" search={{ category: product.category }} className="hover:text-cyan">
          {category?.label ?? product.category}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <ProductGallery product={product} tint={color?.hex ?? "#00F5D4"} />
        </div>

        <div className="min-w-0">
          <p
            className={`text-sm font-bold tracking-widest uppercase ${ACCENT_TEXT[product.accent]}`}
          >
            {product.brand} · {product.sport}
          </p>
          <h1 className="mt-2 font-display text-5xl leading-[0.95] font-extrabold uppercase italic md:text-6xl">
            {product.name}
          </h1>
          <a
            href="#reviews"
            className="mt-4 flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-cyan"
          >
            <Stars value={product.rating} />
            <span>
              {product.rating.toFixed(1)} · {product.reviews.toLocaleString("en-US")} ratings
            </span>
          </a>

          <p className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-6xl leading-none font-extrabold italic">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice ? (
              <>
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <span className="rounded-full bg-coral px-3 py-1 text-xs font-extrabold text-primary-foreground">
                  Save {formatPrice(saving)}
                </span>
              </>
            ) : null}
          </p>
          <p className="mt-5 text-muted-foreground">{product.description}</p>

          {product.colors.length > 0 ? (
            <div className="mt-7">
              <p className="text-sm font-semibold">
                Color: <span className="text-muted-foreground">{color?.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Color">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={c.name === color?.name}
                    onClick={() => setColorName(c.name)}
                    style={{ backgroundColor: c.hex }}
                    className="size-10 rounded-full border-2 border-foreground/30 ring-cyan ring-offset-2 ring-offset-background transition aria-pressed:ring-2"
                  />
                ))}
              </div>
            </div>
          ) : null}

          {product.sizes.length > 0 ? (
            <div className="mt-6">
              <p className="text-sm font-semibold">
                Size: <span className="text-muted-foreground">{size}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Size">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={s === size}
                    onClick={() => setSizeName(s)}
                    className={pill}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div
              className="glass flex items-center rounded-full"
              role="group"
              aria-label="Quantity"
            >
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={count <= 1}
                onClick={() => setQuantity(count - 1)}
                className="grid size-12 place-items-center rounded-full hover:text-cyan disabled:opacity-40"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center font-bold tabular-nums" aria-live="polite">
                {count}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={count >= maxQuantity}
                onClick={() => setQuantity(count + 1)}
                className="grid size-12 place-items-center rounded-full hover:text-cyan disabled:opacity-40"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              disabled={soldOut}
              onClick={() => {
                addToCart(product.id, {
                  quantity: count,
                  ...(color ? { color: color.name } : {}),
                  ...(size ? { size } : {}),
                });
                toast.success(`${count} × ${product.name} added to cart`);
              }}
              className="bg-energy shadow-glow inline-flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-6 font-bold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-40"
            >
              <ShoppingBag className="size-5" /> {soldOut ? "Sold out" : "Add to cart"}
            </button>
            <button
              type="button"
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => {
                toggleWishlist(product.id);
                toast(wished ? "Removed from wishlist" : "Saved to wishlist");
              }}
              className={`${iconButton} ${wished ? "text-coral" : ""}`}
            >
              <Heart className="size-5" fill={wished ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              aria-pressed={compared}
              aria-label={compared ? "Remove from compare" : "Add to compare"}
              onClick={() => {
                const ok = toggleCompare(product.id);
                if (!ok) toast.error(`You can compare up to ${MAX_COMPARE} products`);
                else toast(compared ? "Removed from compare" : "Added to compare");
              }}
              className={`${iconButton} ${compared ? "text-volt" : ""}`}
            >
              <Scale className="size-5" />
            </button>
          </div>
          <p
            className={`mt-4 text-sm font-semibold ${soldOut || product.stock < 10 ? "text-coral" : "text-cyan"}`}
          >
            {soldOut
              ? "Currently sold out"
              : product.stock < 10
                ? `Only ${product.stock} left in stock`
                : "In stock and ready to ship"}
          </p>
        </div>
      </div>

      <section
        aria-labelledby="specs-title"
        className="mt-20 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
      >
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2
            id="specs-title"
            className="font-display text-4xl leading-none font-extrabold uppercase italic"
          >
            Technical specs
          </h2>
          <table className="mt-5 w-full text-sm">
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label} className="border-b last:border-0">
                  <th
                    scope="row"
                    className="w-32 py-3 pr-4 text-left align-top font-medium text-muted-foreground"
                  >
                    {label}
                  </th>
                  <td className="py-3 font-semibold">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="glass h-fit rounded-3xl p-6 md:p-8">
          <h2 className="font-display text-4xl leading-none font-extrabold uppercase italic">
            Key features
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {product.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <Check className={`mt-0.5 size-4 shrink-0 ${ACCENT_TEXT[product.accent]}`} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductReviews product={product} />

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="mt-20">
          <h2
            id="related-title"
            className="font-display text-5xl leading-none font-extrabold uppercase italic"
          >
            Related gear
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
