"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import sizes from "@/content/image-sizes.json";

type Layout = "auto" | "masonry" | "row";

const dims = (src: string): number[] => (sizes as Record<string, number[]>)[src] ?? [900, 600];

/**
 * "auto" picks a grid that fills every row for the number of photos (1, 2, 3, 4, or a 1+4 / 1+8 feature grid),
 * so no photo is left alone on the last row. Photos beyond that open from a "+N" tile in the viewer.
 */
function plan(n: number, layout: Layout) {
  // Five across on desktop; on phones one wide photo then two rows of two.
  if (layout === "row" && n >= 5)
    return {
      visible: 5,
      grid: "grid grid-cols-2 auto-rows-[150px] sm:auto-rows-[200px] lg:grid-cols-5 lg:auto-rows-[230px]",
      item: (i: number) => (i === 0 ? "col-span-2 lg:col-span-1" : ""),
    };
  if (n <= 1) return { visible: n, grid: "grid grid-cols-1", item: () => "aspect-[16/9] lg:aspect-[21/9]" };
  if (n === 2) return { visible: 2, grid: "grid grid-cols-2 auto-rows-[160px] sm:auto-rows-[260px]", item: () => "" };
  if (n === 3)
    return {
      visible: 3,
      grid: "grid grid-cols-2 sm:grid-cols-3 auto-rows-[150px] sm:auto-rows-[220px]",
      item: (i: number) => (i === 0 ? "col-span-2 sm:col-span-1" : ""),
    };
  if (n === 4) return { visible: 4, grid: "grid grid-cols-2 auto-rows-[150px] sm:auto-rows-[220px]", item: () => "" };
  return {
    visible: n >= 9 ? 9 : 5,
    grid: "grid grid-cols-2 md:grid-cols-4 auto-rows-[130px] sm:auto-rows-[170px] lg:auto-rows-[190px]",
    item: (i: number) => (i === 0 ? "col-span-2 row-span-2" : ""),
  };
}

export function Gallery({ images, alt, layout = "auto" }: { images: string[]; alt: string; layout?: Layout }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const show = (i: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
    if (open === null && dlg.open) {
      dlg.close();
      triggerRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const masonry = layout === "masonry";
  const p = plan(images.length, layout);
  const shown = masonry ? images : images.slice(0, p.visible);
  const hidden = images.length - shown.length;
  const feature = layout === "auto" && images.length >= 5;

  return (
    <>
      <ul className={masonry ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4" : `${p.grid} gap-3 sm:gap-4`}>
        {shown.map((src, i) => {
          const last = i === shown.length - 1 && hidden > 0;
          const [w, h] = dims(src);
          return (
            <li key={src} className={masonry ? "break-inside-avoid" : p.item(i)}>
              <button
                type="button"
                onClick={(e) => show(i, e.currentTarget)}
                className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-mist ${masonry ? "" : "h-full"}`}
                aria-label={last ? `Open photo ${i + 1} of ${images.length} (${hidden} more)` : `Open photo ${i + 1} of ${images.length}`}
              >
                {masonry ? (
                  <Image src={src} alt={`${alt} — photo ${i + 1}`} width={w} height={h} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                ) : (
                  <Image
                    src={src}
                    alt={`${alt} — photo ${i + 1}`}
                    fill
                    sizes={layout === "row" ? (i === 0 ? "(min-width:1024px) 20vw, 100vw" : "(min-width:1024px) 20vw, 50vw") : feature && i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, 50vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                )}
                {last ? (
                  <span aria-hidden className="absolute inset-0 grid place-items-center bg-night/55 font-heading text-[1.6rem] font-semibold text-white transition-colors group-hover:bg-night/65">
                    +{hidden}
                  </span>
                ) : (
                  <span aria-hidden className="absolute inset-0 grid place-items-center bg-night/0 text-white opacity-0 transition-all duration-300 group-hover:bg-night/30 group-hover:opacity-100">
                    <Expand className="size-6" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={`${alt} photo viewer`}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {open !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4">
              <p className="font-ui text-[14px] tracking-[0.16em] text-white/70" aria-live="polite">
                {open + 1} / {images.length}
              </p>
              <button type="button" onClick={close} aria-label="Close" className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10">
                <X className="size-6" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image key={images[open]} src={images[open]} alt={`${alt} — photo ${open + 1}`} fill sizes="100vw" className="object-contain px-4 sm:px-20" />
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 transition hover:bg-saffron hover:text-night sm:left-5">
                    <ChevronLeft className="size-6" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 transition hover:bg-saffron hover:text-night sm:right-5">
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}
            </div>
            <div className="h-6" />
          </div>
        )}
      </dialog>
    </>
  );
}
