import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useRef } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, photo, type Category } from "@/data/products";
import { useStore } from "@/store/useStore";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
} as const;

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div {...reveal}>
      <p className="text-xs font-bold tracking-[0.3em] text-cyan uppercase">{kicker}</p>
      <h2 className="mt-2 font-display text-5xl leading-none font-extrabold uppercase italic md:text-7xl">
        {title}
      </h2>
    </motion.div>
  );
}

const PORTALS: Record<Category, { image: string; glow: string; text: string }> = {
  shoes: { image: photo("1542291026-7eec264c27ff", 900), glow: "bg-hot", text: "text-volt" },
  accessories: { image: photo("1508685096489-7aacd43bd3b1", 900), glow: "bg-cool", text: "text-cyan" },
  gear: { image: photo("1534438327276-14e5300c3a48", 900), glow: "bg-energy", text: "text-coral" },
};

export function CategoryPortals() {
  const products = useStore((s) => s.products);
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading kicker="Trending now" title="Pick your arena" />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {CATEGORIES.map((category, i) => {
          const portal = PORTALS[category.id];
          const count = products.filter((p) => p.category === category.id).length;
          return (
            <motion.div key={category.id} {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <Link
                to="/shop"
                search={{ category: category.id }}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem]"
              >
                <img
                  src={portal.image}
                  alt=""
                  loading="lazy"
                  width={900}
                  height={1125}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
                <div
                  className={`absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-70 ${portal.glow}`}
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className={`text-xs font-bold tracking-widest uppercase ${portal.text}`}>
                    {count} products
                  </p>
                  <h3 className="mt-1 font-display text-4xl leading-none font-extrabold uppercase italic">
                    {category.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{category.tagline}</p>
                </div>
                <span className="glass absolute top-5 right-5 grid size-11 place-items-center rounded-full transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function FeaturedCarousel() {
  const featured = useStore((s) => s.products).filter((p) => p.featured);
  const track = useRef<HTMLDivElement>(null);
  const slide = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: "smooth" });

  if (featured.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="aura-blob bg-purple top-1/4 -left-40 size-[30vmax] opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading kicker="Athlete favorites" title="Featured gear" />
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => slide(-1)} aria-label="Previous products" className="glass grid size-11 place-items-center rounded-full hover:text-cyan">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label="Next products" className="glass grid size-11 place-items-center rounded-full hover:text-cyan">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={track}
        data-testid="featured-track"
        className="no-scrollbar relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-2 pb-4 md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} className="w-[78vw] shrink-0 snap-start sm:w-72" />
        ))}
      </div>
    </section>
  );
}

const PERKS = [
  { icon: Truck, title: "Free 2-day shipping", body: "On every order over $75." },
  { icon: RotateCcw, title: "60-day test runs", body: "Train in it. Send it back if it isn't right." },
  { icon: ShieldCheck, title: "100% authentic", body: "Sourced directly from every brand." },
];

export function BrandHighlights() {
  const products = useStore((s) => s.products);
  const brands = [...new Set(products.map((p) => p.brand))];
  const stats = [
    { value: `${products.length}`, label: "Products in stock" },
    { value: `${brands.length}`, label: "Trusted brands" },
    { value: `${new Set(products.map((p) => p.sport)).size}`, label: "Sports covered" },
    {
      value: products.length
        ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
        : "–",
      label: "Average rating",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading kicker="The lineup" title="Brands that win" />
      <motion.ul {...reveal} className="mt-10 flex flex-wrap gap-3">
        {brands.map((brand) => (
          <li
            key={brand}
            className="glass rounded-full px-5 py-2.5 font-display text-2xl font-bold uppercase italic transition-colors hover:text-cyan"
          >
            {brand}
          </li>
        ))}
      </motion.ul>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            {...reveal}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-3xl p-6"
          >
            <p className="text-energy w-fit font-display text-6xl leading-none font-extrabold italic">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {PERKS.map((perk) => (
          <motion.div key={perk.title} {...reveal} className="glass flex items-start gap-4 rounded-3xl p-6">
            <span className="bg-cool grid size-11 shrink-0 place-items-center rounded-2xl text-primary-foreground">
              <perk.icon className="size-5" />
            </span>
            <div>
              <h3 className="font-bold">{perk.title}</h3>
              <p className="text-sm text-muted-foreground">{perk.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div {...reveal} className="bg-energy mt-10 rounded-[2rem] p-[1px]">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[calc(2rem-1px)] bg-background/85 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h3 className="font-display text-4xl leading-none font-extrabold uppercase italic md:text-6xl">
              Ready when you are
            </h3>
            <p className="mt-2 text-muted-foreground">Browse every shoe, ball, racket and gadget in the store.</p>
          </div>
          <Link
            to="/shop"
            className="bg-energy inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            Shop everything <ArrowRight className="size-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
