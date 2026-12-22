import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import StatsStrip from "../components/StatsStrip";
import EditorialMarquee from "../components/Marquee";
import CtaBanner from "../components/CtaBanner";
import Testimonials from "../components/Testimonials";
import FaqAccordion from "../components/FaqAccordion";
import { Reveal, MaskedLine, SectionHeading, EASE } from "../components/Reveal";
import { fetchProducts } from "../lib/api";
import { SITE, WA, IMAGES, PROCESS_STEPS, APART, TABS } from "../config/site";
import { Button } from "../components/ui/button";
import WorkGallery from "@/components/WorkGallery";
import Seo, { LocalBusinessJsonLd } from "@/components/Seo";
import PurifierHero from "@/components/purifier/PurifierHero";

const ACTION_CARDS = [
  {
    title: "Browse Products",
    line: "Genuine purifiers with honest specs",
    to: "/products",
    testid: "hero-action-card-products",
  },
  {
    title: "Book Installation / Service",
    line: "Same-day doorstep technician",
    href: WA.service,
    testid: "hero-action-card-service",
  },
  {
    title: "Get Expert Advice",
    line: "Free TDS test & consultation",
    href: WA.advice,
    testid: "hero-action-card-advice",
  },
];

/* ───────── 3D model (Sketchfab: "Reverse Osmosis Water Filter" by Manny) ─────────
   Credit the author in your footer (CC license):
   "3D model: Reverse Osmosis Water Filter by Manny / Sketchfab"          */
const SKETCHFAB_ID = "e3a7dce6f8854fc389c29f02237b7a41";
const SKETCHFAB_API =
  "https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js";

/* How far the camera sits from the model. 1 = Sketchfab default,
   1.4 = 40% farther away (smaller model). Change this one number to resize. */
const CAMERA_DISTANCE = 1.4;

/* Mobile spin: speed (negative = same direction as desktop) and how far
   above eye-level the camera sits, in radians (0.15 ≈ 9°). */
const MOBILE_SPIN = -0.2;
const MOBILE_PITCH = 0.15;

/* Nudge the model inside its frame, as a % of the frame size.
   Negative X = move left, positive X = move right. Negative Y = up. */
const MODEL_NUDGE_X = "0%";
const MODEL_NUDGE_Y = "0%";

