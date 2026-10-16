import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Info, Minus } from "lucide-react";
import { PackageCard, ViewAllTile } from "@/components/Cards";
import { MobileBookBar } from "@/components/MobileBookBar";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StickyBook } from "@/components/StickyBook";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { excursions, packages } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => packages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  return pkg ? { title: pkg.title, description: pkg.description[0].slice(0, 155), openGraph: { images: [pkg.cover] } } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-t border-line pt-12">
      <h2 className="text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold">{title}</h2>
      <div className="mt-7">{children}</div>
    </Reveal>
  );
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) notFound();
  const others = packages.filter((p) => p.slug !== slug);

  return (
    <>
      <PageHero image={pkg.header} title={pkg.short} subtitle={pkg.tagline}>
        <ul className="mt-7 flex flex-wrap gap-2.5">
          {pkg.prices.map((p) => (
            <li key={p.label} className="rounded-full border border-night/15 bg-white px-5 py-2.5 text-night">
              <span className="font-ui text-[12px] uppercase tracking-[0.18em] text-night/65">{p.label}</span>{" "}
              <span className="ml-1 font-heading text-[15px] font-semibold">{p.amount}</span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-10 lg:py-14">
        <Container className="grid gap-14 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="space-y-14">
            <Reveal>
              <Eyebrow>Description</Eyebrow>
              <div className="mt-5 space-y-5">
                {pkg.description.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-[18px] leading-[1.85] text-night" : "text-text/85"}>{p}</p>
                ))}
              </div>
              <div className="relative mt-7 aspect-[3/2] overflow-hidden rounded-2xl bg-mist">
                <Image src={pkg.cover} alt={pkg.title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              </div>
            </Reveal>

            <Block title="Benefits">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {pkg.benefits.map((b, i) => (
                  // An odd last item spans both columns instead of sitting alone.
                  <li key={b} className={`flex gap-3 text-[15px] ${i === pkg.benefits.length - 1 && pkg.benefits.length % 2 ? "sm:col-span-2" : ""}`}>
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Program Schedule">
              <ol className="space-y-6">
                {pkg.schedule.map((d) => (
                  <li key={d.day} className="grid gap-4 rounded-2xl bg-mist p-5 sm:grid-cols-[100px_1fr] sm:p-7">
                    <p className="font-heading text-[1.1rem] font-semibold text-night">
                      <span className="mr-2 inline-block size-2.5 rounded-full bg-saffron align-middle" aria-hidden />
                      {d.day}
                    </p>
                    <ul className="space-y-2.5">
                      {d.items.map((it) => {
                        const m = it.match(/^([\d:]+(?:\s*–\s*[\d:]+)?)\s*:?\s*(.*)$/);
                        return (
                          <li key={it} className="grid gap-0.5 text-[15px] sm:grid-cols-[120px_1fr] sm:gap-3">
                            <span className="font-ui text-[13px] font-semibold tabular-nums text-saffron-ink sm:text-[15px] sm:font-medium">{m?.[1] ?? ""}</span>
                            <span>{m?.[2] ?? it}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ol>
              {pkg.scheduleNote && (
                <p className="mt-5 flex items-start gap-3 rounded-xl border border-saffron/40 bg-saffron-soft px-5 py-4 text-[15px] text-night">
                  <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-saffron-ink" />
                  {pkg.scheduleNote}
                </p>
              )}
            </Block>

            <Block title="Afternoon Cultural Excursions">
              <p className="-mt-3 mb-6 text-text/80">Choose from the following immersive Balinese excursions:</p>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {excursions.map((e) => (
                  <li key={e} className="flex gap-3 border-b border-line pb-3 text-[15px] text-night">
                    <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-saffron" />
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] italic text-text/70">*Activities are subject to availability that might be affected by the weather and Balinese ceremonies.</p>
            </Block>

            <Block title="What's in the package">
              <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <h3 className="font-ui text-[13px] font-medium uppercase tracking-[0.22em] text-saffron-ink">Included</h3>
                  <ul className="mt-5 space-y-3">
                    {pkg.included.map((x) => (
                      <li key={x} className="flex gap-3 text-[15px]">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                          <Check aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-ui text-[13px] font-medium uppercase tracking-[0.22em] text-text/70">Not included</h3>
                  <ul className="mt-5 space-y-3">
                    {pkg.notIncluded.map((x) => (
                      <li key={x} className="flex gap-3 text-[15px] text-text/80">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mist text-text/60">
                          <Minus aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Block>
          </div>

          <StickyBook title={pkg.short} bookHref={pkg.bookUrl} bookLabel="Book Now">
            <ul className="divide-y divide-line rounded-xl bg-mist px-4">
              {pkg.prices.map((p) => (
                <li key={p.label} className="flex items-center justify-between py-3.5 text-[14px]">
                  <span>{p.label}</span>
                  <span className="font-heading text-[16px] font-semibold text-night">{p.amount}</span>
                </li>
              ))}
            </ul>
          </StickyBook>
        </Container>
      </section>

      <section className="bg-mist py-10 lg:py-14">
        <Container>
          <SectionHeading eyebrow="Retreat Packages" title="Explore other retreats" />
          <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}><PackageCard pkg={p} /></li>
            ))}
            <li className="md:col-span-2 lg:col-span-1">
              <ViewAllTile href="/packages" label="All packages" note="Compare schedules, inclusions and prices for every six-day retreat." />
            </li>
          </ul>
        </Container>
      </section>
      <MobileBookBar label={`From · ${pkg.prices[0].label}`} value={pkg.prices[0].amount} bookHref={pkg.bookUrl} />
    </>
  );
}
