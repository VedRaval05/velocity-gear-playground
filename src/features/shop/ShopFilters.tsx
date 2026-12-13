import * as Slider from "@radix-ui/react-slider";
import { ClientOnly } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORIES, formatPrice, type Product } from "@/data/products";
import { priceBounds, RATINGS, type ShopSearch, type ShopSearchPatch } from "./filter";

const pill =
  "glass rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors hover:text-cyan aria-pressed:bg-cyan aria-pressed:text-primary-foreground";
const heading = "mb-3 text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase";
const thumb =
  "block size-5 cursor-grab rounded-full border-2 border-cyan bg-foreground shadow-lg focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden active:cursor-grabbing";

interface Props {
  search: ShopSearch;
  products: Product[];
  onChange: (patch: ShopSearchPatch) => void;
}

export function ShopFilters({ search, products, onChange }: Props) {
  const { lo, hi } = priceBounds(products);
  const from = Math.max(lo, Math.min(search.min ?? lo, hi));
  const to = Math.max(from, Math.min(search.max ?? hi, hi));
  // Local copy so the labels follow the thumbs while dragging; the URL updates on release.
  const [range, setRange] = useState<[number, number]>([from, to]);
  useEffect(() => setRange([from, to]), [from, to]);

  const inCategory = search.category
    ? products.filter((p) => p.category === search.category)
    : products;
  const brands = [...new Set(inCategory.map((p) => p.brand))].sort();
  const selected = search.brand ?? [];

  return (
    <div className="space-y-7">
      <section aria-labelledby="filter-category">
        <h2 id="filter-category" className={heading}>
          Category
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!search.category}
            className={pill}
            onClick={() => onChange({ category: undefined, brand: undefined })}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={search.category === c.id}
              className={pill}
              onClick={() => onChange({ category: c.id, brand: undefined })}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="filter-price">
        <h2 id="filter-price" className={heading}>
          Price range
        </h2>
        {/* Thumb positions are measured in the browser, so the slider renders after hydration. */}
        <ClientOnly fallback={<div className="my-[7px] h-1.5 rounded-full bg-foreground/15" />}>
          <Slider.Root
            className="relative flex h-5 w-full touch-none items-center select-none"
            min={lo}
            max={hi}
            step={1}
            minStepsBetweenThumbs={1}
            value={range}
            onValueChange={([a, b]) => setRange([a ?? lo, b ?? hi])}
            onValueCommit={([a, b]) =>
              onChange({
                min: a === undefined || a <= lo ? undefined : a,
                max: b === undefined || b >= hi ? undefined : b,
              })
            }
          >
            <Slider.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-foreground/15">
              <Slider.Range className="bg-energy absolute h-full" />
            </Slider.Track>
            <Slider.Thumb aria-label="Minimum price" className={thumb} />
            <Slider.Thumb aria-label="Maximum price" className={thumb} />
          </Slider.Root>
        </ClientOnly>
        <p className="mt-3 flex justify-between text-sm font-semibold" data-testid="price-range">
          <span>{formatPrice(range[0])}</span>
          <span>{formatPrice(range[1])}</span>
        </p>
      </section>

      <section aria-labelledby="filter-rating">
        <h2 id="filter-rating" className={heading}>
          Rating
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={search.rating === undefined}
            className={pill}
            onClick={() => onChange({ rating: undefined })}
          >
            Any
          </button>
          {RATINGS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={search.rating === r}
              aria-label={`${r} stars and up`}
              className={`${pill} inline-flex items-center gap-1`}
              onClick={() => onChange({ rating: r })}
            >
              <Star className="size-3.5" fill="currentColor" /> {r}+
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="filter-brand">
        <h2 id="filter-brand" className={heading}>
          Brand
        </h2>
        <ul className="space-y-1">
          {brands.map((brand) => {
            const count = inCategory.filter((p) => p.brand === brand).length;
            const on = selected.includes(brand);
            return (
              <li key={brand}>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-sm transition-colors hover:bg-foreground/10">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() =>
                      onChange({
                        brand: on ? selected.filter((b) => b !== brand) : [...selected, brand],
                      })
                    }
                    className="size-4 accent-cyan"
                  />
                  <span className="min-w-0 flex-1 truncate font-medium">{brand}</span>
                  <span className="text-xs text-muted-foreground">{count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
