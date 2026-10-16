import Image from "next/image";
import { ArrowRight, Flower2, Leaf, Sun } from "lucide-react";
import { BookingBar } from "@/components/BookingBar";
import { PackageCard, RoomCard } from "@/components/Cards";
import { LeafSprig, PinSolid } from "@/components/Decor";
import { Gallery } from "@/components/Gallery";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { home, packages, rooms } from "@/content/site";

const welcomeFeatures = [
  { icon: Leaf, label: "Reconnect with Nature" },
  { icon: Flower2, label: "Discover Balinese Culture" },
  { icon: Sun, label: "Restore Your Body, Mind & Soul" },
];

export default function HomePage() {
  const { welcome, accommodation, wellness } = home;

  return (
    <>
      <HomeHero />

      {/* Booking + location share one cream band; the booking bar overlaps the hero above it. */}
      <section aria-label="Check availability and location" className="relative flow-root bg-[#f8f6f1]">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <LeafSprig className="absolute -bottom-10 -left-16 w-36 rotate-[18deg] text-[#d9d2c3] opacity-70 sm:w-44" />
          <LeafSprig className="absolute -right-10 top-24 w-36 -rotate-[24deg] -scale-x-100 text-[#d9d2c3] opacity-60 sm:w-52" />
          <LeafSprig className="absolute -bottom-14 right-6 hidden w-48 rotate-[8deg] text-[#d9d2c3] opacity-60 lg:block" />
        </div>

        <Container className="relative z-10 -mt-28 sm:-mt-24">
          <BookingBar />
        </Container>

        <Container className="relative py-8 sm:py-10">
          <Reveal className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-10">
            <p className="flex max-w-[460px] shrink-0 items-center gap-4 text-[15px] leading-[1.65] text-night xl:max-w-[360px] xl:border-r xl:border-[#c9a77c] xl:py-2 xl:pr-10">
              <PinSolid className="size-7 shrink-0 text-[#a8834f]" />
              {welcome.location}
            </p>
            <ul className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {welcome.nearby.map((n) => (
                <li key={n} className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[14px] leading-none text-night shadow-[0_2px_10px_rgba(120,100,60,0.08)] ring-1 ring-[#efe9dd]">{n}</li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Welcome */}
      <section id="welcome" aria-label="Welcome to The Dukuh Retreat" className="scroll-mt-24">
        <div className="relative isolate overflow-hidden bg-[radial-gradient(120%_90%_at_0%_50%,#2a3a1f_0%,#1c2714_55%,#18210f_100%)]">
          {/* The photo is narrower than the band: it sits on the right so the whole pool stays in frame,
              and its left edge fades into the dark lawn-green behind the text. */}
          <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[68%] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_38%)]">
            <Image src={welcome.images[1]} alt="Drone view of the pool and gardens" fill sizes="(min-width:1024px) 64vw, 100vw" className="object-cover brightness-[1.08] saturate-[1.12]" />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,16,6,0.35)_0%,rgba(8,16,6,0.2)_30%,rgba(8,16,6,0)_50%)] max-lg:bg-[linear-gradient(90deg,rgba(8,16,6,0.78)_0%,rgba(8,16,6,0.55)_65%,rgba(8,16,6,0.3)_100%)]"
          />
          <Container className="flex min-h-[360px] items-center py-10 lg:min-h-[440px] lg:py-12">
            <Reveal className="w-full max-w-[440px]">
              <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold !text-white">Rest, culture and nature, in one quiet village</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/80">{welcome.lead}</p>
              <ul className="mt-7 divide-y divide-white/25">
                {welcomeFeatures.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-4 py-3.5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[rgba(24,32,16,0.6)] text-saffron">
                      <Icon aria-hidden strokeWidth={1.5} className="size-6" />
                    </span>
                    <span className="text-[16px] leading-snug text-white sm:text-[17px]">{label}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/facilities" className="mt-6 whitespace-nowrap !px-7 !text-[13px] tracking-[0.12em]">
                Explore Our Retreat <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </Reveal>
          </Container>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-mist py-10 lg:py-14">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title="Six days to breathe, heal and reconnect" />
            <ButtonLink href="/packages" variant="outline" className="shrink-0">All Packages <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
          <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 90}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Accommodation */}
      <section className="py-10 lg:py-14">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title={accommodation.title} />
            <ButtonLink href="/rooms" variant="outline" className="shrink-0">All Rooms <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
          <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 90}>
                <RoomCard room={r} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Wellness */}
      <section className="relative overflow-hidden bg-night">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[300px] lg:min-h-[480px]">
            <Image src={wellness.image} alt="Guests practising yoga in the open-air pavilion" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-5 py-10 sm:px-12 lg:self-center lg:px-16 lg:py-12 xl:px-24">
            <Reveal>
              <SectionHeading light title={wellness.title} />
              {wellness.body.map((p, i) => (
                <p key={i} className={`mt-5 ${i === 0 ? "text-[18px] text-white" : "text-white/75"}`}>{p}</p>
              ))}
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/experiences/wellness-yoga">Wellness &amp; Yoga</ButtonLink>
                <ButtonLink href="/experiences" variant="ghostLight">All Experiences</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-mist pb-6 pt-10 lg:pb-8 lg:pt-14">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title="Moments from the retreat" />
            <ButtonLink href="/gallery/photo" variant="outline" className="shrink-0">More Photos <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
          <div className="mt-7">
            <Gallery images={home.gallery} alt="The Dukuh Retreat" layout="row" />
          </div>
        </Container>
      </section>
    </>
  );
}
