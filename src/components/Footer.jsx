import { Link } from "react-router-dom";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
} from "lucide-react";
import Logo from "./Logo";
import { SITE, WA, NAV, CATEGORIES } from "../config/site";

export default function Footer() {
  return (
    <footer
      className="relative bg-navy-dark text-white/80"
      data-testid="site-footer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Belgavi's own water purification experts since {SITE.established}.
              Genuine RO, UV & UF systems, free water testing, free installation
              and same-day after-sales service — for homes, offices and
              industry.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={WA.general}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-button"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                data-testid="footer-phone-button"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-testid="footer-instagram-link"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 hover:text-pink-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="transition-colors hover:text-teal-300"
                    data-testid={`footer-link-${n.label.toLowerCase()}`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Products
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link
                    to={`/products?category=${encodeURIComponent(c)}`}
                    className="transition-colors hover:text-teal-300"
                    data-testid={`footer-category-${c.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Legal
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/terms"
                  className="transition-colors hover:text-teal-300"
                  data-testid="footer-terms"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="transition-colors hover:text-teal-300"
                  data-testid="footer-privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition-colors hover:text-teal-300"
                >
                  Warranty & AMC
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-teal-300"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <a href={SITE.phoneHref} className="hover:text-teal-300">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50">
          <p data-testid="footer-copyright">
            © 2026 {SITE.name}. All rights reserved.
          </p>
          <p>Genuine. Certified. Trusted by families in {SITE.city}.</p>
        </div>
      </div>
    </footer>
  );
}
