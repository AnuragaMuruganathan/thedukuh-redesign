import Image from "next/image";
import type { ReactNode } from "react";

/** Inner-page hero: full-screen photo with the copy overlaid on a soft cream wash at the left. */
export function PageHero({
  image,
  title,
  subtitle,
  imagePosition = "center",
  children,
}: {
  image: string;
  title: string;
  subtitle?: string;
  /** CSS object-position, e.g. "right center", to keep the subject in frame when cropped. */
  imagePosition?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-sand pb-16 pt-[116px] lg:pt-[128px]">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-zoom -z-20 object-cover"
        style={{ objectPosition: imagePosition }}
      />
      {/* Cream wash from the left keeps the copy legible; vertical on small screens. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(245_239_228/0.92)_0%,rgb(245_239_228/0.82)_50%,rgb(245_239_228/0.3)_100%)] md:bg-[linear-gradient(90deg,rgb(245_239_228/0.96)_0%,rgb(245_239_228/0.88)_28%,rgb(245_239_228/0.5)_48%,rgb(245_239_228/0.08)_68%,transparent_80%)]" />
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="max-w-xl">
          <h1 className="text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[1.05] tracking-[-0.01em] !text-night">{title}</h1>
          {subtitle && <p className="mt-5 max-w-lg text-[17px] leading-[1.7] text-night/85 lg:text-[18px]">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
