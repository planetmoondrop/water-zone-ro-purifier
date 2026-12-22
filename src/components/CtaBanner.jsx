import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Reveal } from "./Reveal";
import { wa } from "../config/site";

export default function CtaBanner({
  title,
  sub,
  image,
  waMessage,
  testid = "cta-banner",
}) {
  return (
    <section className="relative overflow-hidden" data-testid={testid}>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              {title}
            </h2>
          </Reveal>
          {sub && (
            <Reveal delay={0.1}>
              <p className="mt-4 text-base lg:text-lg text-white/75 leading-relaxed">
                {sub}
              </p>
            </Reveal>
          )}
          <Reveal delay={0.18}>
            <Button
              asChild
              className="mt-8 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 text-base text-white shadow-glow"
              data-testid={`${testid}-whatsapp-button`}
            >
              <a href={wa(waMessage)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
