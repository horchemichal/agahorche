import { obrazResponsywny } from "@/lib/obrazy";
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { getOffersRepository } from "@/lib/database/repositories/offers-repository";
import { getMediaRepository } from "@/lib/database/repositories/media-repository";
import { formatPln } from "@/lib/format";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Section } from "@/components/ui/section";
import { Heading, Lead } from "@/components/ui/heading";
import { Card, Badge } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { ChefHatIcon } from "@/components/marketing/icons";
import type { Offer } from "@/types/offer";
import type { MediaAsset } from "@/types/media";
import { ofertaObowiazuje } from "@/lib/offers/window";
import { FaqSection } from "@/components/seo/faq-section";
import type { FaqItem } from "@/types/seo";

export async function generateMetadata(): Promise<Metadata> {
  // Tytuł z bieżącym miesiącem: ludzie szukają „promocja thermomix <miesiąc>”.
  const miesiac = new Intl.DateTimeFormat("pl-PL", {
    month: "long",
    year: "numeric",
    timeZone: "Europe/Warsaw",
  }).format(new Date());
  return buildMetadata({
    title: `Promocje Thermomix TM7 — ${miesiac}: raty 0% i zestawy`,
    description: `Aktualne promocje Thermomix TM7 (${miesiac}): zestawy, raty 0%, cena i warunki. Oferta przedstawiciela Thermomix — prezentacje w całej Polsce.`,
    path: "/oferta",
    keywords: ["promocja thermomix", "thermomix promocja", "thermomix promocje", "thermomix tm7 promocja", "thermomix raty 0%"],
  });
}

/**
 * Full offer list (spec §5/§21 — single source of truth). Everything here
 * comes straight from /admin/oferta; nothing is hardcoded.
 */
/** Loads the picked media asset for offers that have one — offers without an image simply get `null`. */
async function loadOfferImages(offers: Offer[]): Promise<Map<string, MediaAsset>> {
  const mediaRepo = getMediaRepository();
  const entries = await Promise.all(
    offers
      .filter((o) => o.imageMediaId)
      .map(async (o) => [o.id, await mediaRepo.get(o.imageMediaId!)] as const),
  );
  return new Map(entries.filter((e): e is [string, MediaAsset] => e[1] !== null));
}

const LINK = "font-medium text-brand-700 underline underline-offset-4";

/** Zakończone promocje 2026 — te same dane co w poradniku /thermomix/tm7/cena. */
const PROMOCJE_2026: [string, string][] = [
  ["Luty–marzec", "Drugie naczynie miksujące za 499 zł i 36 rat 0%"],
  ["Sierpień", "Drugie naczynie za 299 zł, a od 24 do 31 sierpnia rabat za oddanie starego Thermomixa: 645 zł za TM31, 1 075 zł za TM5, 1 935 zł za TM6"],
  ["Wrzesień", "Akcesoria za 249 zł"],
  ["Październik", "Zestaw do pieczenia chleba z naczyniem żeliwnym za 169 zł"],
  ["Listopad", "Nakładka krojąca 2.0 ze spiralizerem i 40 rat 0%, od 19 listopada drugie naczynie za 499 zł i 40 rat 0%, od 18 listopada rabat za oddanie starego modelu: 600 zł za TM21 lub TM31, 900 zł za TM5, 1 500 zł za TM6"],
];

