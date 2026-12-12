import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/layout/Footer";
import { HeroStage } from "@/features/home/HeroStage";
import { BrandHighlights, CategoryPortals, FeaturedCarousel } from "@/features/home/HomeSections";

const title = "Apex Athletics — Sports shoes, gear and accessories";
const description =
  "Shop running shoes, basketballs, rackets, smartwatches and training gear from Nike, Adidas, Hoka, Garmin and more.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <HeroStage />
      <CategoryPortals />
      <FeaturedCarousel />
      <BrandHighlights />
      <Footer />
    </main>
  );
}
