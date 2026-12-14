import type { Category, Product } from "@/data/products";

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  when: string;
  verified: boolean;
}

const AUTHORS = [
  "Maya R.",
  "Jordan T.",
  "Priya S.",
  "Diego M.",
  "Hannah K.",
  "Marcus L.",
  "Aiko N.",
  "Sam O.",
  "Leila B.",
  "Tom W.",
];
const WHEN = [
  "3 days ago",
  "1 week ago",
  "2 weeks ago",
  "1 month ago",
  "2 months ago",
  "3 months ago",
];

const COPY: Record<Category, { title: string; body: string; rating: number }[]> = {
  shoes: [
    {
      rating: 5,
      title: "Best pair I've owned",
      body: "Comfortable from the first run, no break-in needed. The cushioning still feels fresh after a couple hundred kilometres.",
    },
    {
      rating: 5,
      title: "Light and fast",
      body: "They disappear on the foot. I took them out for a tempo session and came back with a new personal best.",
    },
    {
      rating: 4,
      title: "Great, runs slightly snug",
      body: "Love the ride and the grip in the wet. I'd go half a size up if you have wide feet.",
    },
    {
      rating: 4,
      title: "Solid daily trainer",
      body: "Does everything well. Not the flashiest, but I keep reaching for them over the rest of my rotation.",
    },
    {
      rating: 3,
      title: "Good, not perfect",
      body: "Cushioning is excellent but the upper runs warm on hot days. Fine for cooler mornings.",
    },
  ],
  gear: [
    {
      rating: 5,
      title: "Feels like pro equipment",
      body: "The quality is obvious the moment you pick it up. It has completely changed how my sessions feel.",
    },
    {
      rating: 5,
      title: "Worth every cent",
      body: "I hesitated over the price, but after a month of heavy use it still looks and performs like new.",
    },
    {
      rating: 4,
      title: "Excellent build",
      body: "Sturdy, well balanced and exactly as described. Took a couple of sessions to get used to it.",
    },
    {
      rating: 4,
      title: "Does the job really well",
      body: "Reliable and consistent. Our whole training group ended up buying the same one.",
    },
    {
      rating: 3,
      title: "Good but pricey",
      body: "Performance is great. I just wish it came with a carry case at this price.",
    },
  ],
  accessories: [
    {
      rating: 5,
      title: "Use it every single day",
      body: "Small thing, big difference. It has become part of my routine and I'd be lost without it.",
    },
    {
      rating: 5,
      title: "Exceeded expectations",
      body: "Better made than I expected and it has survived a lot of sweaty sessions already.",
    },
    {
      rating: 4,
      title: "Really happy with it",
      body: "Comfortable, reliable and looks great. Setup took about two minutes.",
    },
    {
      rating: 4,
      title: "Great training companion",
      body: "Does exactly what it promises. Battery and durability have been spot on so far.",
    },
    {
      rating: 3,
      title: "Nice, a few quirks",
      body: "Works well overall. It took me a while to find the right fit and settings.",
    },
  ],
};

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Sample reviews, always the same for a given product (no randomness, so pages render identically). */
export function getReviews(product: Pick<Product, "id" | "category">, count = 4): Review[] {
  const seed = hash(product.id);
  const pool = COPY[product.category];
  return Array.from({ length: count }, (_, i) => {
    const copy = pool[(seed + i) % pool.length] ?? pool[0]!;
    return {
      id: `${product.id}-${i}`,
      author: AUTHORS[(seed + i * 3) % AUTHORS.length] ?? "Alex P.",
      when: WHEN[(seed + i * 5) % WHEN.length] ?? "1 month ago",
      verified: (seed + i) % 4 !== 0,
      ...copy,
    };
  });
}

/** Share of 5, 4, 3, 2 and 1 star ratings (percent, sums to 100) consistent with the average. */
export function ratingBreakdown(rating: number): number[] {
  const five = Math.round(Math.min(1, Math.max(0, (rating - 3.4) / 1.6)) * 90);
  const four = Math.round((100 - five) * 0.6);
  const three = Math.round((100 - five - four) * 0.6);
  const two = Math.round((100 - five - four - three) * 0.5);
  return [five, four, three, two, 100 - five - four - three - two];
}
