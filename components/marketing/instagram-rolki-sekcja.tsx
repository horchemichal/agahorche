import { getHomepageContentRepository } from "@/lib/database/repositories/homepage-content-repository";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ReelsGrid } from "./instagram-reel-embed";

/**
 * Pasek rolek z Instagrama na stronach lokalnych (28.11.2026, prośba Agi) —
 * te same rolki co na stronie głównej (pierwsze 4 z /admin/strona-glowna).
 * Bez zapisanych rolek sekcja się nie pokazuje.
 */
export async function InstagramRolkiSekcja() {
  const content = await getHomepageContentRepository().get();
  const rolki = content.instagramReelUrls.slice(0, 4);
  if (rolki.length === 0) return null;

  return (
    <Section className="!py-8">
      <Heading as="h2" size="md" align="center" className="mb-6">
        Zobacz, jak inspiruję swoich klientów na Instagramie
      </Heading>
      <ReelsGrid urls={rolki} />
    </Section>
  );
}
