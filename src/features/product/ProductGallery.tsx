import { ClientOnly } from "@tanstack/react-router";
import { Box, Minus, Pause, Play, Plus } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { SceneBoundary } from "@/components/SceneBoundary";
import type { Product } from "@/data/products";
import { modelKind } from "./model";

const InspectScene = lazy(() => import("./InspectScene"));

const NEAR = 4;
const FAR = 9;
const START = 6;

const control =
  "glass grid size-10 place-items-center rounded-full transition-colors hover:text-cyan disabled:opacity-40";

function Loading() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="bg-energy size-40 animate-pulse rounded-full opacity-60 blur-2xl" />
    </div>
  );
}

interface ProductGalleryProps {
  product: Product;
  /** Hex of the selected color; tints the 3D model. */
  tint: string;
}

export function ProductGallery({ product, tint }: ProductGalleryProps) {
  const [view, setView] = useState<number | "3d">(0);
  const [distance, setDistance] = useState(START);
  const [spin, setSpin] = useState(true);
  const photo = view === "3d" ? undefined : (product.images[view] ?? product.images[0]);

  const unavailable = (
    <div className="absolute inset-0">
      {product.images[0] ? (
        <img src={product.images[0]} alt={product.name} className="size-full object-cover" />
      ) : null}
      <p className="glass absolute inset-x-4 bottom-4 rounded-2xl px-4 py-3 text-sm">
        The 3D view isn't available on this device, so here's the photo instead.
      </p>
    </div>
  );

  return (
    <div>
      <div className="glass relative aspect-square overflow-hidden rounded-3xl">
        {view === "3d" ? (
          <>
            <div className="absolute inset-0" aria-hidden>
              <div className="aura-blob bg-cyan top-[5%] left-[10%] size-[60%]" />
              <div className="aura-blob bg-purple top-[40%] left-[45%] size-[55%] [animation-delay:-6s]" />
            </div>
            <ClientOnly fallback={<Loading />}>
              <SceneBoundary fallback={unavailable}>
                <Suspense fallback={<Loading />}>
                  <InspectScene
                    kind={modelKind(product)}
                    tint={tint}
                    hint={`${product.name} ${product.sport}`.toLowerCase()}
                    distance={distance}
                    spin={spin}
                  />
                </Suspense>
              </SceneBoundary>
            </ClientOnly>
            <p className="glass pointer-events-none absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold tracking-widest uppercase">
              Drag to rotate
            </p>
            <div className="absolute right-4 bottom-4 flex gap-2">
              <button
                type="button"
                aria-label={spin ? "Pause rotation" : "Resume rotation"}
                onClick={() => setSpin((s) => !s)}
                className={control}
              >
                {spin ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <button
                type="button"
                aria-label="Zoom out"
                disabled={distance >= FAR}
                onClick={() => setDistance((d) => Math.min(FAR, d + 1))}
                className={control}
              >
                <Minus className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={distance <= NEAR}
                onClick={() => setDistance((d) => Math.max(NEAR, d - 1))}
                className={control}
              >
                <Plus className="size-4" />
              </button>
            </div>
          </>
        ) : photo ? (
          <img
            key={photo}
            src={photo}
            alt={product.name}
            fetchPriority="high"
            width={1200}
            height={1200}
            className="size-full object-cover"
          />
        ) : null}
      </div>

      <div
        className="no-scrollbar mt-3 flex gap-3 overflow-x-auto p-1"
        role="group"
        aria-label="Product views"
      >
        {product.images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            aria-label={`Photo ${i + 1}`}
            aria-pressed={view === i}
            onClick={() => setView(i)}
            className="size-20 shrink-0 overflow-hidden rounded-2xl opacity-60 ring-cyan transition aria-pressed:opacity-100 aria-pressed:ring-2 hover:opacity-100"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              width={160}
              height={160}
              className="size-full object-cover"
            />
          </button>
        ))}
        <button
          type="button"
          aria-pressed={view === "3d"}
          onClick={() => setView("3d")}
          className="glass flex size-20 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl text-xs font-bold tracking-widest uppercase ring-cyan transition aria-pressed:text-cyan aria-pressed:ring-2 hover:text-cyan"
        >
          <Box className="size-6" /> 3D view
        </button>
      </div>
    </div>
  );
}
