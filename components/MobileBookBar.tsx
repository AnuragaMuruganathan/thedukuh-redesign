import { site } from "@/content/site";
import { ButtonLink } from "./ui";

/** Fixed booking bar for phones and tablets, where the sidebar booking card sits at the end of the page. */
export function MobileBookBar({
  label,
  value,
  bookHref = site.bookingUrl,
  bookLabel = "Book Now",
}: {
  label: string;
  value: string;
  bookHref?: string;
  bookLabel?: string;
}) {
  return (
    <>
      <div className="mobile-book-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_-18px_rgba(33,41,52,0.35)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-ui text-[11px] uppercase tracking-[0.16em] text-text/70">{label}</p>
            <p className="truncate font-heading text-[17px] font-semibold text-night">{value}</p>
          </div>
          <ButtonLink href={bookHref} className="!min-h-11 shrink-0 whitespace-nowrap !px-5 !text-[13px]">
            {bookLabel}
          </ButtonLink>
        </div>
      </div>
      {/* Keeps the footer clear of the fixed bar. */}
      <div aria-hidden className="h-20 lg:hidden" />
    </>
  );
}
