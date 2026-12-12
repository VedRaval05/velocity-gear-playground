import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Link to="/" className="flex items-center gap-2">
          <Logo className="size-6" />
          <span className="font-display text-lg font-extrabold uppercase italic">Apex Athletics</span>
        </Link>
        <p className="text-center text-sm text-muted-foreground">
          Demo store. Product names belong to their brands; nothing here is for sale.
        </p>
        <Link to="/shop" className="text-sm font-semibold text-cyan hover:underline">
          Shop all gear
        </Link>
      </div>
    </footer>
  );
}
