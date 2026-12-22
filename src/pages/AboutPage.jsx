import { Link } from "react-router-dom";
import {
  BadgeCheck,
  IndianRupee,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import StatsStrip from "../components/StatsStrip";
import CtaBanner from "../components/CtaBanner";
import { Reveal, MaskedLine, SectionHeading } from "../components/Reveal";
import { IMAGES, LOCALITIES, SITE, WA } from "../config/site";
import Seo from "../components/Seo";

const VALUES = [
  {
    icon: BadgeCheck,
    title: "Only genuine stock",
    desc: "Factory-sealed units and verified OEM membranes. If a spare can't prove it's original, we don't sell it.",
  },
  {
    icon: IndianRupee,
    title: "Honest, upfront pricing",
    desc: "One clear quote over WhatsApp before any work begins. No hidden charges, no surprise add-ons.",
  },
  {
    icon: ShieldCheck,
    title: "Certified technicians",
    desc: "Background-verified, brand-trained engineers who treat your kitchen like their own.",
  },
  {
    icon: MapPin,
    title: "Local & accountable",
    desc: "We live here too. Every installation and AMC is backed by a shop you can walk into, any day.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title={`About Water Zone — ${SITE.city}'s Water Experts`}
        description={`Since ${SITE.established}, Water Zone has helped families and businesses in ${SITE.city} choose genuine RO, UV & UF purifiers with honest pricing and local service.`}
        path="/about"
      />
      <section
        className="relative overflow-hidden bg-navy noise"
        data-testid="about-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy-dark/85 to-navy-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-40 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">
            About us
          </p>
          <h1
            className="mt-4 max-w-3xl font-display font-bold tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
            data-testid="about-headline"
          >
            <MaskedLine delay={0.15}>Belgavi's own water experts,</MaskedLine>
            <MaskedLine delay={0.27}>
              since{" "}
              <span className="italic text-teal-300">{SITE.established}</span>
            </MaskedLine>
          </h1>
          <p
            className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/70"
            data-testid="about-sub"
          >
            Water Zone began as a one-counter spare shop in Tilakwadi. A decade
            later, we've tested, installed and maintained purifiers in thousands
            of Belgavi homes, offices and factories.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28" data-testid="about-story">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <img
                src={IMAGES.about}
                alt="Clean, safe drinking water for a Belgavi family"
                loading="lazy"
                decoding="async"
                className="rounded-[2rem] shadow-water aspect-[4/3] w-full object-cover"
              />
              <div
                className="absolute -bottom-6 -right-4 rounded-3xl bg-navy px-7 py-5 text-white shadow-water sm:-right-6"
                data-testid="about-since-chip"
              >
                <p className="font-display text-3xl font-bold text-teal-300">
                  {SITE.established}
                </p>
                <p className="text-xs text-white/70">
                  serving {SITE.city} since
                </p>
              </div>
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-teal-500/25" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Built on borewell TDS reports, not sales targets"
              sub="High-TDS borewell water is Belgavi's quiet problem — brackish tea, scaled geysers and purifiers that die young. We started Water Zone to fix it honestly: test the water first, recommend only what the report justifies, and stand behind every install with genuine spares."
            />
            <Reveal delay={0.2}>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Today our technicians carry TDS meters, not sales scripts. Our
                  shelves in Tilakwadi stock the membranes, lamps and cartridges
                  that Belgavi's water actually wears out — so your breakdown
                  visit is a repair, not a wait.
                </p>
                <p>
                  Whether it's a 7-litre kitchen RO in Shahapur or a 250 LPH
                  plant in Udyambag, the promise is the same: genuine products,
                  transparent pricing on enquiry, and service that answers on
                  WhatsApp within minutes.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.28}>
              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                data-testid="about-products-link"
              >
                Browse our purifiers <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsStrip />

      <section className="py-20 lg:py-28" data-testid="about-values">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="What we stand for"
            title="Four values, zero fine print"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="h-full">
                <div
                  className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-water"
                  data-testid={`about-value-${i}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-teal-700">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28" data-testid="about-localities">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
              Service localities in {SITE.city}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {LOCALITIES.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm"
                  data-testid={`locality-${l.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {l}
                </span>
              ))}
              <a
                href={WA.service}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-light"
                data-testid="locality-your-area"
              >
                Your area — just ask
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Come see why 2,000+ Belgavi families trust Water Zone."
        sub="Walk into our Tilakwadi counter or send one WhatsApp message — a water expert replies, not a call centre."
        image={IMAGES.closing}
        waMessage="Hello Water Zone, I'd like to know more about your purifiers and service in Belgavi."
        testid="about-cta-banner"
      />
    </>
  );
}
