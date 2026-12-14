<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Catalog seed lives in `src/data/products.ts`; pages read products from the zustand store (`src/store/useStore.ts`), never from the seed, so admin edits show everywhere.
- The store uses `persist` with `skipHydration`; `__root.tsx` rehydrates it in an effect. Why: SSR and first client render must match. Bump `version` when the persisted shape changes.
- Three.js code lives in `src/features/*/…Scene.tsx`, loaded with `React.lazy` behind `<ClientOnly>` and `SceneBoundary`. Why: SSR must not evaluate WebGL code and a WebGL failure must show the fallback, not a blank page.
- 3D models are procedural (no remote GLB/HDR fetches). Why: the stage must render offline and never hang in Suspense.
- Scroll-linked 3D: GSAP ScrollTrigger tweens the plain `stage` object (`src/features/home/stage.ts`); the scene reads it in `useFrame`. No React state per frame.
- Lenis + ScrollTrigger are wired once in `src/components/layout/SmoothScroll.tsx`.
- Colors come from tokens in `src/styles.css` (`cyan`, `coral`, `volt`, `purple`, `glass`, `bg-energy`, `text-energy`); no raw color utilities in components. Hex literals are allowed only in Three.js materials and product color swatches.
- Shop filters, sort, search text and grid/list view live in the URL; `parseShopSearch` in `src/features/shop/filter.ts` is the route's `validateSearch` and drops unset/default keys, and all filtering/sorting goes through `filterProducts` there. Why: shareable links, and one tested place for the rules.
- Widgets that measure the DOM on mount (e.g. the Radix price slider) render inside `<ClientOnly>` with a same-size fallback. Why: avoids hydration mismatches.
