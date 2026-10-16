"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Whatsapp } from "./BrandIcons";

export function WhatsAppFab() {
  // Hidden until the visitor scrolls, so it never covers the hero or the booking bar on first load.
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={shown ? undefined : -1}
      className={`wa-fab group fixed bottom-5 right-5 z-40 flex items-center justify-center gap-0 rounded-full bg-[#25d366] p-3 text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-all duration-300 hover:gap-2 hover:pr-4 focus-visible:gap-2 focus-visible:pr-4 sm:bottom-7 sm:right-7 ${
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Whatsapp className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-ui text-[14px] font-medium transition-all duration-300 group-hover:max-w-[140px] group-focus-visible:max-w-[140px]">
        WhatsApp us
      </span>
    </a>
  );
}
