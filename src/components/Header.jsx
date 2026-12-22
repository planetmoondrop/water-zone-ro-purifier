import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MessageCircle, Phone, Menu, Instagram } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "./ui/sheet";
import Logo from "./Logo";
import { NAV, WA, SITE } from "../config/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const overDarkHero = ["/", "/products"].includes(location.pathname);
  const solid = scrolled || open || !overDarkHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm" : "bg-transparent border-b border-transparent"}`}
      data-testid="site-header"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
          <Logo dark={!solid} />

          <nav
            className="hidden lg:flex items-center gap-7 absolute left-1/2 -translate-x-1/2"
            data-testid="main-nav"
          >
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                data-testid={`nav-link-${n.label.toLowerCase().replace(" ", "-")}`}
                className={({ isActive }) =>
                  `relative text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-teal-500"
                      : solid
                        ? "text-slate-700 hover:text-teal-600"
                        : "text-white/85 hover:text-white"
                  } after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-teal-500 after:transition-all after:duration-300 ${isActive ? "after:w-full" : "after:w-0"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              data-testid="header-instagram-link"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${solid ? "border-slate-300 text-navy hover:bg-slate-50 hover:text-pink-600" : "border-white/35 text-white hover:bg-white/10"}`}
            >
              <Instagram className="h-4 w-4" />
            </a>
            <Button
              asChild
              variant="outline"
              data-testid="header-quote-button"
              className={`rounded-full h-10 px-5 transition-colors ${solid ? "border-slate-300 text-navy hover:bg-slate-50" : "border-white/35 text-navy hover:bg-white/10"}`}
            >
              <Link to="/contact">Get Quote</Link>
            </Button>
            <Button
              asChild
              data-testid="header-whatsapp-button"
              className="rounded-full h-10 px-5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
            >
              <a href={WA.quote} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className={`lg:hidden rounded-full ${solid ? "border-slate-300 text-navy" : "border-white/35 text-navy"}`}
                data-testid="mobile-menu-trigger"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-6 flex flex-col gap-1">
                {NAV.map((n) => (
                  <NavLink
                    key={n.to}
                    to={n.to}
                    end={n.to === "/"}
                    data-testid={`mobile-nav-${n.label.toLowerCase().replace(" ", "-")}`}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 font-display text-lg font-semibold transition-colors ${isActive ? "bg-secondary text-teal-700" : "text-navy hover:bg-slate-50"}`
                    }
                  >
                    {n.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-8 space-y-3">
                <Button
                  asChild
                  className="w-full rounded-full bg-emerald-600 hover:bg-emerald-700 h-12"
                  data-testid="mobile-whatsapp-button"
                >
                  <a href={WA.quote} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full h-12"
                  data-testid="mobile-call-button"
                >
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" /> {SITE.phone}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full h-12"
                  data-testid="mobile-instagram-button"
                >
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="h-4 w-4" /> Instagram
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
