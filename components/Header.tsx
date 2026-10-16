"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { ButtonLink } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("/").slice(0, 2).join("/")));
  // Transparent only over the dark homepage hero; inner pages open on cream, so the header starts solid there.
  const solid = scrolled || open || pathname !== "/";
  const dark = solid;
  const topFade = "bg-gradient-to-b from-black/45 to-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-300 ${
        solid ? "bg-white/95 shadow-[0_1px_0_rgba(33,41,52,0.08)] backdrop-blur" : topFade
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[88px]">
        <Link href="/" aria-label="The Dukuh Retreat — home" className="relative h-14 w-[156px] shrink-0 lg:h-[68px] lg:w-[184px]">
          <Image src={site.logoLight} alt="" fill sizes="184px" priority className={`object-contain object-left transition-opacity duration-300 ${dark ? "opacity-0" : "opacity-100"}`} />
          <Image src={site.logoDark} alt="" fill sizes="184px" priority className={`object-contain object-left transition-opacity duration-300 ${dark ? "opacity-100" : "opacity-0"}`} />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(item.href);
              const color = dark ? "text-night" : "text-white";
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-1 px-3 py-3 text-[14px] font-semibold uppercase tracking-[0.12em] ${color} transition-colors hover:text-saffron`}
                  >
                    {item.label}
                    {"children" in item && <ChevronDown aria-hidden className="size-3.5 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 bottom-1.5 h-[2px] origin-left bg-saffron transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>
                  {"children" in item && (
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <ul className="min-w-[250px] overflow-hidden rounded-xl border border-line bg-white py-2 shadow-[0_24px_48px_-16px_rgba(33,41,52,0.25)]">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className="block border-l-2 border-transparent px-5 py-2.5 text-[14px] text-text transition-colors hover:border-saffron hover:bg-mist hover:text-night aria-[current=page]:border-saffron aria-[current=page]:text-night"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={site.bookingUrl} className="!min-h-10 whitespace-nowrap !px-4 !text-[12px] sm:!min-h-11 sm:!px-6 sm:!text-[14px]">
            Book Now
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-11 cursor-pointer place-items-center rounded-full xl:hidden ${dark ? "text-night" : "text-white"}`}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-white px-5 pb-10 pt-4 xl:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.label}>
                {"children" in item ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => (v === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                      className="flex w-full cursor-pointer items-center justify-between py-4 font-heading text-[17px] font-semibold text-night"
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={`size-5 text-saffron-ink transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {expanded === item.label && (
                      <ul className="mb-4 space-y-1 border-l-2 border-saffron pl-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-2 text-[15px] text-text">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block py-4 font-heading text-[17px] font-semibold text-night">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <ButtonLink href={site.bookingUrl}>Book Now</ButtonLink>
          <ButtonLink href={site.phoneHref} variant="outline">
            <Phone aria-hidden className="size-4" /> {site.phone}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