function PurifierModel() {
  const frameRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const start = () => {
      if (cancelled || !frameRef.current || !window.Sketchfab) return;
      // Phones/tablets (below Tailwind's lg breakpoint): slow turntable spin.
      const isMobile = window.matchMedia("(max-width: 1023px)").matches;
      const client = new window.Sketchfab(frameRef.current);
      client.init(SKETCHFAB_ID, {
        autostart: 1,
        autospin: isMobile ? MOBILE_SPIN : -0.25, // negative = reverse direction
        // Mobile: keep the camera near eye-level so the spin is a clean
        // turntable around the model's own vertical axis (no top-down wobble).
        ...(isMobile && {
          orbit_constraint_pitch_down: MOBILE_PITCH,
          orbit_constraint_pitch_up: MOBILE_PITCH,
        }),
        preload: 1,
        dnt: 1,
        transparent: 1,
        camera: 0, // no intro zoom animation
        scrollwheel: 0,
        double_click: 0,
        ui_controls: 0,
        ui_infos: 0,
        ui_inspector: 0,
        ui_watermark: 0,
        ui_hint: 0,
        ui_ar: 0,
        ui_help: 0,
        ui_settings: 0,
        ui_vr: 0,
        ui_fullscreen: 0,
        ui_annotations: 0,
        ui_stop: 0,
        success: (api) => {
          api.start();
          api.addEventListener("viewerready", () => {
            // Move the camera back along its own line of sight (no animation).
            api.getCameraLookAt((err, cam) => {
              if (err || cancelled) return;
              const [px, py, pz] = cam.position;
              const [tx, ty, tz] = cam.target;
              api.setCameraLookAt(
                [
                  tx + (px - tx) * CAMERA_DISTANCE,
                  ty + (py - ty) * CAMERA_DISTANCE,
                  tz + (pz - tz) * CAMERA_DISTANCE,
                ],
                cam.target,
                0,
              );
            });
          });
        },
        error: () => {},
      });
    };

    if (window.Sketchfab) {
      start();
    } else {
      let script = document.querySelector(`script[src="${SKETCHFAB_API}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = SKETCHFAB_API;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", start);
    }
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      title="Water Zone RO purifier, rotating 3D view"
      allow="autoplay; fullscreen; xr-spatial-tracking"
      className="absolute -inset-x-16 -inset-y-28 h-[calc(100%+14rem)] w-[calc(100%+8rem)] max-w-none border-0 bg-transparent"
      style={{ transform: `translate(${MODEL_NUDGE_X}, ${MODEL_NUDGE_Y})` }}
      data-testid="hero-purifier-3d"
    />
  );
}

const NO_MENU = (e) => e.preventDefault();

function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#061631] text-white"
      data-testid="hero-section"
    >
      {/* Background video: soft, muted, no controls, no context menu */}
      {!reduce && (
        <video
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover opacity-[0.22] blur-[2px] saturate-50"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/video/water-poster.jpg"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          controlsList="nodownload nofullscreen noremoteplayback"
          onContextMenu={NO_MENU}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/video/water-loop.webm" type="video/webm" />
          <source src="/video/water-loop.mp4" type="video/mp4" />
        </video>
      )}

      {/* Brand-blue light: a wide glow behind the model */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_74%_52%,rgba(21,101,192,0.42),transparent_70%)]" />

      {/* Vignette + fades so text stays readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061631] via-[#061631]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#061631] to-transparent" />
      {/* Dark fade at the very top so the navbar logo has a near-black backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-[#02060d] via-[#02060d]/70 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-[1800px] flex-1 items-center gap-4 px-4 pb-10 pt-32 sm:px-6 lg:grid-cols-2 lg:px-12 lg:pt-28 2xl:px-20">
        {/* Left: copy */}
        {/* Mobile only: dark veil between the model and the text */}
        <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#061631]/45 via-[#061631]/50 to-[#061631]/75 lg:hidden" />

        <div className="relative z-10 text-center flex flex-col items-center md:items-start [text-shadow:0_2px_16px_rgba(2,6,13,0.95),0_0_2px_rgba(2,6,13,0.8)] md:text-left lg:[text-shadow:none]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sky-300"
            data-testid="hero-rating-badge"
          >
            <span className="h-px w-8 bg-sky-300/60" />
            <Star className="h-3 w-3" fill="currentColor" strokeWidth={0} />
            {SITE.rating.score} · {SITE.rating.label}
          </motion.div>

          <h1
            className="mt-7 font-display font-bold leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-[clamp(3rem,4.4vw,6.5rem)]"
            data-testid="hero-headline"
          >
            <MaskedLine delay={0.25}>Water, the way</MaskedLine>
            <MaskedLine delay={0.37}>
              it should{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-cyan-200 to-sky-100 [text-shadow:none] drop-shadow-[0_2px_10px_rgba(2,6,13,0.9)] lg:drop-shadow-none">
                taste
              </span>
              .
            </MaskedLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-white/90 lg:text-white/70 lg:mx-0 2xl:max-w-xl 2xl:text-lg"
            data-testid="hero-subheadline"
          >
            Genuine RO, UV & UF purifiers with free water testing and
            installation — trusted by Belgavi homes since {SITE.established}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-9 flex items-center gap-4 sm:flex-row lg:items-start"
          >
            <Button
              asChild
              className="h-12 rounded-full bg-white px-8 text-[#061631] hover:bg-sky-100"
            >
              <Link to="/products">
                Explore purifiers <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <a
              href={WA.advice}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 px-2 text-sm text-white/90 transition-colors hover:text-white lg:text-white/70"
            >
              <span className="border-b border-white/30 pb-0.5 group-hover:border-sky-300">
                Free water test at home
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="mt-10 w-full max-w-xl 2xl:max-w-2xl"
          >
            <SearchBar compact />
          </motion.div>
        </div>

        {/* Right: rotating 3D purifier — model only */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="pointer-events-none absolute inset-x-0 top-[14svh] z-0 h-[72svh] select-none opacity-[0.7] brightness-[0.45] lg:pointer-events-auto lg:relative lg:inset-auto lg:top-auto lg:z-auto lg:mx-auto lg:h-[clamp(560px,74svh,1000px)] lg:w-full lg:max-w-[clamp(480px,42vw,920px)] lg:select-auto lg:justify-self-center lg:opacity-100 lg:brightness-100"
        >
          {/* Halo lives outside the clipped box and is a gradient (not a blur),
              so it fades to the page colour with no visible edge. */}
          <div className="pointer-events-none absolute -inset-[35%] bg-[radial-gradient(closest-side,rgba(56,140,255,0.17),rgba(56,140,255,0.06)_55%,transparent)]" />

          {/* Clipped box: hides Sketchfab's title bar, buttons and logo. */}
          <div className="absolute inset-0 overflow-hidden flex items-center">
            {/* <PurifierModel /> */}
            <PurifierHero height={640} autoplay={false} />
          </div>
        </motion.div>
      </div>

      {/* Bottom strip: quiet replacement for the 3 big cards */}
      <div
        className="relative mx-auto w-full max-w-[1800px] px-4 pb-10 sm:px-6 lg:px-12 2xl:px-20"
        data-testid="hero-action-cards"
      >
        <div className="grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {ACTION_CARDS.map((c) => {
            const body = (
              <div className="group flex items-center justify-between gap-4 px-2 py-5 sm:px-8">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {c.title}
                  </p>
                  <p className="mt-0.5 text-xs text-white/50">{c.line}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
              </div>
            );
            return c.to ? (
              <Link key={c.testid} to={c.to} data-testid={c.testid}>
                {body}
              </Link>
            ) : (
              <a
                key={c.testid}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={c.testid}
              >
                {body}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TabsSection() {
  const [tab, setTab] = useState("home");
  const [all, setAll] = useState([]);
  useEffect(() => {
    fetchProducts({ limit: 48 })
      .then((r) => setAll(r.data.items))
      .catch(() => {});
  }, []);
  const cfg = TABS[tab];
  const featured = all
    .filter(
      (p) =>
        p.suitable_for.includes(cfg.match.suitable_for) &&
        cfg.match.categories.includes(p.category),
    )
    .slice(0, 3);

  return (
    <section
      className="bg-white py-20 lg:py-28"
      data-testid="segmented-tabs-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Who it's for"
            title="The right purification, whatever your water"
            sub="Homes on borewell supply, workplaces with daily footfall and factories running high-volume lines need very different machines. Pick your world."
          />
          <Reveal delay={0.1} className="shrink-0">
            <div
              className="relative flex rounded-full border border-slate-200 bg-slate-100 p-1.5"
              data-testid="segmented-tabs-toggle"
            >
              {Object.entries(TABS).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  data-testid={`segmented-tab-${key}`}
                  className={`relative rounded-full px-5 sm:px-7 py-2.5 text-sm font-semibold transition-colors duration-300 ${tab === key ? "text-white" : "text-slate-600 hover:text-navy"}`}
                >
                  {tab === key && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
            data-testid={`segmented-tab-content-${tab}`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-600">
                {cfg.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy">
                {cfg.headline}
              </h3>
              <ul className="mt-7 space-y-4">
                {cfg.benefits.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.08,
                      duration: 0.4,
                      ease: EASE,
                    }}
                    className="flex items-start gap-3 text-sm lg:text-base text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />{" "}
                    {b}
                  </motion.li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-9 rounded-full bg-navy hover:bg-navy-light px-7 h-12 text-white"
                data-testid={`segmented-tab-cta-${tab}`}
              >
                <Link
                  to={
                    tab === "industrial"
                      ? "/products?category=Commercial"
                      : `/products?suitable=${cfg.match.suitable_for}`
                  }
                >
                  Explore {cfg.label} purifiers{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="space-y-4">
              {featured.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.09,
                    duration: 0.45,
                    ease: EASE,
                  }}
                  className="group flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-white p-3.5 shadow-card transition-all duration-300 hover:shadow-water"
                  data-testid={`segmented-tab-product-${p.slug}`}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-600">
                      {p.category}
                      {p.badge ? ` · ${p.badge}` : ""}
                    </p>
                    <h4 className="truncate font-display font-semibold text-navy">
                      {p.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {p.capacity} · {p.stages} · TDS to{" "}
                      {p.tds_max.toLocaleString("en-IN")} ppm
                    </p>
                  </div>
                  <a
                    href={WA.product(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${p.name} on WhatsApp`}
                    data-testid={`segmented-tab-enquire-${p.slug}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* Horizontal "How it works" — full-image cards with the text on top of the photo.
   • Desktop (lg+): the section pins to the screen and vertical scrolling slides
     the steps sideways, then releases to the next section.
   • Phones/tablets (or reduced-motion): a swipeable row with snap points. */
function ProcessSection() {
  const reduce = useReducedMotion();
  const n = PROCESS_STEPS.length;
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${((n - 1) / n) * 100}%`],
  );
  const counter = useTransform(scrollYProgress, (v) =>
    String(Math.min(n - 1, Math.round(v * (n - 1))) + 1).padStart(2, "0"),
  );

  return (
    <section data-testid="process-section">
      {/* ───────── Desktop: pinned, scroll-driven horizontal track ───────── */}
      {!reduce && (
        <div
          ref={trackRef}
          className="relative hidden lg:block"
          style={{ height: `${n * 100}svh` }}
        >
          <div className="sticky top-0 flex h-svh flex-col overflow-hidden pb-6 pt-24">
            <div className="shrink-0 px-12">
              <SectionHeading
                center
                eyebrow="How it works"
                title="From first test to years of pure water"
              />
            </div>

            <div className="min-h-0 flex-1 pt-6">
              <motion.div
                style={{ x, width: `${n * 100}%` }}
                className="flex h-full will-change-transform"
              >
                {PROCESS_STEPS.map((s) => (
                  <div
                    key={s.n}
                    className="h-full px-12 2xl:px-20"
                    style={{ width: `${100 / n}%` }}
                  >
                    <article className="group relative mx-auto h-full w-full max-w-7xl overflow-hidden rounded-[2rem] shadow-water">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                      />
                      {/* readability: dark at the bottom-left where the text sits */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#02060d]/90 via-[#02060d]/35 to-[#02060d]/10" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#02060d]/60 via-transparent to-transparent" />

                      <span
                        className="pointer-events-none absolute right-8 top-2 select-none font-display text-[11rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)] 2xl:text-[14rem]"
                        data-testid="process-step-number"
                      >
                        {s.n}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-10 2xl:p-14">
                        <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                          Step {s.n}
                        </span>
                        <h3 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-white 2xl:text-5xl">
                          {s.title}
                        </h3>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 lg:text-lg">
                          {s.desc}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* progress */}
            <div className="mx-auto mt-5 flex w-full max-w-7xl shrink-0 items-center gap-4 px-12 2xl:px-0">
              <motion.span className="w-6 font-display text-sm font-semibold tabular-nums text-navy">
                {counter}
              </motion.span>
              <div className="h-px flex-1 bg-slate-300">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="h-px origin-left bg-navy"
                />
              </div>
              <span className="font-display text-sm font-semibold tabular-nums text-slate-400">
                {String(n).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ───────── Mobile / tablet: swipe row ───────── */}
      <div className={`py-20 ${reduce ? "" : "lg:hidden"}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="How it works"
            title="From first test to years of pure water"
            sub="Four simple steps, handled end-to-end by Belgavi's own water experts."
          />
        </div>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {PROCESS_STEPS.map((s) => (
            <article
              key={s.n}
              className="relative aspect-[3/4] w-[82%] max-w-sm shrink-0 snap-center overflow-hidden rounded-3xl shadow-card sm:w-[60%]"
            >
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02060d]/90 via-[#02060d]/40 to-[#02060d]/10" />
              <span className="pointer-events-none absolute right-5 top-3 select-none font-display text-7xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]">
                {s.n}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {s.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApartSection() {
  return (
    <section
      className="bg-secondary/50 py-20 lg:py-28"
      data-testid="apart-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          center
          eyebrow="Why Water Zone"
          title="What sets us apart"
          sub="The four promises behind every purifier we install in Belgavi."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {APART.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.08} className="h-full">
              <div
                className="group h-full overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-water"
                data-testid={`apart-card-${i}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                  <span className="absolute bottom-3 left-4 font-display text-3xl font-bold text-white">
                    {a.n}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {a.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrendingSection() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetchProducts({ trending: "true", limit: 4, sort: "popular" })
      .then((r) => setItems(r.data.items))
      .catch(() => {});
  }, []);
  return (
    <section className="py-20 lg:py-28" data-testid="trending-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Most wanted"
            title="Trending purifiers right now"
          />
          <Reveal delay={0.1}>
            <Button
              asChild
              variant="outline"
              className="rounded-full h-11 px-6 border-slate-300 text-navy"
              data-testid="trending-view-all"
            >
              <Link to="/products">
                View all products <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingBanner() {
  return (
    <section
      className="relative overflow-hidden bg-navy-dark noise py-20 lg:py-28"
      data-testid="closing-banner"
    >
      <motion.div
        className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-teal-500/20 blur-[140px]"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Genuine. Certified. Trusted
          <br />
          by families in{" "}
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
            {SITE.city}
          </span>
          .
        </h2>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              className="h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 text-white"
              data-testid="closing-whatsapp-button"
            >
              <a href={WA.quote} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" /> Enquire on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-white/30 px-8 text-navy hover:bg-white/10"
              data-testid="closing-call-button"
            >
              <a href={SITE.phoneHref}>
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Seo path="/" />
      <LocalBusinessJsonLd />
      <Hero />
      <EditorialMarquee />
      {/* <TabsSection /> */}
      <WorkGallery />
      <StatsStrip />
      <ProcessSection />
      <CtaBanner
        title="Unsure about your borewell TDS? Get a free water test at your doorstep."
        sub="Our technician measures your water's TDS and hardness, inspects your plumbing point and hands you a written recommendation — free, anywhere in Belgavi city."
        image={IMAGES.ctaBanner}
        waMessage="Hello Water Zone, I would like to book a free water test at my home in Belgavi."
        testid="home-cta-banner"
      />
      <ApartSection />
      <TrendingSection />
      <section
        className="bg-secondary/50 py-20 lg:py-28"
        data-testid="testimonials-section"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="Belgavi speaks"
            title="Reviews from the neighbourhoods we serve"
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28" data-testid="faq-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Good to know"
              title="Questions families ask us every week"
              sub="Can't find your answer? Message us on WhatsApp — a real technician replies, not a bot."
            />
          </div>
          <div className="lg:col-span-3">
            <Reveal delay={0.1}>
              <FaqAccordion />
            </Reveal>
          </div>
        </div>
      </section>
      <ClosingBanner />
    </>
  );
}
