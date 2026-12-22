import { useState } from "react";
import { MessageCircle, Phone, Mail, MapPin, Clock, Store } from "lucide-react";
import { toast } from "sonner";
import { MaskedLine, Reveal } from "../components/Reveal";
import { SITE, WA, LOCALITIES } from "../config/site";
import Seo from "../components/Seo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const INTERESTS = [
  "New purifier for home",
  "Office / shop purifier",
  "Service visit",
  "AMC plan",
  "Commercial plant",
  "Spares & filters",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    locality: "",
    interest: "",
    message: "",
  });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please add your name and phone number.");
      return;
    }
    window.open(WA.enquiry(form), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Seo
        title={`Contact Water Zone in ${SITE.city}`}
        description={`Get a free quote, book a water test or schedule service. Call, WhatsApp or visit Water Zone at ${SITE.addressShort}.`}
        path="/contact"
      />
      <section
        className="relative overflow-hidden bg-navy noise"
        data-testid="contact-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy-dark/85 to-navy-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-40 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">
            Contact
          </p>
          <h1
            className="mt-4 max-w-3xl font-display font-bold tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
            data-testid="contact-headline"
          >
            <MaskedLine delay={0.15}>Tell us about your water.</MaskedLine>
            <MaskedLine delay={0.27}>We'll take it from there.</MaskedLine>
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/70">
            Free advice, quotes and service bookings — by form, phone or
            WhatsApp, {SITE.hours}.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24" data-testid="contact-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={submit}
              className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-card"
              data-testid="contact-form"
            >
              <h2 className="font-display text-2xl font-bold text-navy">
                Send an enquiry
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                We reply within working hours — usually much faster.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Your name *</Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => set("name")(e.target.value)}
                    placeholder="e.g. Priya Hegde"
                    className="h-12 rounded-2xl"
                    data-testid="contact-name-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone">Phone / WhatsApp *</Label>
                  <Input
                    id="contact-phone"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                    placeholder="+91 …"
                    className="h-12 rounded-2xl"
                    data-testid="contact-phone-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Locality in {SITE.city}</Label>
                  <Select
                    value={form.locality || undefined}
                    onValueChange={set("locality")}
                  >
                    <SelectTrigger
                      className="h-12 rounded-2xl"
                      data-testid="contact-locality-select"
                    >
                      <SelectValue placeholder="Pick your area" />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCALITIES.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                      <SelectItem value="Other">Other / nearby town</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>I'm interested in</Label>
                  <Select
                    value={form.interest || undefined}
                    onValueChange={set("interest")}
                  >
                    <SelectTrigger
                      className="h-12 rounded-2xl"
                      data-testid="contact-interest-select"
                    >
                      <SelectValue placeholder="Choose one" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTERESTS.map((it) => (
                        <SelectItem key={it} value={it}>
                          {it}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="contact-message">
                    Your water issue (optional)
                  </Label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    placeholder="e.g. Borewell water, TDS around 1,100, need purifier for family of 5…"
                    rows={4}
                    className="rounded-2xl resize-none"
                    data-testid="contact-message-input"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="mt-7 h-12 w-full sm:w-auto rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 text-white"
                data-testid="contact-submit-button"
              >
                <MessageCircle className="h-4 w-4" /> Send enquiry on WhatsApp
              </Button>
            </form>
          </Reveal>

          <div className="space-y-5 lg:col-span-2">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp Sales",
                desc: "Quotes, product advice & water tests",
                href: WA.quote,
                testid: "contact-whatsapp-sales",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Service",
                desc: "Book a technician or an AMC visit",
                href: WA.service,
                testid: "contact-whatsapp-service",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-3xl border border-emerald-600/20 bg-emerald-50/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-water"
                  data-testid={c.testid}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-navy">
                      {c.title}
                    </span>
                    <span className="block text-sm text-slate-600">
                      {c.desc}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <div
                className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card"
                data-testid="contact-details-card"
              >
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
                  <Store className="h-5 w-5 text-teal-600" /> Visit our counter
                </h3>
                <ul className="mt-5 space-y-4 text-sm text-slate-600">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{SITE.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <a href={SITE.phoneHref} className="hover:text-teal-700">
                      {SITE.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <a
                      href={`mailto:${SITE.email}`}
                      className="hover:text-teal-700"
                    >
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{SITE.hours}</span>
                  </li>
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 w-full rounded-full border-slate-300 text-navy"
                  data-testid="contact-directions-button"
                >
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent("Water Zone RO Purifier Tilakwadi Belgavi")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="h-4 w-4" /> Get directions
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
