import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "@/data/products";
import { useStore } from "@/store/useStore";

const title = "Your cart — Apex Athletics";
const description = "Review the gear in your Apex Athletics cart.";

export const Route = createFileRoute("/cart")({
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
  component: Cart,
});

const stepper = "glass grid size-8 place-items-center rounded-full hover:text-cyan";

function Cart() {
  const products = useStore((s) => s.products);
  const cart = useStore((s) => s.cart);
  const setQuantity = useStore((s) => s.setQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);

  const lines = cart.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ item, product }] : [];
  });
  const subtotal = lines.reduce((sum, { item, product }) => sum + product.price * item.quantity, 0);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 pt-28 pb-20">
      <h1 className="font-display text-6xl leading-none font-extrabold uppercase italic md:text-8xl">Your cart</h1>

      {lines.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          Your cart is empty.{" "}
          <Link to="/shop" className="font-semibold text-cyan hover:underline">
            Start shopping
          </Link>
        </p>
      ) : (
        <>
          <ul className="mt-8 space-y-3">
            {lines.map(({ item, product }) => (
              <li
                key={`${item.productId}-${item.color}-${item.size}`}
                className="glass grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl p-3"
              >
                <img src={product.images[0]} alt="" loading="lazy" width={160} height={160} className="size-20 rounded-2xl object-cover" />
                <div className="min-w-0">
                  <h2 className="truncate font-bold">{product.name}</h2>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.color} · {item.size}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" className={stepper} aria-label={`Decrease ${product.name}`} onClick={() => setQuantity(item, item.quantity - 1)}>
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                    <button type="button" className={stepper} aria-label={`Increase ${product.name}`} onClick={() => setQuantity(item, item.quantity + 1)}>
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="font-display text-2xl font-extrabold italic">{formatPrice(product.price * item.quantity)}</p>
                  <button type="button" aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(item)} className="text-muted-foreground hover:text-coral">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="glass mt-6 flex items-center justify-between rounded-3xl p-5">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-energy font-display text-4xl font-extrabold italic">{formatPrice(subtotal)}</span>
          </div>
        </>
      )}
    </main>
  );
}
