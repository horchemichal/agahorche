import type { Testimonial } from "@/types/testimonial";
import { KopiaGrupy } from "@/components/marketing/kopia-grupy";

const MARQUEE_CSS = `
/* 28.11.2026: animacja rusza dopiero, gdy druga kopia rzędu jest gotowa
   (data-gotowe ustawia KopiaGrupy). Bez tego — np. gdy skrypt strony jeszcze
   się nie wczytał — rząd przesuwał się na pustą kopię i w miejscu opinii
   była biała dziura. Do tego czasu rząd stoi i da się go przewinąć palcem. */
.tmx-marquee { overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; }
.tmx-marquee::-webkit-scrollbar { display: none; }
/* 3.12.2026: rząd zostaje przewijalny także w trakcie animacji, a przy dotyku
   animacja ustępuje zwykłemu przewijaniu palcem (data-reka — patrz KopiaGrupy). */
.tmx-marquee__track[data-reka] { animation: none !important; }
.tmx-marquee__track { display: flex; gap: 1.25rem; width: max-content; align-items: flex-start; }
.tmx-marquee__track[data-gotowe] { animation: tmx-scroll 60s linear infinite; }
.tmx-kompakt .tmx-marquee__track, .tmx-kompakt .tmx-marquee__group { gap: 0.75rem; }
.tmx-kompakt figure { width: 230px; padding: 0.9rem; }
.tmx-kompakt blockquote { margin-top: 0.5rem; font-size: 0.8125rem; display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
.tmx-kompakt figcaption { margin-top: 0.6rem; }
.tmx-marquee__group { display: flex; gap: 1.25rem; }
.tmx-marquee[data-dir="rev"] .tmx-marquee__track { animation-direction: reverse; }
/* Pauza po najechaniu tylko tam, gdzie jest myszka — na telefonie „hover”
   zostawał po dotknięciu i pasek stał w miejscu. */
@media (hover: hover) {
  .tmx-marquee:hover .tmx-marquee__track { animation-play-state: paused; }
}
.tmx-marquee:focus-within .tmx-marquee__track { animation-play-state: paused; }
@keyframes tmx-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-50% - 0.625rem)); }
}
.tmx-kompakt .tmx-marquee__track[data-gotowe] { animation-name: tmx-scroll-k; }
@keyframes tmx-scroll-k {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-50% - 0.375rem)); }
}
@media (prefers-reduced-motion: reduce) {
  .tmx-marquee { overflow-x: auto; }
  .tmx-marquee__track[data-gotowe] { animation: none; }
}
`;

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-brand-600" aria-label={`Ocena: ${rating} na 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"
          />
        </svg>
      ))}
    </div>
  );
}

function QuoteCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex w-[260px] shrink-0 flex-col rounded-xl border border-border bg-neutral-0 p-5 md:w-[300px]">
      {t.ratingOutOf5 ? <StarRating rating={t.ratingOutOf5} /> : null}
      <blockquote className="mt-3 text-sm leading-relaxed text-neutral-700">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
          {initials(t.authorName)}
        </span>
        <span className="text-sm font-medium text-neutral-900">
          {t.authorName}
          {t.authorCityLabel ? `, ${t.authorCityLabel}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * 3.12.2026 — PILOTAŻ (na razie tylko strona Tarnowa): karta opinii jako
 * obrazek WebP zamiast tekstu. Wygląd i rozmiar bez zmian (230 × 201 px,
 * plik 3x, żeby tekst był ostry na telefonie). Po co: 12 opinii to ten sam
 * tekst na ~1000 stron miast — jako obrazki nie liczą się do treści strony.
 * Pliki leżą w public/opinie-karty/<id>.webp i są zrzutem TEJ SAMEJ karty
 * z tych samych danych (data/testimonials.ts) — słowa opinii nie są
 * zmieniane. Opinia bez pliku (np. nowo dopisana) pokazuje się jak dotąd,
 * tekstem. Na stronie głównej i na /opinie opinie zostają tekstem.
 */
const KARTY_OBRAZKI = new Set([
  "natalia-wojtowicz",
  "sylwia-slaweta",
  "marcin-pinkowski",
  "justyna-2",
  "natalia",
  "agnieszka",
  "anna-guzik",
  "adriana-wolak",
  "natalia-dobranowska",
  "bellcia-xxx",
  "justyna-r",
  "paulina-szwider",
]);
const KARTA_W = 230;
const KARTA_H = 201;

function QuoteCardObrazek({ t }: { t: Testimonial }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/opinie-karty/${t.id}.webp`}
      alt={`Opinia: ${t.authorName}${t.ratingOutOf5 ? `, ocena ${t.ratingOutOf5} na 5` : ""}`}
      width={KARTA_W}
      height={KARTA_H}
      loading="lazy"
      decoding="async"
      className="block max-w-none shrink-0"
      style={{ width: KARTA_W, height: KARTA_H }}
    />
  );
}

function fillRow(row: Testimonial[]): Testimonial[] {
  const out: Testimonial[] = [];
  while (out.length < 6) out.push(...row);
  return out;
}

export function TestimonialsMarquee({
  items,
  kompakt,
  obrazki,
}: {
  items: Testimonial[];
  kompakt?: boolean;
  /** Karty jako obrazki WebP (tylko z `kompakt`) — patrz KARTY_OBRAZKI. */
  obrazki?: boolean;
}) {
  if (items.length === 0) return null;

  if (items.length < 4) {
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((t) => (
          <QuoteCard key={t.id} t={t} />
        ))}
      </div>
    );
  }

  const mid = Math.ceil(items.length / 2);
  const rows = [items.slice(0, mid), items.slice(mid)].filter((row) => row.length > 0);

  return (
    <div className={kompakt ? "tmx-kompakt space-y-3" : "space-y-5"}>
      <style>{MARQUEE_CSS}</style>
      {rows.map((row, rowIndex) => {
        const group = fillRow(row);
        return (
          <div
            key={rowIndex}
            className="tmx-marquee"
            data-dir={rowIndex % 2 === 1 ? "rev" : "fwd"}
          >
            <div className="tmx-marquee__track">
              <div className="tmx-marquee__group">
                {group.map((t, i) =>
                  obrazki && kompakt && KARTY_OBRAZKI.has(t.id) ? (
                    <QuoteCardObrazek key={`a-${t.id}-${i}`} t={t} />
                  ) : (
                    <QuoteCard key={`a-${t.id}-${i}`} t={t} />
                  ),
                )}
              </div>
              <KopiaGrupy className="tmx-marquee__group" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
