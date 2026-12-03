import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { DIET_CATEGORIES } from "@/data/diets/categories";
import { Photo } from "@/components/marketing/content-blocks";

/**
 * Krótka zajawka planów żywieniowych pod kalkulatorem rat na stronach
 * lokalnych (28.11.2026, prośba Agi). Lista bierze się z DIET_CATEGORIES,
 * więc nowa dieta pojawia się tu sama.
 */
export function DietyZajawka({ grafika }: { grafika?: boolean } = {}) {
  if (grafika) return <DietyGrafika />;
  return (
    <Section className="!py-8">
      <div className="text-center">
        <Heading as="h2" size="md" align="center">
          Chcesz zmienić swoje nawyki żywieniowe?
        </Heading>
        <p className="mx-auto mt-3 max-w-xl text-muted">Mam tu dla Ciebie plany żywieniowe:</p>
        <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
          {DIET_CATEGORIES.map((dieta) => (
            <li key={dieta.slug}>
              <Link
                href={`/diety/${dieta.slug}`}
                className="inline-flex items-center rounded-full border border-border bg-neutral-0 px-3.5 py-1.5 text-sm font-medium text-neutral-900 transition-colors hover:border-brand-500 hover:text-brand-700"
              >
                {dieta.shortName}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <Link href="/diety" className="font-medium text-brand-700 underline underline-offset-4">
            Zobacz wszystkie plany żywieniowe
          </Link>
        </p>
      </div>
    </Section>
  );
}

/**
 * 4.12.2026 (prośba Michała, pilotaż Tarnów): zamiast listy diet grafika
 * „Plany żywieniowe” (public/zdjecia/plany-zywieniowe.webp, 1536 × 1024).
 * Każda „pigułka” na grafice jest klikalna — nad nią leży przezroczysty link
 * do strony diety (położenie w % wymierzone z pliku), więc linki wewnętrzne
 * z listy zostają, a czytniki ekranu i Google widzą nazwę diety.
 * Diety, których nie ma na grafice, pokazujemy pod nią jak dotąd.
 * Przy nowej grafice trzeba przemierzyć NA_GRAFICE.
 */
const NA_GRAFICE: { slug: string; x: number; y: number; w: number; h: number }[] = [
  { slug: "keto", x: 106, y: 443, w: 287, h: 88 },
  { slug: "wegetarianska", x: 451, y: 443, w: 313, h: 88 },
  { slug: "odchudzajaca", x: 71, y: 565, w: 433, h: 89 },
  { slug: "niski-ig", x: 537, y: 564, w: 305, h: 90 },
  { slug: "hashimoto", x: 71, y: 687, w: 367, h: 89 },
  { slug: "bezglutenowa", x: 475, y: 687, w: 443, h: 89 },
  { slug: "dla-dzieci", x: 66, y: 811, w: 351, h: 98 },
  { slug: "kobiety-karmiace", x: 456, y: 811, w: 490, h: 98 },
];
const GRAFIKA_W = 1536;
const GRAFIKA_H = 1024;
const proc = (v: number, z: number) => `${((v / z) * 100).toFixed(3)}%`;

function DietyGrafika() {
  const nazwy = new Map(DIET_CATEGORIES.map((d) => [d.slug, d.shortName]));
  const naGrafice = NA_GRAFICE.filter((p) => nazwy.has(p.slug));
  const reszta = DIET_CATEGORIES.filter((d) => !NA_GRAFICE.some((p) => p.slug === d.slug));
  return (
    <Section className="!py-8">
      <div className="text-center">
        <Heading as="h2" size="md" align="center">
          Chcesz zmienić swoje nawyki żywieniowe?
        </Heading>
        <div className="relative mx-auto mt-5 w-full max-w-3xl">
          <Photo
            src="/zdjecia/plany-zywieniowe.webp"
            alt="Plany żywieniowe: keto, vege, odchudzająca, niski IG, Hashimoto, bezglutenowa, dla dzieci, dla kobiet karmiących"
            imgClassName="rounded-xl"
          />
          <ul>
            {naGrafice.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/diety/${p.slug}`}
                  className="absolute rounded-full transition-shadow hover:ring-2 hover:ring-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                  style={{
                    left: proc(p.x, GRAFIKA_W),
                    top: proc(p.y, GRAFIKA_H),
                    width: proc(p.w, GRAFIKA_W),
                    height: proc(p.h, GRAFIKA_H),
                  }}
                >
                  <span className="sr-only">Plan żywieniowy: {nazwy.get(p.slug)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {reszta.length > 0 ? (
          <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
            {reszta.map((dieta) => (
              <li key={dieta.slug}>
                <Link
                  href={`/diety/${dieta.slug}`}
                  className="inline-flex items-center rounded-full border border-border bg-neutral-0 px-3.5 py-1.5 text-sm font-medium text-neutral-900 transition-colors hover:border-brand-500 hover:text-brand-700"
                >
                  {dieta.shortName}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-5 text-sm">
          <Link href="/diety" className="font-medium text-brand-700 underline underline-offset-4">
            Zobacz wszystkie plany żywieniowe
          </Link>
        </p>
      </div>
    </Section>
  );
}
