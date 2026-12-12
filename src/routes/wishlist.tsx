import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/data/products";
import { useStore } from "@/store/useStore";

const title = "Wishlist & Compare — Apex Athletics";
const description = "Your saved gear and side-by-side comparisons at Apex Athletics.";

export const Route = createFileRoute("/wishlist")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return tab === "compare" ? { tab } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Wishlist,
});

const tabClass =
  "glass rounded-full px-5 py-2 text-sm font-semibold data-[on=true]:bg-cyan data-[on=true]:text-primary-foreground";

function Wishlist() {
  const { tab } = Route.useSearch();
  const comparing = tab === "compare";
  const products = useStore((s) => s.products);
  const wishlist = useStore((s) => s.wishlist);
  const compare = useStore((s) => s.compare);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const moveToCart = useStore((s) => s.moveToCart);
  const saved = products.filter((p) => wishlist.includes(p.id));
  const compared = products.filter((p) => compare.includes(p.id));

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 pt-28 pb-20">
      <h1 className="font-display text-6xl leading-none font-extrabold uppercase italic md:text-8xl">
        {comparing ? "Compare" : "Wishlist"}
      </h1>
      <div className="mt-8 flex gap-2">
        <Link to="/wishlist" data-on={!comparing} className={tabClass}>
          Wishlist ({saved.length})
        </Link>
        <Link to="/wishlist" search={{ tab: "compare" }} data-on={comparing} className={tabClass}>
          Compare ({compared.length}/3)
        </Link>
      </div>

      {!comparing && (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {saved.map((p) => (
            <div key={p.id} className="flex flex-col gap-2">
              <ProductCard product={p} />
              <button type="button" onClick={() => moveToCart(p.id)} className="glass rounded-full py-2 text-sm font-semibold hover:text-cyan">
                Move to cart
              </button>
            </div>
          ))}
        </div>
      )}

      {comparing && (
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {compared.map((p) => (
            <article key={p.id} className="glass rounded-3xl p-5">
              <img src={p.images[0]} alt={p.name} loading="lazy" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
              <h2 className="mt-4 font-bold">{p.name}</h2>
              <dl className="mt-3 space-y-2 text-sm">
                {[
                  ["Price", formatPrice(p.price)],
                  ["Weight", p.weight],
                  ["Material", p.material],
                  ["Rating", `${p.rating.toFixed(1)} / 5`],
                  ["Sport", p.sport],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b pb-2">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={() => toggleCompare(p.id)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-coral">
                <Trash2 className="size-4" /> Remove
              </button>
            </article>
          ))}
        </div>
      )}

      {(comparing ? compared : saved).length === 0 && (
        <p className="mt-10 text-muted-foreground">
          Nothing here yet.{" "}
          <Link to="/shop" className="font-semibold text-cyan hover:underline">
            Browse the shop
          </Link>{" "}
          and tap the {comparing ? "scale" : "heart"} on anything you like.
        </p>
      )}
    </main>
  );
}
