import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero image="/images/2023-06-footer-back.jpg" title="This path leads back to the rice fields" subtitle="The page you're looking for couldn't be found.">
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact Us</ButtonLink>
        </div>
      </PageHero>
    </>
  );
}
