import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CATEGORIES } from "@/data/products";
import {
  activeFilterCount,
  filterProducts,
  parseShopSearch,
  SORTS,
  type ShopSearchPatch,
} from "@/features/shop/filter";
import { ShopFilters } from "@/features/shop/ShopFilters";
import { useStore } from "@/store/useStore";

const title = "Shop all gear — Apex Athletics";
const description = "Browse every sports shoe, accessory and piece of equipment at Apex Athletics.";

export const Route = createFileRoute("/shop")({
  validateSearch: parseShopSearch,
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

const control = "glass h-11 rounded-full text-sm font-semibold";
const viewButton =
  "grid size-9 place-items-center rounded-full transition-colors hover:text-cyan aria-pressed:bg-cyan aria-pressed:text-primary-foreground";

function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const products = useStore((s) => s.products);
  const visible = useMemo(() => filterProducts(products, search), [products, search]);
  const active = CATEGORIES.find((c) => c.id === search.category);
  const filterCount = activeFilterCount(search);
  const list = search.view === "list";

  // The box keeps its own text so typing never waits on the URL.
  const [text, setText] = useState(search.q ?? "");
  useEffect(() => {
    if (!search.q) setText("");
  }, [search.q]);

  const update = (patch: ShopSearchPatch) =>
    void navigate({
      to: ".",
      search: (prev) => parseShopSearch({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });
  const clearAll = () => {
    setText("");
    void navigate({
      to: ".",
      search: (prev) => parseShopSearch({ sort: prev.sort, view: prev.view }),
      replace: true,
      resetScroll: false,
    });
  };

  const filters = <ShopFilters search={search} products={products} onChange={update} />;
  const clearButton =
    filterCount > 0 ? (
      <button
        type="button"
        onClick={clearAll}
        className="text-sm font-semibold text-coral hover:underline"
      >
        Clear all
      </button>
    ) : null;

  return (
    <>
      <main className="mx-auto min-h-screen max-w-7xl px-5 pt-28 pb-20">
        <p className="text-xs font-bold tracking-[0.3em] text-cyan uppercase" aria-live="polite">
          Showing {visible.length} of {products.length} products
        </p>
        <h1 className="mt-2 font-display text-6xl leading-none font-extrabold uppercase italic md:text-8xl">
          {active ? active.label : "All gear"}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          <aside
            aria-label="Filters"
            data-lenis-prevent
            className="glass no-scrollbar sticky top-24 hidden max-h-[calc(100svh-7rem)] self-start overflow-y-auto rounded-3xl p-5 lg:block"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="font-display text-2xl font-extrabold uppercase italic">Filters</p>
              {clearButton}
            </div>
            {filters}
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <label className={`${control} flex min-w-48 flex-1 items-center gap-2 px-4`}>
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input
                  type="search"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    update({ q: e.target.value });
                  }}
                  placeholder="Search shoes, brands, sports…"
                  aria-label="Search products"
                  className="min-w-0 flex-1 bg-transparent font-medium outline-hidden placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
                />
                {text ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setText("");
                      update({ q: undefined });
                    }}
                    className="grid size-6 shrink-0 place-items-center rounded-full hover:bg-foreground/15"
                  >
                    <X className="size-4" />
                  </button>
                ) : null}
              </label>

              <Sheet>
                <SheetTrigger
                  className={`${control} inline-flex items-center gap-2 px-4 lg:hidden`}
                >
                  <SlidersHorizontal className="size-4" /> Filters
                  {filterCount > 0 ? (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-cyan px-1 text-[11px] font-extrabold text-primary-foreground">
                      {filterCount}
                    </span>
                  ) : null}
                </SheetTrigger>
                <SheetContent
                  side="left"
                  data-lenis-prevent
                  className="w-[88vw] max-w-sm overflow-y-auto"
                >
                  <SheetHeader className="mb-6 text-left">
                    <SheetTitle className="font-display text-3xl font-extrabold uppercase italic">
                      Filters
                    </SheetTitle>
                    <SheetDescription>
                      {visible.length} of {products.length} products match. {clearButton}
                    </SheetDescription>
                  </SheetHeader>
                  {filters}
                </SheetContent>
              </Sheet>

              <select
                aria-label="Sort by"
                value={search.sort ?? "popular"}
                onChange={(e) => update({ sort: e.target.value })}
                className={`${control} cursor-pointer px-4 outline-hidden focus-visible:ring-3 focus-visible:ring-ring`}
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-popover text-popover-foreground">
                    {s.label}
                  </option>
                ))}
              </select>

              <div
                className={`${control} flex items-center gap-1 px-1`}
                role="group"
                aria-label="Layout"
              >
                <button
                  type="button"
                  aria-pressed={!list}
                  aria-label="Grid view"
                  onClick={() => update({ view: undefined })}
                  className={viewButton}
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  type="button"
                  aria-pressed={list}
                  aria-label="List view"
                  onClick={() => update({ view: "list" })}
                  className={viewButton}
                >
                  <List className="size-4" />
                </button>
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="glass mt-6 rounded-3xl px-6 py-16 text-center">
                <p className="font-display text-4xl font-extrabold uppercase italic">
                  No gear matches
                </p>
                <p className="mt-2 text-muted-foreground">
                  Try a wider price range or fewer filters.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="bg-energy mt-6 rounded-full px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <ul
                data-testid="product-list"
                className={`mt-6 grid gap-5 ${list ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"}`}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((product) => (
                    <motion.li
                      key={product.id}
                      layout="position"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ProductCard
                        product={product}
                        layout={list ? "list" : "grid"}
                        className="h-full"
                      />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
