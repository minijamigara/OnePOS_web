import { ButtonLink } from "@/components/common/ButtonLink";
import { PageHero } from "@/components/common/PageHero";

export default function NotFound() {
  return (
    <PageHero title="Page not found" description="The page you are looking for does not exist.">
      <ButtonLink href="/">Back to home</ButtonLink>
    </PageHero>
  );
}
