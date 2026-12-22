import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { STATS } from "../config/site";
import { Reveal } from "./Reveal";

function Counter({ value, format }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (x) => setV(x),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{format(v)}</span>;
}

export default function StatsStrip() {
  return (
    <section className="relative bg-navy-dark noise" data-testid="stats-strip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div
                className={`px-2 lg:px-8 ${i > 0 ? "lg:border-l lg:border-white/12" : ""}`}
              >
                <p
                  className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-white"
                  data-testid={`stat-value-${i}`}
                >
                  {s.static ? (
                    s.static
                  ) : (
                    <Counter value={s.value} format={s.format} />
                  )}
                </p>
                <p className="mt-2 text-sm text-teal-200/80">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
