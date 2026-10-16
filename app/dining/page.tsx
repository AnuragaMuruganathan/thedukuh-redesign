import type { Metadata } from "next";
import { Coffee, Leaf, UtensilsCrossed } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/ui";
import { dining, home } from "@/content/site";

export const metadata: Metadata = {
  title: "Dining",
  description: "Authentic Balinese food, American breakfast, fresh juices and healthy drinks at The Dukuh Retreat, Tabanan Bali.",
};

const [, beverages, breakfast] = home.amenities;

export default function DiningPage() {
  return (
    <>
      <PageHero image={dining.header} title="Dining" subtitle="Nourishing meals inspired by Bali's rich local ingredients, prepared with care for your well-being." />
      <section className="py-10 lg:py-14">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading title="Nourishing food in the heart of the rice fields" />
            <ul className="mt-7 space-y-8">
              {[
                { ...breakfast, Icon: UtensilsCrossed },
                { title: "Vegan & vegetarian friendly", body: "Vegan, vegetarian and nutritious meals, with all-natural juices and smoothies, are part of every retreat package.", Icon: Leaf },
                { ...beverages, Icon: Coffee },
              ].map(({ title, body, Icon }) => (
                <li key={title} className="flex gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-[1.1rem] font-semibold">{title}</h3>
                    <p className="mt-1.5 text-[15px] text-text/80">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-2"><Gallery images={dining.images} alt="Dining at The Dukuh Retreat" /></div>
        </Container>
      </section>
    </>
  );
}
