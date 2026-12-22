import { Link } from "react-router-dom";
import {
  FlaskConical,
  Wrench,
  ShieldCheck,
  RefreshCw,
  Building2,
  CheckCircle2,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import CtaBanner from "../components/CtaBanner";
import { Reveal, MaskedLine, SectionHeading } from "../components/Reveal";
import { SERVICES, AMC_PLANS, IMAGES, WA, SITE } from "../config/site";
import Seo from "../components/Seo";
import { Button } from "../components/ui/button";

const ICONS = { FlaskConical, Wrench, ShieldCheck, RefreshCw, Building2 };

export default function ServicesPage() {
  return (
    <>
      <Seo
        title={`Water Purifier Service & AMC in ${SITE.city}`}
        description={`Free water testing, installation, filter service and AMC plans from Water Zone in ${SITE.city}. Same-day technician visits with genuine spares.`}
        path="/services"
      />
      <section
        className="relative overflow-hidden bg-navy noise"
        data-testid="services-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy-dark/85 to-navy-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-40 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">
            Services · {SITE.city}
          </p>
          <h1
            className="mt-4 max-w-3xl font-display font-bold tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
            data-testid="services-headline"
          >
            <MaskedLine delay={0.15}>Care that keeps every</MaskedLine>
            <MaskedLine delay={0.27}>
              <span className="italic text-teal-300">drop</span> performing like
              new
            </MaskedLine>
          </h1>
          <p
            className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/70"
            data-testid="services-sub"
          >
            From the first free water test to years of scheduled maintenance —
            one team, genuine spares in stock, and same-day response anywhere in{" "}
            {SITE.city}.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28" data-testid="services-grid-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon] || Wrench;
              return (
                <Reveal
                  key={s.title}
                  delay={i * 0.07}
                  className={i === 0 ? "xl:col-span-2" : "h-full"}
                >
                  <div
                    className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-water"
                    data-testid={`service-card-${i}`}
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-teal-700 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {s.desc}
                    </p>
                    <a
                      href={WA.service}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 transition-colors hover:text-teal-700"
                      data-testid={`service-book-${i}`}
                    >
                      Book on WhatsApp{" "}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="bg-secondary/50 py-20 lg:py-28"
        data-testid="amc-section"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="Annual Maintenance"
            title="AMC plans for every budget"
            sub="Scheduled filter changes, priority breakdown cover and genuine parts — priced on enquiry, quoted upfront."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {AMC_PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.08} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${plan.featured ? "bg-navy text-white shadow-water" : "bg-white border border-slate-200/80 shadow-card hover:shadow-water"}`}
                  data-testid={`amc-plan-${plan.name.toLowerCase()}`}
                >
                  {plan.featured && (
                    <span className="mb-4 self-start rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300">
                      {plan.tag}
                    </span>
                  )}
                  <h3
                    className={`font-display text-2xl font-bold ${plan.featured ? "text-white" : "text-navy"}`}
                  >
                    {plan.name}
                  </h3>
                  {!plan.featured && (
                    <p className="text-xs text-slate-500">{plan.tag}</p>
                  )}
                  <ul className="mt-6 flex-1 space-y-3.5">
                    {plan.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm ${plan.featured ? "text-white/80" : "text-slate-600"}`}
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-teal-300" : "text-teal-600"}`}
                        />{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`mt-8 h-12 rounded-full ${plan.featured ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-navy hover:bg-navy-light text-white"}`}
                    data-testid={`amc-cta-${plan.name.toLowerCase()}`}
                  >
                    <a
                      href={WA.amc(plan.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" /> Get {plan.name}{" "}
                      quote
                    </a>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.22}>
            <div
              className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-dashed border-teal-500/40 bg-white/80 px-7 py-8 sm:flex-row sm:items-center sm:px-10"
              data-testid="amc-custom-plan"
            >
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Custom AMC
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-navy sm:text-2xl">
                  Need a plan built around your purifier?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tell us your brand, water source and how often you need
                  service — we&apos;ll tailor filters, visits and cover to fit
                  your budget.
                </p>
              </div>
              <Button
                asChild
                className="h-12 shrink-0 rounded-full bg-teal-600 px-7 text-white hover:bg-teal-700"
                data-testid="amc-cta-custom"
              >
                <a
                  href={WA.amc("Custom")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" /> Get custom plan
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-10 text-center text-sm text-slate-500">
              All plans include free reminders, genuine spares and service by
              certified technicians anywhere in {SITE.city}.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Purifier due for a service? Don't wait for it to fail."
        sub="A 30-minute visit today saves your membrane, your pump and your family's water quality. Same-day slots across Belgavi."
        image={IMAGES.step4}
        waMessage="Hello Water Zone, my purifier is due for a service. Please schedule a technician visit."
        testid="services-cta-banner"
      />
    </>
  );
}