const FAQ_PROMOCJE: FaqItem[] = [
  {
    question: "Kiedy są promocje na Thermomixa?",
    answer:
      "Nie ma stałego kalendarza. W 2026 roku promocje były między innymi w lutym i marcu oraz w każdym miesiącu od sierpnia do listopada. Aktualne oferty pokazuję na górze tej strony.",
  },
  {
    question: "Kiedy Thermomix jest na raty 0%?",
    answer:
      "Raty 0% pojawiają się w wybranych promocjach. W 2026 roku było to na przykład 36 rat 0% w lutym i marcu oraz 40 rat 0% w listopadzie. Czy obowiązują teraz, sprawdzisz w ofertach u góry strony albo telefonicznie: 517 185 691.",
  },
  {
    question: "Czy promocje są też w sklepie internetowym Vorwerk?",
    answer:
      "Większość zestawów i rabat za oddanie starego modelu dotyczy zakupu u przedstawiciela. Sklep internetowy miewa własne akcje, na przykład w listopadzie 2026 roku było to 20 rat 0%.",
  },
  {
    question: "Czy warto czekać na lepszą promocję?",
    answer:
      "Tego nie da się przewidzieć, bo kolejne akcje ogłasza Vorwerk. Porównaj bieżącą ofertę z listą promocji z 2026 roku na tej stronie. Jeśli zawiera to, z czego naprawdę skorzystasz, czekanie zwykle niewiele daje.",
  },
  {
    question: "Czy mogę dostać informację o nowej promocji?",
    answer:
      "Tak. Zostaw numer przez formularz kontaktowy albo zadzwoń: 517 185 691. Odezwę się, gdy pojawi się akcja, na którą czekasz, na przykład wymiana starego modelu.",
  },
];

function miesiacTeraz(): string {
  return new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric", timeZone: "Europe/Warsaw" }).format(new Date());
}

