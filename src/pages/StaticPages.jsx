import { Link } from "react-router-dom";
import { Reveal, MaskedLine } from "../components/Reveal";
import { SITE } from "../config/site";
import Seo from "../components/Seo";
import { Button } from "../components/ui/button";

const CONTENT = {
  terms: {
    title: "Terms of Service",
    intro: `These terms govern your use of the ${SITE.name} website and the products and services you purchase from us in ${SITE.city}, Karnataka.`,
    sections: [
      [
        "Products & quotations",
        "All products listed are genuine, factory-sealed units. Prices shown are indicative; the final quotation is confirmed on enquiry and depends on installation requirements and current stock. Quotations are valid for 7 days unless stated otherwise.",
      ],
      [
        "Installation & service visits",
        "Standard installation is free within Belgavi city limits. Non-standard civil or plumbing work is quoted and agreed before it begins. Service visit timelines (including same-day response) depend on slot availability and are confirmed at booking.",
      ],
      [
        "Warranty",
        "Warranty terms are those of the respective manufacturer, plus any extended service commitment stated on your invoice from us. Warranty excludes physical damage, unauthorized repairs, and filter/membrane wear beyond the stated replacement schedule.",
      ],
      [
        "AMC plans",
        "Annual Maintenance Contracts run for 12 months from activation. Scheduled visits and included spares are defined per plan tier. Plans are transferable if you sell the purifier within Belgavi.",
      ],
      [
        "Water quality disclaimer",
        "Purifier performance depends on input water quality, which varies by source and season. We state supported input TDS ranges for every product; a free water test is the recommended basis for any purchase decision.",
      ],
      [
        "Governing law",
        "These terms are governed by the laws of India, with jurisdiction in Belgavi, Karnataka.",
      ],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: `${SITE.name} respects your privacy. This policy explains what we collect through this website and how we use it.`,
    sections: [
      [
        "What we collect",
        "When you send an enquiry we collect your name, phone number, locality and the details of your water issue or product interest. We do not collect payment details through this website.",
      ],
      [
        "How we use it",
        "Your details are used only to respond to your enquiry, schedule water tests, installations or service visits, and — if you opt in — send service reminders. We never sell your data to third parties.",
      ],
      [
        "WhatsApp communications",
        "Enquiries made over WhatsApp are governed by WhatsApp's own privacy policy in addition to ours. Message us there to request deletion of a conversation thread.",
      ],
      [
        "Analytics",
        "We use privacy-respecting analytics to understand aggregate page usage. No advertising profiles are built from this data.",
      ],
      [
        "Your rights",
        `To access, correct or delete the data you've shared, contact us at ${SITE.email} or call ${SITE.phone}.`,
      ],
    ],
  },
};

export function LegalPage({ kind }) {
  const c = CONTENT[kind] || CONTENT.terms;
  const path = kind === "privacy" ? "/privacy" : "/terms";
  return (
    <section className="pt-28 lg:pt-36 pb-24" data-testid="legal-page">
      <Seo
        title={c.title}
        description={c.intro}
        path={path}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-600">
          Legal
        </p>
        <h1
          className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-navy"
          data-testid="legal-title"
        >
          {c.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {c.intro}
        </p>
        <div className="mt-10 space-y-8">
          {c.sections.map(([h, body], i) => (
            <Reveal key={h} delay={Math.min(i * 0.04, 0.2)}>
              <div>
                <h2 className="font-display text-lg font-semibold text-navy">{`${String(i + 1).padStart(2, "0")} — ${h}`}</h2>
                <p className="mt-2 text-sm lg:text-base leading-relaxed text-slate-600">
                  {body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-xs text-slate-400">
          Last updated: January 2026 · {SITE.name}, {SITE.address}
        </p>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section
      className="grid min-h-[70vh] place-items-center px-4 pt-24"
      data-testid="not-found-page"
    >
      <Seo title="Page not found" path="/404" noindex />
      <div className="text-center">
        <p className="font-display text-7xl sm:text-8xl font-bold text-stroke-navy select-none">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-navy">
          This page went down the drain.
        </h1>
        <p className="mt-2 text-slate-600">
          The link may be old — the water, luckily, isn't.
        </p>
        <Button
          asChild
          className="mt-8 rounded-full bg-navy hover:bg-navy-light h-12 px-7 text-white"
          data-testid="not-found-home-button"
        >
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}
