import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SocialLinks } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/ui";
import { contact, site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: contact.body };

const rows = [
  { Icon: MapPin, label: "Address", value: `${site.address.line1}, ${site.address.line2}`, href: site.mapsUrl },
  { Icon: Phone, label: "Phone / WhatsApp", value: site.phone, href: site.phoneHref },
  { Icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { Icon: Clock, label: "Reception", value: "Open 24 hours" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero image={contact.header} imagePosition="85% center" title="Contact" subtitle="Questions, bookings or a quiet word before you arrive — we're always happy to hear from you." />
      <section className="py-10 lg:py-14">
        <Container className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col">
            <SectionHeading title={contact.title} intro={contact.body} />
            <ul className="mt-6 grid gap-x-6 gap-y-4 border-y border-line py-5 sm:grid-cols-2">
              {rows.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron-ink">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-ui text-[11px] uppercase tracking-[0.18em] text-text/70">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-0.5 block text-[15px] font-semibold leading-snug text-night transition-colors hover:text-saffron-ink">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-[15px] font-semibold leading-snug text-night">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {/* Map fills the rest of the column so its bottom lines up with the form. */}
            <div className="mt-6 min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Map to The Dukuh Retreat"
                src="https://www.google.com/maps?q=The+Dukuh+Retreat,+Kerambitan,+Tabanan,+Bali&output=embed"
                className="block h-full min-h-[260px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <EnquiryForm />
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-night py-2.5 pl-6 pr-2.5">
              <span className="font-ui text-[12px] uppercase tracking-[0.2em] text-white/75">Follow us</span>
              <SocialLinks compact />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
