import { BadgeCheck, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { getReviews, ratingBreakdown } from "./reviews";

export function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span
      className="flex gap-0.5 text-volt"
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={className} fill={value >= n - 0.5 ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export function ProductReviews({ product }: { product: Product }) {
  const reviews = getReviews(product);
  const breakdown = ratingBreakdown(product.rating);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="mt-20 scroll-mt-28">
      <h2
        id="reviews-title"
        className="font-display text-5xl leading-none font-extrabold uppercase italic"
      >
        Customer reviews
      </h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="glass h-fit rounded-3xl p-6">
          <p className="font-display text-7xl leading-none font-extrabold italic">
            {product.rating.toFixed(1)}
          </p>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Stars value={product.rating} />
            {product.reviews.toLocaleString("en-US")} ratings
          </div>
          <ul className="mt-5 space-y-2 text-sm">
            {breakdown.map((percent, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-12 text-muted-foreground">{5 - i} star</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/10">
                  <span
                    className="bg-energy block h-full rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </span>
                <span className="w-9 text-right tabular-nums">{percent}%</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.id} className="glass rounded-3xl p-5">
              <div className="flex items-center justify-between gap-3">
                <Stars value={review.rating} />
                <span className="text-xs text-muted-foreground">{review.when}</span>
              </div>
              <h3 className="mt-3 font-bold">{review.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{review.body}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                {review.author}
                {review.verified ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-cyan">
                    <BadgeCheck className="size-3.5" /> Verified buyer
                  </span>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
