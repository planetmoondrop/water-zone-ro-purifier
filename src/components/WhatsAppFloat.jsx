import { MessageCircle } from "lucide-react";
import { WA } from "../config/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={WA.general}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      data-testid="whatsapp-floating-trigger"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3"
    >
      <span className="pointer-events-none hidden sm:block translate-x-2 rounded-full bg-navy px-4 py-2 text-xs font-medium text-white opacity-0 shadow-water transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Enquire on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-water transition-transform duration-300 group-hover:scale-105">
          <MessageCircle
            className="h-6 w-6"
            fill="currentColor"
            strokeWidth={0}
          />
        </span>
      </span>
    </a>
  );
}
