import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Section } from "@/components/ui/section";
import { Heading, Lead } from "@/components/ui/heading";
import { TestimonialsSection } from "@/components/location/testimonials-section";
import { ButtonLink } from "@/components/ui/button";
import Image from "next/image";
import { TESTIMONIALS } from "@/data/testimonials";

export const metadata: Metadata = buildMetadata({
  title: "Opinie o Adze Horche, przedstawicielu Thermomix",
  description:
    "Opinie klientów o prezentacjach i opiece po zakupie Thermomixa. Ocena 5,0 na 5 w Google na podstawie 60 opinii. Umów bezpłatną prezentację: 517 185 691.",
  path: "/opinie",
});

export default function OpiniePage() {
  return (
    <>
      <Section className="!pb-0">
        <Breadcrumbs items={[{ name: "Opinie", path: "/opinie" }]} />
      </Section>
      <Section className="pt-6">
        <Heading as="h1" size="lg">
          Opinie o Adze Horche, przedstawicielu Thermomix
        </Heading>
        <Lead className="mt-4 max-w-xl">
          Publikujemy wyłącznie prawdziwe opinie klientów, którzy wyrazili na to zgodę.
        </Lead>
        {/* Ocena i liczba opinii z wizytówki Google, stan na 24.12.2026. Celowo bez
            gwiazdek w danych strukturalnych: Google nie dopuszcza ocen własnej firmy. */}
        <div className="mt-6 flex max-w-xl items-center gap-5">
          <Image
            src="/media/aga-przedstawiciel-thermomix-e08f7154.webp"
            alt="Aga Horche z Thermomixem TM7"
            width={1000}
            height={1000}
            sizes="(max-width: 640px) 40vw, 200px"
            priority
            className="h-auto w-[40%] shrink-0 rounded-2xl sm:w-48"
          />
          <div>
            <p className="text-3xl font-semibold text-neutral-900">5,0 na 5</p>
            <p className="mt-1 text-sm text-muted">60 opinii w Google, stan na 24 grudnia 2026</p>
            <a
              href="https://g.page/r/CUAbfw5baI37EBM"
              target="_blank"
              rel="noopener"
              className="mt-3 inline-block text-sm font-semibold text-brand-700 underline underline-offset-4"
            >
              Zobacz opinie w Google
            </a>
          </div>
        </div>
        {TESTIMONIALS.length === 0 && (
          <p className="mt-6 text-sm text-muted">
            Sekcja opinii zostanie uzupełniona, gdy Aga potwierdzi pierwsze publikowalne opinie.
          </p>
        )}
        <div className="mt-8">
          <ButtonLink href="/prezentacja" size="lg">
            Umów bezpłatną prezentację
          </ButtonLink>
        </div>
      </Section>
      <TestimonialsSection kompakt items={TESTIMONIALS} />
      {/* Małe karty przycinają długie opinie, więc tu można przeczytać każdą w całości. */}
      <Section className="!pt-0">
        <details className="max-w-3xl rounded-xl border border-border p-5">
          <summary className="cursor-pointer font-semibold text-neutral-900">Przeczytaj opinie w całości</summary>
          <ul className="mt-5 grid gap-5">
            {TESTIMONIALS.map((t) => (
              <li key={t.id} className="text-sm leading-relaxed text-neutral-700">
                <p>&bdquo;{t.quote}&rdquo;</p>
                <p className="mt-1 font-medium text-neutral-900">{t.authorName}</p>
              </li>
            ))}
          </ul>
        </details>
      </Section>
    </>
  );
}
