import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Tiktok, Youtube } from "@/components/BrandIcons";
import { ButtonLink, Container } from "@/components/ui";
import { VideoGrid } from "@/components/VideoGrid";
import { gallery, site, videos } from "@/content/site";
import { GalleryTabs } from "../GalleryTabs";

export const metadata: Metadata = { title: "Video", description: "Videos of yoga, ceremonies and village life at The Dukuh Retreat in Tabanan, Bali." };

const channels = [
  { label: "YouTube", href: site.social.youtube, Icon: Youtube },
  { label: "TikTok", href: site.social.tiktok, Icon: Tiktok },
];

export default function VideoPage() {
  return (
    <>
      <PageHero image={gallery.videoHeader} title="Videos" subtitle="Step inside The Dukuh Retreat through film — the sounds and colours of village life." />
      <section className="py-8 lg:py-10">
        <Container>
          <GalleryTabs active="video" />
          <p className="mt-8 max-w-2xl text-[17px] text-text/85">
            Daily life at the retreat — yoga sessions, ceremonies, village festivals and the gardens. More on our channels.
          </p>
          <div className="mt-7">
            <VideoGrid videos={videos} />
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {channels.map(({ label, href, Icon }) => (
              <li key={label}>
                <ButtonLink href={href} variant="outline">
                  <Icon className="size-[18px]" /> More on {label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
