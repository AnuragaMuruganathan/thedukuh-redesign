import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Whatsapp } from "./BrandIcons";
import { ButtonLink } from "./ui";

/** Sidebar booking card used on room and package detail pages. */
export function StickyBook({
  title,
  children,
  bookHref = site.bookingUrl,
  bookLabel = "Check Availability",
}: {
  title: string;
  children?: ReactNode;
  bookHref?: string;
  bookLabel?: string;
}) {
  return (
    <aside className="lg:sticky lg:top-28">
      <div className="rounded-2xl border border-line bg-white p-7 shadow-[0_30px_60px_-36px_rgba(33,41,52,0.45)]">
        <p className="font-ui text-[12px] font-medium uppercase tracking-[0.22em] text-saffron-ink">Book direct</p>
        <h2 className="mt-2 text-[1.3rem] font-semibold">{title}</h2>
        {children && <div className="mt-6">{children}</div>}
        <div className="mt-7 grid gap-3">
          <ButtonLink href={bookHref}>{bookLabel}</ButtonLink>
          <ButtonLink href={site.whatsapp} variant="outline">
            <Whatsapp className="size-[18px]" /> Ask on WhatsApp
          </ButtonLink>
        </div>
        <ul className="mt-7 space-y-2.5 border-t border-line pt-6 text-[14px]">
          <li>
            <a href={site.phoneHref} className="flex items-center gap-3 text-text transition-colors hover:text-saffron-ink">
              <Phone aria-hidden className="size-4 text-saffron-ink" /> {site.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-text transition-colors hover:text-saffron-ink">
              <Mail aria-hidden className="size-4 text-saffron-ink" /> {site.email}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
