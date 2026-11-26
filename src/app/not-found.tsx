import { PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="pb-3">
      <PageHero
        image="bulk-carrier-sea"
        alt="A bulk carrier at sea seen from above"
        eyebrow="Page not found"
        title="This page has already sailed."
        lead="The page you're looking for doesn't exist or has moved. Try the home page, or get in touch."
      >
        <ButtonLink href="/" size="lg">
          Back to home
        </ButtonLink>
        <ButtonLink href="/contact" variant="glass" size="lg">
          Contact us
        </ButtonLink>
      </PageHero>
    </div>
  );
}
