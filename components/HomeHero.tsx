"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { home, site } from "@/content/site";
import { ButtonLink } from "./ui";

export function HomeHero() {
  const [index, setIndex] = useState(0);
  // Only the first slide loads up front; the others mount after first paint so they don't compete with it.
  const [rest, setRest] = useState(false);
  const images = home.heroImages;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warm = setTimeout(() => setRest(true), 2500);
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 6500);
    return () => {
      clearTimeout(warm);
      clearInterval(t);
    };
  }, [images.length]);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-night pb-40 pt-32 sm:pb-44 lg:items-center lg:pb-36">
      {images.map((src, i) => (i > 0 && !rest ? null : (
        <div
          key={src}
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-[1600ms] ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${i === index ? "hero-zoom" : ""}`}
          />
        </div>
      )))}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,3,3,0.35)_0%,rgba(3,3,3,0.15)_40%,rgba(33,41,52,0.85)_100%)]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] !text-white">
          A wellness retreat among Bali&rsquo;s rice fields
        </h1>
        <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.6vw,1.25rem)] leading-relaxed text-white/85">{site.tagline}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/packages">Explore Retreats</ButtonLink>
          <ButtonLink href="/rooms" variant="ghostLight">View Rooms</ButtonLink>
        </div>
      </div>

      <a href="#welcome" aria-label="Scroll to content" className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 text-white/70 transition-colors hover:text-saffron md:block lg:hidden">
        <ChevronDown className="size-6 animate-bounce" />
      </a>
    </section>
  );
}
