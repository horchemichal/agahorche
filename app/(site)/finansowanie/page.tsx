import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FaqSection } from "@/components/seo/faq-section";
import { Section } from "@/components/ui/section";
import { Heading, Lead } from "@/components/ui/heading";
import { Badge } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { InstallmentCalculator } from "@/components/marketing/installment-calculator";
import {
  FactsTable,
  CheckList,
  StepsRow,
  Prose,
  CtaBand,
  LocalBand,
} from "@/components/marketing/content-blocks";
import { getOffersRepository } from "@/lib/database/repositories/offers-repository";
import { pobierzUstawieniaFinansowania } from "@/lib/database/repositories/financing-settings-repository";
import { formatPln } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const miesiac = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric", timeZone: "Europe/Warsaw" }).format(new Date());
  return buildMetadata({
  title: `Thermomix na raty 0% — kalkulator rat (${miesiac})`,
  description:
    "Policz ratę Thermomixa TM7 w kalkulatorze: raty 0% do 36 miesięcy, bez wymaganego wkładu własnego. Formalności załatwiamy podczas prezentacji w Małopolsce.",
  path: "/finansowanie",
  keywords: ["thermomix raty 0", "thermomix na raty", "kalkulator rat thermomix", "thermomix tm7 raty"],
  });
}

/**
 * FAQ jest funkcją, a nie stałą, bo pierwsza odpowiedź MUSI reagować na
 * przełącznik rat 0% z /admin/ustawienia.
 *
 * 4.09.2026: promocja 0% wróciła, flaga w bazie została ustawiona na
 * `true` — i wtedy wyszło, że kalkulator, tabele i komunikat owszem się
 * przełączyły, ale ta jedna odpowiedź została zapisana na sztywno
 * i twierdziła dalej „w tej chwili raty 0% nie obowiązują". Strona sama
 * sobie przeczyła: nagłówek obiecywał 0%, FAQ ich odmawiało.
 *
 * Wniosek na przyszłość: każde zdanie o tym, co obowiązuje TERAZ, ma brać
 * stan z `pobierzUstawieniaFinansowania()`. Zdania o tym, jak działa
 * finansowanie w ogóle, mogą zostać stałe.
 */
function zbudujFaq(ratyZeroDostepne: boolean) {
  return [
  {
    question: "Czy raty 0% naprawdę nie mają dodatkowych kosztów?",
    answer: ratyZeroDostepne
      ? "Tak. Przy RRSO 0% płacisz dokładnie tyle, ile wynosi cena urządzenia, rozłożona na wybraną liczbę miesięcy — bez odsetek i bez prowizji. Kalkulator pokazuje łączną kwotę do spłaty, więc widzisz to sama. Warunki potwierdza instytucja finansująca przy podpisaniu umowy."
      : "Kiedy promocja 0% obowiązuje — tak: przy RRSO 0% płacisz dokładnie tyle, ile wynosi cena urządzenia, rozłożona na wybraną liczbę miesięcy. W tej chwili raty 0% nie obowiązują; dostępne finansowanie to 0,6% miesięcznie, przy którym rozłożenie zakupu kosztuje więcej niż zapłata z góry — kalkulator pokazuje łączną kwotę do spłaty. Warunki potwierdza instytucja finansująca przy podpisaniu umowy.",
  },
  {
    question: "Czy muszę mieć wkład własny?",
    answer:
      "Nie. Wkład własny nie jest wymagany — możesz go wpłacić, żeby obniżyć miesięczną ratę, ale nie musisz.",
  },
  {
    question: "Na ile rat mogę rozłożyć zakup?",
    answer:
      "Przy promocji 0% najczęściej do 36 miesięcy. Dostępne warianty widzisz w kalkulatorze powyżej i potwierdzam je przy zamówieniu.",
  },
  {
    question: "Ile trwa decyzja?",
    answer:
      "Wniosek składamy podczas spotkania, a decyzja zwykle jest tego samego dnia. Potrzebny jest dowód osobisty i podstawowe dane o dochodzie.",
  },
  {
    question: "Czy mogę zapłacić inaczej niż ratami?",
    answer:
      "Tak — gotówką, przelewem, kartą lub BLIK-iem. Raty są opcją, nie warunkiem zakupu.",
  },
  {
    question: "Czy rata z kalkulatora jest wiążąca?",
    answer:
      "Kalkulator ma charakter orientacyjny — pokazuje wyliczenie na podstawie aktualnej ceny i wybranego wariantu. Ostateczne warunki zależą od oferty obowiązującej w dniu zakupu i decyzji instytucji finansującej.",
  },
  ];
}

