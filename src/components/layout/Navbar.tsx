import { Link } from "@tanstack/react-router";
import { Heart, Scale, ShoppingBag, Store } from "lucide-react";
import type { ReactNode } from "react";
import { selectCartCount, useStore } from "@/store/useStore";
import { Logo } from "./Logo";

function Badge({ count, tone }: { count: number; tone: string }) {
  if (count === 0) return null;
  return (
    <span
      className={`absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-extrabold text-primary-foreground ${tone}`}
    >
      {count}
    </span>
  );
}

const iconLink =
  "relative grid size-10 place-items-center rounded-full transition-colors hover:bg-foreground/10";

export function Navbar() {
  const cartCount = useStore(selectCartCount);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const compareCount = useStore((s) => s.compare.length);

  const textLink = (to: "/" | "/shop", label: ReactNode) => (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-foreground/10 data-[status=active]:text-foreground"
    >
      {label}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pr-2 pl-4 shadow-lg"
      >
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Apex Athletics home">
          <Logo className="size-7" />
          <span className="font-display text-xl leading-none font-extrabold tracking-wide uppercase italic">
            Apex<span className="hidden text-cyan min-[400px]:inline"> Athletics</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {textLink("/", "Home")}
          {textLink("/shop", "Shop")}
        </div>

        <div className="flex items-center gap-0.5">
          <Link to="/shop" className={`${iconLink} sm:hidden`} aria-label="Shop">
            <Store className="size-5" />
          </Link>
          <Link
            to="/wishlist"
            search={{ tab: "compare" }}
            className={iconLink}
            aria-label={`Compare, ${compareCount} items`}
          >
            <Scale className="size-5" />
            <Badge count={compareCount} tone="bg-volt" />
          </Link>
          <Link to="/wishlist" className={iconLink} aria-label={`Wishlist, ${wishlistCount} items`}>
            <Heart className="size-5" />
            <Badge count={wishlistCount} tone="bg-coral" />
          </Link>
          <Link to="/cart" className={iconLink} aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBag className="size-5" />
            <Badge count={cartCount} tone="bg-cyan" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
