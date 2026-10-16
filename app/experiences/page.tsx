import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { experiencePages, experiences } from "@/content/site";

export const metadata: Metadata = { title: "Experiences", description: experiences.intro.slice(0, 155) };

export default function ExperiencesPage() {
  return (
    <>
      <PageHero image={experiences.header} title="Experiences" subtitle="Yoga, culture, cooking and countryside adventures rooted in authentic Balinese village life." />

      <section className="py-10 lg:py-14">
        <Container>
          <SectionHeading title="No crowds. Just Bali, as it is lived." intro={experiences.intro} />
          <ul className="mt-7 grid gap-6 md:grid-cols-3">
            {experiencePages.map((e, i) => (
              <Reveal as="li" key={e.slug} delay={i * 90}>
                <Link href={`/experiences/${e.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src={e.cover} alt={e.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <h2 className="text-[1.4rem] font-semibold !text-white">{e.title}</h2>
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-saffron text-night transition-transform group-hover:-translate-y-1">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {experiences.groups.map((g, i) => (
        <section key={g.title} className={`py-10 lg:py-12 ${i % 2 === 0 ? "bg-mist" : ""}`}>
          <Container>
            <div className="mb-8 flex items-center gap-5">
              <span className="font-heading text-[2.5rem] font-semibold leading-none text-saffron-ink">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold">{g.title}</h2>
            </div>
            <Gallery images={g.images} alt={g.title} />
          </Container>
        </section>
      ))}
    </>
  );
}
