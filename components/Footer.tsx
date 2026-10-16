import Image from "next/image";
import Link from "next/link";
import { Coffee, Home as HomeIcon, Mail, MapPin, Phone, UtensilsCrossed, Wifi } from "lucide-react";
import { home, img, packages, rooms, site } from "@/content/site";
import { Facebook, Instagram, Tiktok, Youtube } from "./BrandIcons";
import { Container } from "./ui";

const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "TikTok", href: site.social.tiktok, Icon: Tiktok },
  { label: "YouTube", href: site.social.youtube, Icon: Youtube },
];

export function SocialLinks({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={`flex ${compact ? "gap-2" : "gap-3"} ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`The Dukuh Retreat on ${label}`}
            className={`grid ${compact ? "size-9" : "size-11"} place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-saffron hover:bg-saffron hover:text-night`}
          >
            <Icon className={compact ? "size-4" : "size-[18px]"} />
          </a>
        </li>
      ))}
    </ul>
  );
}

const amenityIcons = { home: HomeIcon, cup: Coffee, utensils: UtensilsCrossed, wifi: Wifi } as const;

const heading = "font-ui text-[12px] font-semibold uppercase tracking-[0.2em] !text-saffron";
const link = "transition-colors hover:text-saffron";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-night text-white/75">
      <Image src={img("2023-06-footer-back.jpg")} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/90" />

      <div className="border-b border-white/10">
        <Container>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 py-2.5 lg:grid-cols-4">
            {home.amenities.map((a) => {
              const Icon = amenityIcons[a.icon as keyof typeof amenityIcons];
              return (
                <li key={a.title} className="flex items-center gap-3 lg:justify-center">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-saffron">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="font-heading text-[16px] font-semibold leading-tight text-white">{a.title}</span>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>

      <Container className="grid gap-x-10 gap-y-7 py-8 sm:grid-cols-2 lg:grid-cols-12 lg:py-8">
        <div className="sm:col-span-2 lg:col-span-3">
          <Image src={site.logoLight} alt="The Dukuh Retreat" width={170} height={74} className="h-auto w-[150px]" />
          <p className="mt-4 max-w-[320px] text-[15px] leading-relaxed">
            A locally founded wellness retreat guided by Tri Hita Karana — harmony between people, nature and spirit.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className={heading}>Stay</h2>
          <ul className="mt-3 space-y-1.5 text-[15px] leading-snug">
            {rooms.map((r) => (
              <li key={r.slug}>
                <Link className={link} href={`/rooms/${r.slug}`}>{r.name}</Link>
              </li>
            ))}
            <li><Link className={link} href="/facilities">Facilities</Link></li>
            <li><Link className={link} href="/dining">Dining</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className={heading}>Retreats</h2>
          <ul className="mt-3 space-y-1.5 text-[15px] leading-snug">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link className={link} href={`/packages/${p.slug}`}>{p.short}</Link>
              </li>
            ))}
            <li><Link className={link} href="/experiences">Experiences</Link></li>
            <li><Link className={link} href="/gallery/photo">Gallery</Link></li>
          </ul>
        </div>

        <div className="flex flex-wrap items-start gap-x-8 gap-y-6 sm:col-span-2 lg:col-span-4 xl:flex-nowrap">
            <div className="min-w-[250px] flex-1">
            <h2 className={heading}>Contact Us</h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-snug">
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {site.address.line1}, {site.address.line2}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={site.phoneHref} className={`${link} whitespace-nowrap`}>{site.phone}</a>
              </li>
          </ul>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-4">
            <a href={site.award.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block overflow-hidden rounded ring-1 ring-white/10 transition hover:ring-saffron">
              <Image src={site.award.image} alt={site.award.alt} width={400} height={303} className="h-auto w-[120px]" />
            </a>
            <SocialLinks compact />
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-0.5 py-2 text-[12px] leading-tight text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} The Dukuh Retreat. All Rights Reserved.</p>
          <p>Kerambitan · Tabanan · Bali</p>
        </Container>
      </div>
    </footer>
  );
}
