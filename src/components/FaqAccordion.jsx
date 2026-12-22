import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { FAQS } from "../config/site";

export default function FaqAccordion() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      data-testid="faq-accordion"
    >
      {FAQS.map((f, i) => (
        <AccordionItem
          key={i}
          value={`faq-${i}`}
          className="border-slate-200"
          data-testid="faq-accordion-item"
        >
          <AccordionTrigger className="py-5 text-left font-display text-base sm:text-lg font-semibold text-navy hover:no-underline hover:text-teal-700">
            <span className="flex items-baseline gap-4">
              <span className="font-display text-sm text-teal-600/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              {f.q}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 pl-10 text-sm lg:text-base leading-relaxed text-slate-600">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
