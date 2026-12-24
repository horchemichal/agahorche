/**
 * Zdjęcia wpisów bloga (24.12.2026, prośba Michała). Kolumna okładki w bazie
 * przyjmuje tylko id z biblioteki mediów, a te zdjęcia leżą w /public, więc
 * przypisanie jest w kodzie. Alt mówi, co naprawdę widać: nie mamy zdjęć zup,
 * więc żadne zdjęcie nie udaje zupy. Bez grafik z ceną.
 */
export interface ZdjecieWpisu {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const Z = {
  napoj: { src: "/zdjecia/prezentacja-thermomix-1.webp", alt: "Dzbanek żółtego napoju obok Thermomixa TM7 z włączonym ekranem", width: 1200, height: 1600 },
  danie: { src: "/zdjecia/prezentacja-thermomix-2.webp", alt: "Obiad na talerzu: danie w pomidorowym sosie z natką i domowy paluch chlebowy", width: 1500, height: 2000 },
  paluchy: { src: "/zdjecia/prezentacja-thermomix-3.webp", alt: "Domowe paluchy chlebowe z czarnuszką, w tle Thermomix TM7", width: 1500, height: 2000 },
  obiad: { src: "/zdjecia/prezentacja-thermomix-4.webp", alt: "Obiad dla trzech osób na stole obok Thermomixa TM7", width: 1204, height: 1606 },
  chalka: { src: "/zdjecia/prezentacja-thermomix-5.webp", alt: "Zaplecione ciasto drożdżowe z kruszonką na blasze, przed pieczeniem", width: 1500, height: 2000 },
  bulki: { src: "/zdjecia/prezentacja-thermomix-6.webp", alt: "Domowe bułki na blasze obok Thermomixa TM7", width: 1500, height: 2000 },
  sloiki: { src: "/zdjecia/prezentacja-thermomix-7.webp", alt: "Słoiki z domowym bulionem warzywnym, przyprawą do zup i dżemem borówkowym na tle Thermomixa TM7", width: 1137, height: 2000 },
  opieka: { src: "/zdjecia/opieka-po-zakupie.webp", alt: "Aga Horche z Thermomixem TM7 — opieka po zakupie: wsparcie, inspiracje, pomoc", width: 900, height: 864 },
  modele: { src: "/zdjecia/thermomix-tm7-vs-tm6.webp", alt: "Dwa modele obok siebie: czarny Thermomix TM7 i biały Thermomix TM6", width: 1600, height: 1200 },
  varoma: { src: "/zdjecia/thermomix-tm7-varoma.webp", alt: "Thermomix TM7 z przystawką Varoma do gotowania na parze", width: 1600, height: 1546 },
  plany: { src: "/zdjecia/plany-zywieniowe.webp", alt: "Plany żywieniowe na Thermomix: grafika z listą diet i miską sałatki", width: 1536, height: 1024 },
  dziecko: { src: "/media/gotuj-z-dzieckiem-3-f0d591ef.webp", alt: "Aga Horche z dzieckiem i Thermomixem TM7 — gotuj z dzieckiem", width: 1000, height: 1000 },
  aga: { src: "/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp", alt: "Aga Horche, przedstawiciel Thermomix, z urządzeniem TM7", width: 1200, height: 1200 },
} satisfies Record<string, ZdjecieWpisu>;

const WPISY: Record<string, ZdjecieWpisu> = {
  "postanowienia-noworoczne-gotowanie-w-domu": Z.danie,
  "termomix-czy-thermomix": Z.varoma,
  "nowy-thermomix-pierwsze-kroki": Z.napoj,
  "zupa-ogorkowa-thermomix": Z.sloiki,
  "zupa-pomidorowa-thermomix": Z.paluchy,
  "zupa-gulaszowa-thermomix": Z.paluchy,
  "zupa-cebulowa-thermomix": Z.paluchy,
  "krem-z-warzyw-thermomix": Z.paluchy,
  "kapusniak-thermomix": Z.sloiki,
  "rosol-thermomix": Z.sloiki,
  "dieta-pudelkowa-czy-gotowanie-w-domu": Z.obiad,
  "co-na-obiad-pomysly-na-dwa-tygodnie": Z.obiad,
  "meal-prep-jak-zaczac": Z.sloiki,
  "dieta-thermomix-jak-zaczac": Z.plany,
  "jadlospis-wegetarianski-jak-ulozyc": Z.plany,
  "jadlospis-bezglutenowy-od-czego-zaczac": Z.plany,
  "thermomix-tm5-czy-warto": Z.modele,
  "najnowszy-thermomix-tm7": Z.varoma,
  "obiad-z-varomy": Z.varoma,
  "faworki-paczki-thermomix": Z.chalka,
  "ciasto-drozdzowe-thermomix": Z.chalka,
  "szybkie-ciasta-thermomix": Z.aga,
  "chleb-thermomix-dla-poczatkujacych": Z.bulki,
  "thermomix-dla-dzieci": Z.dziecko,
  "thermomix-media-expert-allegro": Z.aga,
};

const KATEGORIE: Record<string, ZdjecieWpisu> = {
  gotowanie: Z.obiad,
  przepisy: Z.obiad,
  "dla-rodzin": Z.dziecko,
  "dla-mam": Z.dziecko,
  "dla-poczatkujacych": Z.napoj,
  tm7: Z.varoma,
  tm6: Z.modele,
  thermomix: Z.modele,
};

/** Nowy wpis bez przypisania dostaje zdjęcie kategorii, a w ostateczności zdjęcie Agi. */
export function zdjecieWpisu(slug: string, category: string): ZdjecieWpisu {
  if (WPISY[slug]) return WPISY[slug];
  if (slug.startsWith("serwis-thermomix-")) return Z.opieka;
  return KATEGORIE[category] ?? Z.aga;
}
