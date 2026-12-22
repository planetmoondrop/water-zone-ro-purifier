import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Flame,
  Gauge,
  Layers,
  Droplets,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { WA } from "../config/site";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function ProductCard({ p, view = "grid", index = 0 }) {
  const isList = view === "list";
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-card transition-all duration-300 hover:shadow-water hover:border-teal-500/40 hover:-translate-y-1 flex ${isList ? "flex-row" : "flex-col h-full"}`}
      data-testid={`product-card-${p.slug}`}
    >
      <div
        className={`relative overflow-hidden ${isList ? "w-44 sm:w-56 shrink-0 aspect-[4/3]" : "aspect-[4/3] w-full"}`}
      >
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="rounded-full bg-navy/85 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
            {p.category}
          </span>
          {p.trending && (
            <span
              className="rounded-full bg-amber-400/95 px-3 py-1 text-[11px] font-semibold text-navy flex items-center gap-1"
              data-testid="product-badge-trending"
            >
              <Flame className="h-3 w-3" /> Trending
            </span>
          )}
        </div>
        <span
          className="absolute top-3 right-3 rounded-full bg-teal-600/95 px-3 py-1 text-[11px] font-semibold text-white flex items-center gap-1"
          data-testid="product-badge-genuine"
        >
          <BadgeCheck className="h-3.5 w-3.5" /> Genuine
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3
          className="font-display font-semibold text-navy leading-snug line-clamp-2"
          data-testid="product-card-name"
        >
          {p.name}
        </h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Droplets className="h-3.5 w-3.5 text-teal-600" />
            {p.capacity}
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-teal-600" />
            {p.stages}
          </span>
          <span className="inline-flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5 text-teal-600" />
            TDS up to {p.tds_max.toLocaleString("en-IN")} ppm
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span
            className="font-display text-lg text-slate-400 line-through"
            data-testid="product-card-price"
          >
            {inr(p.mrp_inr || p.price_inr)}
          </span>
          {p.badge && (
            <span className="ml-auto hidden sm:inline-block rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold text-teal-700">
              {p.badge}
            </span>
          )}
        </div>

        <div
          className={`mt-4 flex gap-2.5 ${isList ? "sm:justify-end" : "mt-auto pt-1"}`}
        >
          <Button
            asChild
            variant="outline"
            className="flex-1 rounded-full border-slate-300 text-navy hover:bg-slate-50"
            data-testid="product-card-view-details"
          >
            <Link to={`/products/${p.slug}`}>View Details</Link>
          </Button>
          <Button
            asChild
            className="flex-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white"
            data-testid="product-card-whatsapp-enquiry"
          >
            <a
              href={WA.product(p.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" /> Enquire
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
