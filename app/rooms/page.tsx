import type { Metadata } from "next";
import { RoomCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { home, rooms } from "@/content/site";

export const metadata: Metadata = { title: "Rooms", description: home.accommodation.body };

export default function RoomsPage() {
  return (
    <>
      <PageHero image="/images/2024-11-thedukuh-gallery6.jpg" title="Rooms" subtitle="Traditional wooden houses set among the rice fields, made for slow mornings and restful nights." />
      <section className="py-10 lg:py-14">
        <Container>
          <SectionHeading title="Wooden houses among the rice fields" intro={home.accommodation.body} />
          <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 90}>
                <RoomCard room={r} priority={i === 0} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
