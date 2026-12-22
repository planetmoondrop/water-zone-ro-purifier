import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MaskedLine({
  children,
  delay = 0,
  className = "",
  animate = true,
}) {
  return (
    <span className={`block overflow-hidden pb-1 px-2 ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={animate ? { y: "0%" } : undefined}
        whileInView={animate ? undefined : { y: "0%" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
  center = false,
  className = "",
}) {
  return (
    <div
      className={`${center ? "text-center mx-auto" : ""} max-w-2xl ${className}`}
    >
      <Reveal>
        <p
          className={`text-xs font-semibold tracking-[0.22em] uppercase ${dark ? "text-teal-300" : "text-teal-600"}`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-3 font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] ${dark ? "text-white" : "text-navy"}`}
        >
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 text-base lg:text-lg leading-relaxed ${dark ? "text-white/70" : "text-slate-600"}`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
