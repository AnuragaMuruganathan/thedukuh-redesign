import type { Metadata } from "next";
import {
  Bike, ChefHat, CigaretteOff, Coffee, ConciergeBell, Croissant, Flower2, Leaf, Map, Plane,
  SquareParking, UtensilsCrossed, Waves, Wifi, Wine,
} from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { facilities } from "@/content/site";

export const metadata: Metadata = {
  title: "Facilities",
  description: "Spa, outdoor swimming pool, yoga, restaurant, cooking class, airport shuttle and more at The Dukuh Retreat, Tabanan Bali.",
};

const icons: Record<string, typeof Wifi> = {
  Spa: Flower2, "Outdoor Swimming Pool": Waves, "Free WiFi": Wifi, "Airport shuttle": Plane,
  "Non-smoking rooms": CigaretteOff, Yoga: Leaf, "Tour Services": Map, "Bike Rental": Bike,
  "Room service": ConciergeBell, Restaurant: UtensilsCrossed, "Cooking Class": ChefHat,
  "Free parking": SquareParking, "Tea/Coffee Maker in All Rooms": Coffee, Bar: Wine, Breakfast: Croissant,
};

// Grouped so guests can scan by need; every item from facilities.list appears exactly once.
const groups = [
  { title: "Wellness", items: ["Spa", "Yoga", "Outdoor Swimming Pool"] },
  { title: "Food & drink", items: ["Restaurant", "Breakfast", "Bar", "Room service", "Cooking Class"] },
  { title: "Getting around", items: ["Airport shuttle", "Tour Services", "Bike Rental", "Free parking"] },
  { title: "In your room", items: ["Free WiFi", "Tea/Coffee Maker in All Rooms", "Non-smoking rooms"] },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero image={facilities.header} title="Facilities" subtitle="A pool, spa, yoga space and everything you need to unwind, surrounded by tropical calm." />
      <section className="py-10 lg:py-14">
        <Container>
          <SectionHeading title="Comforts of a boutique retreat" />
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 80} className="rounded-2xl border border-line bg-white p-6 lg:p-7">
                <h3 className="font-ui text-[12px] font-semibold uppercase tracking-[0.16em] text-saffron-ink">{g.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {g.items.map((f) => {
                    const Icon = icons[f] ?? Leaf;
                    return (
                      <li key={f} className="flex items-center gap-3 text-[15px] text-night">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                          <Icon aria-hidden className="size-[18px]" strokeWidth={1.75} />
                        </span>
                        {f}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-mist py-10 lg:py-14">
        <Container>
          <SectionHeading title="Pool, spa, yoga & dining" />
          <div className="mt-7">
            <Gallery images={facilities.images} alt="Facilities at The Dukuh Retreat" layout="row" />
          </div>
        </Container>
      </section>
    </>
  );
}
