import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BedDouble, Check, Maximize2 } from "lucide-react";
import { RoomCard, ViewAllTile } from "@/components/Cards";
import { Gallery } from "@/components/Gallery";
import { MobileBookBar } from "@/components/MobileBookBar";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StickyBook } from "@/components/StickyBook";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { rooms } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => rooms.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  return room ? { title: room.name, description: room.description.slice(0, 155), openGraph: { images: [room.cover] } } : {};
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();
  const others = rooms.filter((r) => r.slug !== slug);

  return (
    <>
      <PageHero image={room.header} title={room.name} subtitle={room.teaser}>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-ui text-[14px] uppercase tracking-[0.16em] text-night/80">
          <span className="flex items-center gap-2"><Maximize2 aria-hidden className="size-4 text-saffron-ink" />{room.size}</span>
          <span className="flex items-center gap-2"><BedDouble aria-hidden className="size-4 text-saffron-ink" />{room.bed}</span>
        </p>
      </PageHero>

      <section className="py-10 lg:py-14">
        <Container className="grid gap-14 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>The Room</Eyebrow>
              <p className="mt-5 text-[18px] leading-[1.85] text-night">{room.description}</p>
            </Reveal>

            <Reveal className="mt-7">
              <h2 className="text-[1.5rem] font-semibold">Room Amenities</h2>
              <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3 border-b border-line pb-3.5 text-[15px]">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* A one-photo gallery would only repeat the hero. */}
            {room.images.length > 1 && (
              <div className="mt-7">
                <h2 className="mb-6 text-[1.5rem] font-semibold">Photos</h2>
                <Gallery images={room.images} alt={room.name} />
              </div>
            )}
          </div>

          <StickyBook title={room.name}>
            <dl className="grid grid-cols-2 gap-4 rounded-xl bg-mist p-4 text-[14px]">
              <div>
                <dt className="font-ui text-[11px] uppercase tracking-[0.2em] text-text/70">Size</dt>
                <dd className="mt-1 font-heading font-semibold text-night">{room.size}</dd>
              </div>
              <div>
                <dt className="font-ui text-[11px] uppercase tracking-[0.2em] text-text/70">Bed</dt>
                <dd className="mt-1 font-heading font-semibold text-night">{room.bed}</dd>
              </div>
            </dl>
          </StickyBook>
        </Container>
      </section>

      <section className="bg-mist py-10 lg:py-14">
        <Container>
          <SectionHeading eyebrow="Our Accommodation" title="Other rooms you may like" />
          <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <li key={r.slug}><RoomCard room={r} compact /></li>
            ))}
            <li className="sm:col-span-2 lg:col-span-1">
              <ViewAllTile href="/rooms" label="All rooms" note="Compare sizes, beds and views across our three wooden houses." />
            </li>
          </ul>
        </Container>
      </section>
      <MobileBookBar label={room.size} value={room.name} bookLabel="Check Availability" />
    </>
  );
}