export default async function OfertaPage() {
  const now = new Date();
  const offers = (await getOffersRepository().list()).filter((o) => o.isActive && ofertaObowiazuje(o.startsAt, o.endsAt, now));
  const offerImages = await loadOfferImages(offers);

  return (
    <>
      <Section className="!pb-0">
        <Breadcrumbs items={[{ name: "Promocje", path: "/oferta" }]} />
      </Section>
      <Section className="pt-6">
        <Heading as="h1" size="lg">
          Promocje Thermomix TM7 — {miesiacTeraz()}
        </Heading>
        <Lead className="mt-4 max-w-xl">
          Aktualne zestawy, raty 0% i wymiana starego modelu. Tu sprawdzisz, co obowiązuje teraz i jakie promocje były
          wcześniej.
        </Lead>
      </Section>

      <Section tone="surface" className="pt-0">
        {offers.length === 0 ? (
          <p className="text-muted">Aktualnie brak aktywnych ofert — napisz do Agi, żeby zapytać o dostępność.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {offers.map((offer) => {
              const price = formatPln(offer.priceCents);
              const installment = formatPln(offer.installmentCents);
              const image = offerImages.get(offer.id);
              return (
                <Card key={offer.id} className="flex h-full flex-col !p-0 overflow-hidden">
                  <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand-50 to-neutral-100 text-brand-600">
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element -- media library asset, URL z własnego serwera (/media/...)
                      <img {...obrazResponsywny(image.url, "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw")} alt={image.altText} className="h-full w-full object-cover" />
                    ) : (
                      <ChefHatIcon width={40} height={40} strokeWidth={1.3} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-semibold text-neutral-900">{offer.productName}</h2>
                    {offer.description && <p className="mt-1.5 text-sm text-muted">{offer.description}</p>}
                    {offer.bonuses.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {offer.bonuses.map((bonus) => (
                          <Badge key={bonus}>{bonus}</Badge>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto pt-4">
                      {price ? (
                        <p className="mb-1 font-display text-xl text-neutral-900">{price}</p>
                      ) : (
                        <p className="mb-1 text-sm text-muted">Cena ustalana indywidualnie</p>
                      )}
                      {installment && offer.installmentMonths && (
                        <p className="mb-3 text-xs text-muted">
                          lub {installment}/mies. przez {offer.installmentMonths} mies.
                        </p>
                      )}
                      {offer.conditions && <p className="mb-3 text-xs text-muted">{offer.conditions}</p>}
                      {/*
                        Sierpień 2026 — na prośbę Agi każda karta oferty kończy się
                        „Umów prezentację” → /prezentacja, zamiast etykiety z panelu
                        (`ctaLabel`/`ctaHref`). W bazie było tam „Sprawdź szczegóły”
                        prowadzące raz na /prezentacja, raz na /finansowanie — czyli
                        napis nie zgadzał się z tym, dokąd przycisk faktycznie wiódł.
                        Karta i tak pokazuje pełny opis, cenę i ratę, więc jedyne, co
                        zostaje do zrobienia, to rozmowa.

                        Link „Szczegóły oferty” pod spodem trzyma /oferta/[id] przy
                        życiu — bez niego te podstrony nie miałyby ani jednego linku
                        z serwisu (patrz też components/marketing/offer-cards-section.tsx).
                      */}
                      <ButtonLink href="/prezentacja" size="md" className="w-full justify-center">
                        Umów prezentację
                      </ButtonLink>
                      <Link
                        href={`/oferta/${offer.id}`}
                        className="mt-2.5 block text-center text-sm text-muted underline underline-offset-4 hover:text-brand-700"
                      >
                        Szczegóły oferty
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Section>
      <Section>
        <div className="max-w-3xl">
          <Heading as="h2" size="md">Jak działają promocje na Thermomixa</Heading>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Promocje ogłasza Vorwerk, zwykle na jeden miesiąc albo na kilka tygodni. Cena samego urządzenia rzadko się
            zmienia. Zmienia się to, co dostajesz razem z nim: drugie naczynie, akcesoria, raty 0% albo rabat za oddanie
            starego modelu. Większość tych akcji dotyczy zakupu u przedstawiciela, a nie w sklepie internetowym.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Oferty u góry tej strony znikają, gdy kończy się ich termin. Przed zamówieniem jeszcze raz
            potwierdzam z Tobą cenę, liczbę rat i zawartość zestawu.
          </p>

          <Heading as="h2" size="md" className="mt-12">Jakie promocje na Thermomix TM7 były w 2026 roku</Heading>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Zebrałam je w jednym miejscu, żeby łatwiej było ocenić, czy bieżąca oferta jest dobra. To zakończone akcje,
            nie obietnica, że wrócą na tych samych warunkach.
          </p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[30rem] text-left text-sm">
              <thead className="bg-surface text-neutral-900">
                <tr>
                  <th scope="col" className="p-3 font-semibold">Kiedy</th>
                  <th scope="col" className="p-3 font-semibold">Co było w promocji</th>
                </tr>
              </thead>
              <tbody className="text-neutral-700">
                {PROMOCJE_2026.map(([kiedy, co]) => (
                  <tr key={kiedy} className="border-t border-border align-top">
                    <th scope="row" className="whitespace-nowrap p-3 font-medium text-neutral-900">{kiedy}</th>
                    <td className="p-3">{co}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Heading as="h2" size="md" className="mt-12">Którą promocję wybrać</Heading>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-neutral-700">
            <li>
              <strong>Raty 0%</strong> — gdy nie chcesz płacić całości od razu. Ratę dla swojej kwoty policzysz w{" "}
              <Link href="/finansowanie" className={LINK}>kalkulatorze rat</Link>.
            </li>
            <li>
              <strong>Drugie naczynie</strong> — gdy gotujesz kilka dań pod rząd, na przykład zupę i deser, i nie chcesz myć
              naczynia w połowie.
            </li>
            <li>
              <strong>Zestaw z akcesoriami</strong> — gdy wiesz, że będziesz z nich korzystać. Zobacz{" "}
              <Link href="/akcesoria" className={LINK}>akcesoria do Thermomixa</Link> i sprawdź, co jest Ci potrzebne.
            </li>
            <li>
              <strong>Wymiana</strong> — gdy masz starszy model. Zasady opisałam na stronie{" "}
              <Link href="/thermomix/wymiana" className={LINK}>wymiana Thermomixa na TM7</Link>.
            </li>
          </ul>
          <p className="mt-6 leading-relaxed text-neutral-700">
            Cenę samego urządzenia i koszty dodatkowe rozpisałam osobno:{" "}
            <Link href="/thermomix/tm7/cena" className={LINK}>ile kosztuje Thermomix TM7</Link>. Jeśli wolisz najpierw
            zobaczyć go w działaniu, umów{" "}
            <Link href="/prezentacja" className={LINK}>bezpłatną prezentację</Link> albo zadzwoń: 517 185 691.
          </p>
        </div>
      </Section>
      <FaqSection items={FAQ_PROMOCJE} title="Pytania o promocje Thermomix" />
    </>
  );
}
