import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { experiencePages, site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => experiencePages.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = experiencePages.find((x) => x.slug === slug);
  return e ? { title: e.title, description: e.body[0].slice(0, 155), openGraph: { images: [e.cover] } } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const exp = experiencePages.find((e) => e.slug === slug);
  if (!exp) notFound();
  const others = experiencePages.filter((e) => e.slug !== slug);

  return (
    <>
      <PageHero image={exp.header} title={exp.title} />

      <section className="py-10 lg:py-14">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>{exp.title}</Eyebrow>
            {exp.body.map((p, i) => (
              <p key={i} className={`mt-5 ${i === 0 ? "text-[18px] leading-[1.85] text-night" : "text-text/85"}`}>{p}</p>
            ))}
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={site.whatsapp}>Ask about this experience</ButtonLink>
              <ButtonLink href="/packages" variant="outline">See Retreat Packages</ButtonLink>
            </div>
          </Reveal>
          <div className="lg:pt-2"><Gallery images={exp.images} alt={exp.title} /></div>
        </Container>
      </section>

      <section className="bg-mist py-10 lg:py-12">
        <Container>
          <h2 className="text-[1.6rem] font-semibold">More experiences</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((e) => (
              <li key={e.slug}>
                <Link href={`/experiences/${e.slug}`} className="group flex items-center gap-5 rounded-2xl bg-white p-4 pr-6 transition-shadow hover:shadow-lg">
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                    <Image src={e.cover} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <span className="flex-1 font-heading text-[1.1rem] font-semibold text-night">{e.title}</span>
                  <ArrowUpRight aria-hidden className="size-5 text-saffron-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
