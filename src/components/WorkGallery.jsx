import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight, X } from "lucide-react";
import { SITE, IMAGES } from "../config/site";
import { Button } from "./ui/button";

export default function WorkGallery() {
  const [active, setActive] = useState(null);
  const gallery = IMAGES.gallery ?? [];
  const videoRefs = useRef([]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const video = target;

          if (isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 },
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [gallery]);

  return (
    <section
      className="relative overflow-hidden"
      data-testid="instagram-spotlight-section"
    >
      <div className="absolute inset-0">
        <img
          src={IMAGES.closing}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-navy/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">
            <Instagram className="h-4 w-4" /> On Instagram
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1]">
            Real installs, tips &amp; water stories — live on{" "}
            <span className="italic text-teal-300">Instagram</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/70">
            We post job-site reels, before/after setups, filter tips and
            day-to-day service across {SITE.city}. Follow{" "}
            <span className="font-medium text-teal-300">
              {SITE.instagramHandle}
            </span>{" "}
            for the full feed — videos, updates and more.
          </p>
          <Button
            asChild
            className="mt-8 h-12 rounded-full bg-white px-7 text-navy hover:bg-teal-50"
            data-testid="instagram-see-more"
          >
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" /> See more on Instagram
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>

        {gallery.length > 0 && (
          <div
            className="mt-12 grid grid-flow-dense auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4"
            data-testid="work-gallery-grid"
          >
            {gallery.map((item, i) => {
              const isVideo = /\.(mp4|webm|ogg)$/i.test(item.src);

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActive(item)}
                  aria-label={`View ${isVideo ? "video" : "photo"}: ${item.alt}`}
                  className={`group relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
                    i === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  {isVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={item.src}
                      muted
                      loop
                      playsInline
                      preload="none"
                      onContextMenu={(e) => e.preventDefault()}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  )}

                  {isVideo && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-lg bg-black/50 p-3 px-4 text-white">
                        ▶
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/95 p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          {/\.(mp4|webm|ogg)$/i.test(active.src) ? (
            <video
              src={active.src}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(e) => e.preventDefault()}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={active.src}
              alt={active.alt}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </section>
  );
}
