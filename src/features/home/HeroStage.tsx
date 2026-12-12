import { ClientOnly, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronsDown, Feather, Wind, Zap } from "lucide-react";
import { lazy, Suspense, useEffect, useRef } from "react";
import { SceneBoundary } from "@/components/SceneBoundary";
import { getPoses, stage } from "./stage";

const HeroScene = lazy(() => import("./HeroScene"));

const CALLOUTS = [
  {
    icon: Feather,
    kicker: "01 — Propulsion",
    title: "Ultra-Light Carbon Plate",
    body: "A full-length carbon plate snaps you forward with every stride while adding almost nothing to the scale.",
    stat: "38 g",
    statLabel: "plate weight",
    position: "md:bottom-auto md:left-[8%] md:top-1/2 md:w-[380px] md:-translate-y-1/2",
    tone: "text-cyan",
  },
  {
    icon: Wind,
    kicker: "02 — Airflow",
    title: "360° Breathable Mesh",
    body: "Engineered mesh wraps the whole foot, pulling heat out and fresh air in from heel to toe.",
    stat: "3×",
    statLabel: "more airflow",
    position: "md:bottom-auto md:right-[8%] md:top-1/2 md:w-[380px] md:-translate-y-1/2",
    tone: "text-volt",
  },
  {
    icon: Zap,
    kicker: "03 — Response",
    title: "Explosive Energy Return",
    body: "Supercritical foam compresses, loads and fires back, so mile twenty feels like mile two.",
    stat: "87%",
    statLabel: "energy returned",
    position: "md:bottom-[6%] md:left-1/2 md:w-[560px] md:-translate-x-1/2",
    tone: "text-coral",
  },
] as const;

/** Static stand-in shown while the 3D scene loads or if WebGL is unavailable. */
function SceneFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="bg-energy size-56 rounded-full opacity-70 blur-2xl md:size-80" />
    </div>
  );
}

export function HeroStage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const [hero, p1, p2, p3] = getPoses(mobile);
    Object.assign(stage, hero);

    const ctx = gsap.context(() => {
      const heroCopy = el.querySelector("[data-hero-copy]");
      const hint = el.querySelector("[data-scroll-hint]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-callout]", el);
      const bar = el.querySelector("[data-progress]");
      const [c1, c2, c3] = cards;
      if (!heroCopy || !c1 || !c2 || !c3) return;

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      const show = { autoAlpha: 1, y: 0, duration: 0.5 };
      const hide = { autoAlpha: 0, y: -50, duration: 0.4 };

      tl.to(heroCopy, { autoAlpha: 0, y: -80, duration: 0.6 }, 0.1)
        .to(hint, { autoAlpha: 0, duration: 0.2 }, 0.05)
        .to(stage, { ...p1, duration: 1 }, 0.1)
        .fromTo(c1, { autoAlpha: 0, y: 60 }, show, 0.7)
        .to(c1, hide, 1.6)
        .to(stage, { ...p2, duration: 1 }, 1.6)
        .fromTo(c2, { autoAlpha: 0, y: 60 }, show, 2.2)
        .to(c2, hide, 3.1)
        .to(stage, { ...p3, duration: 1 }, 3.1)
        .fromTo(c3, { autoAlpha: 0, y: 60 }, show, 3.7)
        .to({}, { duration: 0.6 }, 4.2);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: tl.duration() }, 0);
    }, el);

    return () => {
      ctx.revert();
      Object.assign(stage, hero);
    };
  }, []);

  return (
    <section ref={root} className="relative h-[480vh]" aria-label="Featured shoe">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Animated gradient aura */}
        <div className="absolute inset-0" aria-hidden>
          <div className="aura-blob bg-cyan top-[10%] left-[45%] size-[42vmax]" />
          <div className="aura-blob bg-coral top-[35%] left-[65%] size-[34vmax] [animation-delay:-5s]" />
          <div className="aura-blob bg-purple top-[45%] left-[5%] size-[38vmax] [animation-delay:-9s]" />
          <div className="aura-blob bg-volt top-[-10%] left-[15%] size-[22vmax] opacity-30 [animation-delay:-3s]" />
          <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background" />
        </div>

        <ClientOnly fallback={<SceneFallback />}>
          <SceneBoundary fallback={<SceneFallback />}>
            <Suspense fallback={<SceneFallback />}>
              <HeroScene />
            </Suspense>
          </SceneBoundary>
        </ClientOnly>

        {/* Hero copy */}
        <div
          data-hero-copy
          className="absolute inset-x-0 bottom-0 flex flex-col px-5 pb-20 md:inset-y-0 md:left-0 md:right-auto md:w-[52%] md:justify-center md:px-[6vw] md:pt-16 md:pb-0"
        >
          <p className="glass mb-4 w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-widest text-cyan uppercase">
            New season · Apex Velocity
          </p>
          <h1 className="font-display text-6xl leading-[0.88] font-extrabold tracking-tight uppercase italic sm:text-7xl lg:text-8xl">
            Move <span className="text-energy pr-2">faster</span>
            <br />
            than yesterday
          </h1>
          <p className="mt-5 max-w-md text-base text-muted-foreground md:text-lg">
            Shoes, gear and accessories from the brands athletes trust. Scroll to take the
            season's fastest shoe apart.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="bg-energy shadow-glow inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              Shop the drop <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/shop"
              search={{ category: "shoes" }}
              className="glass inline-flex items-center rounded-full px-6 py-3 font-semibold transition-colors hover:text-cyan"
            >
              Explore shoes
            </Link>
          </div>
        </div>

        {/* Feature callouts, revealed by scroll */}
        {CALLOUTS.map((c) => (
          <article
            key={c.title}
            data-callout
            className={`glass invisible absolute inset-x-4 bottom-10 rounded-3xl p-6 opacity-0 md:inset-x-auto md:p-7 ${c.position}`}
          >
            <div className="flex items-center gap-3">
              <span className={`glass grid size-11 place-items-center rounded-2xl ${c.tone}`}>
                <c.icon className="size-5" />
              </span>
              <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                {c.kicker}
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl leading-none font-extrabold uppercase italic md:text-5xl">
              {c.title}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">{c.body}</p>
            <p className="mt-5 flex items-baseline gap-2">
              <span className={`font-display text-5xl font-extrabold italic ${c.tone}`}>{c.stat}</span>
              <span className="text-sm text-muted-foreground">{c.statLabel}</span>
            </p>
          </article>
        ))}

        <div
          data-scroll-hint
          className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase"
        >
          <ChevronsDown className="size-4 animate-bounce" /> Scroll
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-foreground/10" aria-hidden>
          <div data-progress className="bg-energy h-full origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
}