export default async function FinansowaniePage() {
  const oferta = await getOffersRepository().getActiveOffer();
  const finansowanie = await pobierzUstawieniaFinansowania();
  const cena = oferta?.priceCents ? Math.round(oferta.priceCents / 100) : null;

  return (
    <>
      <Section className="!pb-0">
        <Breadcrumbs items={[{ name: "Raty i finansowanie", path: "/finansowanie" }]} />
      </Section>

      <Section className="pt-6">
        <Badge>Raty 0%</Badge>
        <Heading as="h1" size="xl" className="mt-4 max-w-2xl">
          Thermomix na raty 0% — policz swoją ratę
        </Heading>
        <Lead className="mt-5 max-w-2xl">
          Bez wypełniania formularza i bez podawania danych. Ustaw cenę, wpłatę własną i liczbę rat, a
          zobaczysz kwotę, którą realnie zapłacisz co miesiąc.
        </Lead>
        {/*
          Komunikat o dostępności rat 0% stoi TU, nad kalkulatorem, a nie
          w przypisie na dole (prośba Agi, 1.09.2026). Strona nazywa się
          „Raty 0%" i to hasło jest w menu, więc informacja, że akurat nie
          obowiązują, musi trafić do czytelnika zanim zacznie liczyć ratę —
          inaczej dowie się o tym po fakcie. Treść i przełącznik: /admin/ustawienia.
        */}
        {!finansowanie.ratyZeroDostepne && (
          <p className="mt-6 max-w-2xl rounded-lg border border-brand-200 bg-brand-50 p-4 text-sm leading-relaxed text-neutral-800">
            {finansowanie.ratyZeroKomunikat}
          </p>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/prezentacja">Umów prezentację</ButtonLink>
          <ButtonLink href="/oferta" variant="secondary">
            Zobacz aktualną ofertę
          </ButtonLink>
        </div>
      </Section>

      {cena ? (
        <Section id="kalkulator-rat" className="scroll-mt-28 pt-0">
          <InstallmentCalculator
            initialPriceZl={cena}
            ratyZeroDostepne={finansowanie.ratyZeroDostepne}
            ratyZeroKomunikat={finansowanie.ratyZeroKomunikat}
          />
        </Section>
      ) : null}
      {oferta?.priceCents ? (
        <Section className="pt-0">
          <div className="max-w-2xl">
            <Heading as="h2" size="md">
              Ile wynosi rata za Thermomix TM7
            </Heading>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Przy ratach 0% dzielisz cenę przez liczbę rat i nic nie dopłacasz. Dla ceny {formatPln(oferta.priceCents)}{" "}
              wygląda to tak:
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-neutral-900">
                  <tr>
                    <th scope="col" className="p-3 font-semibold">Liczba rat</th>
                    <th scope="col" className="p-3 font-semibold">Rata miesięczna przy 0%</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-700">
                  {[12, 20, 24, 36].map((ile) => (
                    <tr key={ile} className="border-t border-border">
                      <th scope="row" className="p-3 font-medium text-neutral-900">{ile} rat</th>
                      <td className="p-3">ok. {formatPln(Math.round(oferta.priceCents! / ile))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              To przykład wyliczenia. Liczba rat 0% zależy od promocji w danym miesiącu. Sprawdź{" "}
              <Link href="/oferta" className="font-medium text-brand-700 underline underline-offset-4">
                aktualne promocje Thermomix
              </Link>
              .
            </p>
          </div>
        </Section>
      ) : null}

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Heading as="h2" size="md">
              Co warto wiedzieć przed decyzją
            </Heading>
            <div className="mt-6">
              <CheckList
                items={[
                  "Wkład własny nie jest wymagany — wpłacasz go tylko, jeśli chcesz obniżyć ratę.",
                  "Cena urządzenia jest taka sama w całej Polsce, ustala ją Vorwerk.",
                  "Promocje (w tym raty 0%) dostępne są wyłącznie przy zakupie u przedstawiciela.",
                  "Formalności załatwiamy na miejscu, podczas spotkania — nie musisz nigdzie jechać.",
                  "Możesz też zapłacić gotówką, przelewem, kartą lub BLIK-iem.",
                ]}
              />
            </div>
            <Prose className="mt-6">
              <p>
                Jeśli wolisz policzyć wszystko na spokojnie, zadzwoń albo napisz — przejdę z Tobą
                przez warianty i powiem wprost, który wychodzi najkorzystniej przy Twoim budżecie.
                Bez naciskania na decyzję tego samego dnia.
              </p>
            </Prose>
          </div>
          <FactsTable
            title="Finansowanie w skrócie"
            rows={[
              {
                label: "Cena urządzenia",
                value: formatPln(oferta?.priceCents) ?? "sprawdź na stronie oferty",
              },
              {
                label: "Raty 0%",
                value: finansowanie.ratyZeroDostepne ? "do 36 miesięcy, RRSO 0%" : "obecnie niedostępne — wracają okresowo",
              },
              {
                // Wiersz mówi o stanie NA TERAZ, więc musi iść za flagą.
                // Przy włączonych 0% zdanie „Finansowanie teraz: 0,6%"
                // przeczyło wierszowi powyżej.
                label: "Finansowanie teraz",
                value: finansowanie.ratyZeroDostepne
                  ? "raty 0%, do 36 rat"
                  : "0,6% miesięcznie, do 36 rat",
              },
              { label: "Wkład własny", value: "niewymagany" },
              { label: "Inne formy płatności", value: "gotówka, przelew, karta, BLIK" },
              { label: "Gdzie podpisujemy", value: "u Ciebie, po prezentacji" },
              { label: "Obszar", value: "Małopolska — Bochnia, Brzesko, Kraków, Wieliczka, Tarnów i okolice" },
            ]}
            footnote="Warunki finansowania zależą od aktualnej promocji Vorwerk i decyzji instytucji finansującej. Kalkulator służy do orientacyjnego wyliczenia raty."
          />
        </div>
      </Section>

      <Section>
        <Heading as="h2" size="md">
          Jak wygląda zakup na raty
        </Heading>
        <div className="mt-8">
          <StepsRow
            steps={[
              { title: "Prezentacja", text: "Poznajesz urządzenie i decydujesz bez pośpiechu." },
              { title: "Wybór wariantu", text: "Ustalamy liczbę rat i ewentualną wpłatę własną." },
              { title: "Wniosek", text: "Składamy go na miejscu — potrzebny dowód osobisty." },
              { title: "Dostawa", text: "Thermomix jedzie do Ciebie, a ja pomagam przy pierwszym uruchomieniu." },
            ]}
          />
        </div>
        <p className="mt-6 text-sm text-muted">
          Zastanawiasz się, czy w ogóle warto?{" "}
          <Link href="/thermomix/wady-i-zalety" className="font-medium text-brand-700 underline underline-offset-4">
            Zobacz szczerą listę wad i zalet Thermomixa
          </Link>
          .
        </p>
      </Section>

      <FaqSection items={zbudujFaq(finansowanie.ratyZeroDostepne)} title="Raty i płatności — najczęstsze pytania" />

      <LocalBand />
      <CtaBand
        title="Policzmy to razem"
        text="Zadzwoń albo umów prezentację — przejdziemy przez warianty rat i wybierzesz ten, który pasuje do Twojego budżetu."
      />
    </>
  );
}
