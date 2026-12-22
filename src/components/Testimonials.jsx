import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { TESTIMONIALS, SITE } from "../config/site";

function Stars({ n }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} star rating`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < n ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export { Stars };

export default function Testimonials() {
  return (
    <div
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
      data-testid="testimonials-grid"
    >
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.08} className="h-full">
          <figure className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-water">
            <Quote
              className="h-6 w-6 text-teal-500/50"
              fill="currentColor"
              strokeWidth={0}
            />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
              "{t.text}"
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div>
                <p className="font-display text-sm font-bold text-navy">
                  {t.name}
                </p>
                <p className="text-xs text-slate-500">
                  {t.locality}, {SITE.city}
                </p>
              </div>
              <Stars n={t.rating} />
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
