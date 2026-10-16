import type { Metadata } from "next";
import { PackageCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { packages } from "@/content/site";

export const metadata: Metadata = {
  title: "Packages",
  description: "Six-day wellness retreat packages in Tabanan, Bali — sound healing, digital detox, and volcano sunrise escapes.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero image="/images/2025-04-WhatsApp-Image-2025-04-12-at-07.56.32-1.jpeg" title="Packages" subtitle="Thoughtfully curated retreats to breathe, heal and reconnect in the Balinese countryside." />
      <section className="py-10 lg:py-14">
        <Container>
          <SectionHeading
            title="Choose your journey"
            intro="Each retreat combines daily yoga and meditation, Balinese spa treatments, nourishing meals and immersive cultural excursions in the countryside of Tabanan."
          />
          <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 90}>
                <PackageCard pkg={p} priority={i === 0} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
