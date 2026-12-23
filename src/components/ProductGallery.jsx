import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, Flame } from "lucide-react";

const ZOOM = 2.4;

/**
 * Multi-view product gallery with desktop hover zoom popup.
 * Pass `images` (preferred) or a single `image`.
 */
export default function ProductGallery({
  images,
  image,
  alt = "Product",
  category,
  trending = false,
}) {
  const views = useMemo(() => {
    const list = (images?.length ? images : image ? [image] : []).filter(
      Boolean,
    );
    return [...new Set(list)];
  }, [images, image]);

  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const stageRef = useRef(null);

  const src = views[Math.min(active, views.length - 1)] || image;

  const onMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setPos({
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
    });
  };

  if (!src) return null;

  return (
    <div className="relative" data-testid="product-gallery">
      <div className="flex gap-3 sm:gap-4">
        {views.length > 1 && (
          <div
            className="flex w-16 shrink-0 flex-col gap-2.5 sm:w-[4.5rem]"
            data-testid="product-gallery-thumbs"
          >
            {views.map((url, i) => (
              <button
                key={`${url}-${i}`}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-label={`View ${i + 1}`}
                aria-current={i === active}
                className={`aspect-square overflow-hidden rounded-2xl border-2 transition-all ${
                  i === active
                    ? "border-teal-600 shadow-sm"
                    : "border-slate-200/80 opacity-80 hover:opacity-100 hover:border-teal-400/60"
                }`}
                data-testid={`product-gallery-thumb-${i}`}
              >
                <img
                  src={url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="relative min-w-0 flex-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            ref={stageRef}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onMouseMove={onMove}
            className="group relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-water cursor-crosshair"
            data-testid="product-gallery-stage"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={src}
                src={src}
                alt={alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="aspect-[4/3] w-full object-cover"
                data-testid="product-detail-image"
                draggable={false}
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />

            <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
              {category && (
                <span className="rounded-full bg-navy/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  {category}
                </span>
              )}
              {trending && (
                <span className="flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-navy">
                  <Flame className="h-3.5 w-3.5" /> Trending
                </span>
              )}
            </div>
            <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white">
              <BadgeCheck className="h-4 w-4" /> Genuine Certified
            </span>

            {/* Lens marker — desktop hover only */}
            <div
              className={`pointer-events-none absolute hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 bg-white/15 shadow-lg backdrop-blur-[1px] transition-opacity duration-150 lg:block ${
                hovering ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-hidden
            />
          </motion.div>

          {/* Zoom popup */}
          <div
            className={`pointer-events-none absolute top-0 left-[calc(100%+1.25rem)] z-30 hidden h-full w-[min(28rem,42vw)] overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-water transition-opacity duration-200 xl:block ${
              hovering ? "opacity-100" : "opacity-0"
            }`}
            data-testid="product-gallery-zoom"
            aria-hidden={!hovering}
          >
            <div
              className="h-full w-full"
              style={{
                backgroundImage: `url(${src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: `${ZOOM * 100}%`,
                backgroundPosition: `${pos.x}% ${pos.y}%`,
              }}
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-teal-500/25" />
    </div>
  );
}
