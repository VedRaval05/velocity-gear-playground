import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES } from "@/data/products";
import { useStore } from "@/store/useStore";

const title = "Shop all gear — Apex Athletics";
const description = "Browse every sports shoe, accessory and piece of equipment at Apex Athletics.";

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Shop,
});

const chip =
  "glass rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-cyan data-[on=true]:bg-cyan data-[on=true]:text-primary-foreground";

function Shop() {
  const { category } = Route.useSearch();
  const products = useStore((s) => s.products);
  const active = CATEGORIES.find((c) => c.id === category);
  const visible = active ? products.filter((p) => p.category === active.id) : products;

  return (
    <>
      <main className="mx-auto min-h-screen max-w-6xl px-5 pt-28 pb-20">
        <p className="text-xs font-bold tracking-[0.3em] text-cyan uppercase">{visible.length} products</p>
        <h1 className="mt-2 font-display text-6xl leading-none font-extrabold uppercase italic md:text-8xl">
          {active ? active.label : "All gear"}
        </h1>
        <div className="mt-8 flex flex-wrap gap-2">
          <Link to="/shop" data-on={!active} className={chip}>
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to="/shop" search={{ category: c.id }} data-on={active?.id === c.id} className={chip}>
              {c.label}
            </Link>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
