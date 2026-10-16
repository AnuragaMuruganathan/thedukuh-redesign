import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { gallery } from "@/content/site";
import { GalleryTabs } from "../GalleryTabs";

export const metadata: Metadata = { title: "Gallery", description: "Photos of The Dukuh Retreat — villas, rice fields, yoga, culture and the pool in Tabanan, Bali." };

export default function PhotoPage() {
  return (
    <>
      <PageHero image={gallery.header} title="Gallery" subtitle="Moments from the rice fields, the retreat and the island around us." />
      <section className="py-8 lg:py-10">
        <Container>
          <GalleryTabs active="photo" />
          <div className="mt-8">
            <Gallery images={gallery.photos} alt="The Dukuh Retreat" layout="masonry" />
          </div>
        </Container>
      </section>
    </>
  );
}
