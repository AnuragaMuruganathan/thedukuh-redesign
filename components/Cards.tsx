import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, Maximize2 } from "lucide-react";
import type { Package, Room } from "@/content/site";

export function RoomCard({ room, priority = false, compact = false }: { room: Room; priority?: boolean; compact?: boolean }) {
  return (
    <Link href={`/rooms/${room.slug}`} className="group block h-full">
      <div className={`relative h-full overflow-hidden rounded-2xl bg-mist ${compact ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
        <Image
          src={room.cover}
          alt={room.name}
          fill
          priority={priority}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 font-ui text-[12px] font-medium uppercase tracking-[0.16em] text-night backdrop-blur">
          {room.size}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="text-[1.5rem] font-semibold !text-white">{room.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">{room.teaser}</p>
          <p className="mt-4 flex items-center gap-4 font-ui text-[13px] uppercase tracking-[0.14em] text-white/70">
            <span className="flex items-center gap-1.5"><BedDouble aria-hidden className="size-4 text-saffron" />{room.bed}</span>
          </p>
        </div>
        <span aria-hidden className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-saffron text-night opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}

export function PackageCard({ pkg, priority = false }: { pkg: Package; priority?: boolean }) {
  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(33,41,52,0.4)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-mist">
        <Image
          src={pkg.cover}
          alt={pkg.title}
          fill
          priority={priority}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="font-ui text-[12px] font-semibold uppercase tracking-[0.16em] text-saffron-ink">6 Days · 5 Nights</p>
        <h3 className="mt-2 text-[1.35rem] font-semibold leading-snug">{pkg.short}</h3>
        <p className="mb-6 mt-1.5 text-[15px] leading-relaxed text-text/75">{pkg.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[0.16em] text-text/60">From</p>
            <p className="font-heading text-[1.05rem] font-semibold text-night">{pkg.prices[0].amount}</p>
          </div>
          <span className="flex items-center gap-1.5 font-ui text-[13px] font-medium uppercase tracking-[0.14em] text-night transition-colors group-hover:text-saffron-ink">
            More Detail <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Third tile in "other rooms / retreats" rows, so a two-item row still fills the grid. */
export function ViewAllTile({ href, label, note }: { href: string; label: string; note: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full min-h-[200px] flex-col justify-between rounded-2xl bg-night p-7 transition-colors hover:bg-night-2"
    >
      <p className="max-w-[26ch] text-[16px] leading-relaxed text-white/75">{note}</p>
      <span className="flex items-center gap-2 font-heading text-[1.5rem] font-semibold text-white">
        {label} <ArrowRight aria-hidden className="size-5 text-saffron transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function SizeBadge({ size }: { size: string }) {
  return (
    <span className="flex items-center gap-1.5"><Maximize2 aria-hidden className="size-4 text-saffron" />{size}</span>
  );
}
