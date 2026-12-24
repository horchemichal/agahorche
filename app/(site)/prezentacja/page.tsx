import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Section } from "@/components/ui/section";
import { Heading, Lead } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { LeadForm } from "@/components/lead/lead-form";
import { PresentationStepsSection, WhyLiveDemoSection } from "@/components/marketing/presentation-steps";
import { FaqSection } from "@/components/seo/faq-section";
import { GLOBAL_FAQ } from "@/data/faq/global";
import Image from "next/image";
import Link from "next/link";
import { TestimonialsSection } from "@/components/location/testimonials-section";
import { TESTIMONIALS } from "@/data/testimonials";

export const metadata: Metadata = buildMetadata({
  title: "Prezentacja Thermomix TM7 — bezpłatna, u Ciebie w domu",
  description:
    "Umów bezpłatną, niezobowiązującą prezentację Thermomix TM7 z Agą — przedstawicielem Thermomix od 2021 r., ponad 500 prezentacji. U Ciebie w domu, cała Polska.",
  path: "/prezentacja",
});

export default function PrezentacjaPage() {
  return (
    <>
      <Section className="!pb-0">
        <Breadcrumbs items={[{ name: "Prezentacja", path: "/prezentacja" }]} />
      </Section>

      <Section className="pt-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Heading as="h1" size="xl" className="max-w-xl">
              Umów bezpłatną prezentację Thermomix
            </Heading>
            <Lead className="mt-5 max-w-xl">
              Aga przyjeżdża do Ciebie i pokazuje Thermomixa na żywo — ponad 500 prezentacji od 2021 roku, w całej Polsce, bez presji,
              bez zobowiązań.
            </Lead>
            <div className="mt-6 flex max-w-xl items-center gap-4">
              <Image
                src="/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp"
                alt="Aga Horche, przedstawiciel Thermomix, z urządzeniem TM7"
                width={1200}
                height={1200}
                sizes="(max-width: 640px) 45vw, 260px"
                priority
                className="h-auto w-[45%] shrink-0 rounded-2xl sm:w-64"
              />
              <Link href="/prezentacja/w-domu">
                <Card className="h-full max-w-sm transition-shadow hover:shadow-none">
                  <h2 className="mb-1.5 font-semibold text-neutral-900">Prezentacja w domu</h2>
                  <p className="text-sm text-muted">Aga przyjeżdża do Ciebie i pokazuje Thermomixa na żywo.</p>
                </Card>
              </Link>
            </div>
          </div>

          <Card className="h-fit">
            <Heading as="h2" size="sm" className="mb-5">
              Zostaw kontakt, oddzwonimy
            </Heading>
            <LeadForm source="presentation-page" />
          </Card>
        </div>
      </Section>

      <TestimonialsSection items={TESTIMONIALS} max={3} seed="prezentacja" wszystkieHref="/opinie" />
      <PresentationStepsSection />
      <WhyLiveDemoSection />
      <FaqSection items={GLOBAL_FAQ} />
    </>
  );
}
