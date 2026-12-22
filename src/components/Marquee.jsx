import Marquee from "react-fast-marquee";
import { Droplet } from "lucide-react";
import { MARQUEE_ITEMS } from "../config/site";

export default function EditorialMarquee() {
  return (
    <div
      className="overflow-hidden border-y border-white/10 bg-navy-dark py-7 lg:py-9"
      data-testid="editorial-marquee"
    >
      <Marquee
        speed={36}
        gradient
        gradientColor="#061826"
        gradientWidth={140}
        pauseOnHover
      >
        {MARQUEE_ITEMS.map((item, i) => (
          <span
            key={i}
            className="mx-7 flex items-center gap-7 whitespace-nowrap"
          >
            <span
              className={`font-display text-2xl lg:text-4xl font-bold uppercase tracking-tight ${i % 2 ? "text-stroke" : "text-white/90"}`}
            >
              {item}
            </span>
            <Droplet
              className="h-5 w-5 text-teal-400"
              fill="currentColor"
              strokeWidth={0}
            />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
