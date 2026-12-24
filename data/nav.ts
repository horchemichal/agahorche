/**
 * Primary navigation structure. Kept as data (not hardcoded JSX) so the
 * header/footer/mobile nav all render from one source and stay in sync —
 * and so future CMS-driven nav editing is a drop-in swap.
 */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

/**
 * Main nav. Zachowuje układ ustalony z Agą (Prezentacja TM7 / Cena / Diety
 * Thermomix / Raty 0% / Kontakt), ale od sierpnia 2026 dokłada rozwijane
 * menu „Thermomix”. Powód: podstrony /thermomix/tm6, /thermomix/funkcje,
 * /thermomix/dla-rodziny, /thermomix/dla-mamy, /thermomix/dla-poczatkujacych
 * oraz /jak-kupic-thermomix były osieroconymi adresami — istniały i miały
 * treść, ale nie prowadził do nich ani jeden link z serwisu, więc ani
 * użytkownik, ani robot Google nie miał jak do nich trafić.
 *
 * Liczba pozycji pierwszego poziomu celowo zostaje na sześciu — pasek jest
 * widoczny od 1024 px i przy siedmiu pozycjach zaczynał ściskać logo.
 * Dlatego „O mnie”, „Opinie” i „FAQ” siedzą w rozwijanym „Kontakt”,
 * a „Jak kupić Thermomixa” pod „Ceną”.
 *
 * „Akcesoria” celowo są w DWÓCH miejscach: pod „Ceną” (bo to zakup) i pod
 * „Thermomixem” (bo to część urządzenia, i tam ich szukają — prośba Agi,
 * sierpień 2026). Ten sam adres w dwóch grupach jest w porządku: nawigacja
 * ma prowadzić do treści najkrótszą drogą, a nie odwzorowywać jedno
 * „prawidłowe” drzewo.
 *
 * Dwie zmiany klas, które wyszły przy tej okazji i bez tego kontekstu wyglądają
 * na przypadkowe:
 * — header.tsx: linki paska dostały `whitespace-nowrap` i węższy padding do
 *   1279 px, bo przy sześciu pozycjach etykiety łamały się na dwie linie;
 * — footer.tsx: siatka stopki to teraz sześć kolumn od lg (blok kontaktowy
 *   plus pięć grup linków), bo doszła grupa „Dla kogo”.
 */
export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Thermomix",
    href: "/thermomix",
    children: [
      { label: "Thermomix TM7", href: "/thermomix/tm7" },
      { label: "Thermomix TM6", href: "/thermomix/tm6" },
      { label: "TM7 vs TM6 — porównanie", href: "/thermomix/tm7-vs-tm6" },
      { label: "Funkcje Thermomixa", href: "/thermomix/funkcje" },
      { label: "Wady i zalety", href: "/thermomix/wady-i-zalety" },
      { label: "Czego Thermomix nie zrobi", href: "/thermomix/czego-nie-zrobi" },
      { label: "Opinie o TM7", href: "/thermomix/tm7/opinie" },
      { label: "Co potrafi Thermomix", href: "/thermomix/co-potrafi" },
      { label: "Wymiana na TM7", href: "/thermomix/wymiana" },
      { label: "Akcesoria do TM7", href: "/akcesoria" },
      { label: "Thermomix dla rodziny", href: "/thermomix/dla-rodziny" },
      { label: "Thermomix dla mamy", href: "/thermomix/dla-mamy" },
      { label: "Dla początkujących", href: "/thermomix/dla-poczatkujacych" },
    ],
  },
  {
    label: "Prezentacja TM7",
    href: "/prezentacja",
    children: [
      { label: "Umów prezentację", href: "/prezentacja" },
      { label: "Jak wygląda prezentacja", href: "/prezentacja/jak-wyglada" },
      { label: "Prezentacja u Ciebie w domu", href: "/prezentacja/w-domu" },
      { label: "Gdzie dojeżdżam", href: "/miasta" },
    ],
  },
  {
    label: "Cena",
    href: "/oferta",
    children: [
      { label: "Aktualne promocje Thermomix", href: "/oferta" },
      { label: "Jak kupić Thermomixa", href: "/jak-kupic-thermomix" },
      { label: "Akcesoria", href: "/akcesoria" },
    ],
  },
  // RATY ZARAZ PO CENIE (prośba Agi, 4.09.2026). Wcześniej „Raty 0%" stały
  // za „Aga Club", czyli po treściach dla klientek — a to jest pozycja
  // zakupowa: kto patrzy na cenę, w następnej sekundzie pyta o raty.
  // Wskazuje na /finansowanie — pełna strona „Thermomix na raty 0%” z tym
  // samym kalkulatorem co na stronie głównej (ten sam komponent, ta sama
  // cena z bazy — nie druga kopia wyliczeń) plus FAQ i treść pod frazy
  // „thermomix raty 0”. Kotwica /#kalkulator-rat nie mogła rankować
  // samodzielnie, bo nie jest osobnym adresem.
  { label: "Raty 0%", href: "/finansowanie" },
  {
    label: "Diety Thermomix",
    href: "/diety",
    children: [
      { label: "Keto", href: "/diety/keto" },
      { label: "Wegetariańska", href: "/diety/wegetarianska" },
      { label: "Odchudzająca", href: "/diety/odchudzajaca" },
      { label: "Niski indeks glikemiczny", href: "/diety/niski-ig" },
      { label: "Hashimoto", href: "/diety/hashimoto" },
      { label: "Z zamiennikami", href: "/diety/zamienniki" },
      { label: "Bezglutenowa", href: "/diety/bezglutenowa" },
      { label: "Dla dzieci", href: "/diety/dla-dzieci" },
      { label: "Kobiety karmiące", href: "/diety/kobiety-karmiace" },
      { label: "Rozszerzanie diety niemowląt", href: "/diety/niemowleta" },
    ],
  },
  // AGA CLUB w pasku (4.09.2026). Wcześniej klub istniał tylko jako kafelek
  // w stopce, a jego trzy działające narzędzia — wyszukiwarka przepisów,
  // „Co mam w lodówce?" i poradnik — wisiały w menu diet. Z punktu widzenia
  // klientki to jedna rzecz: to, co dostaje po zakupie. Adresy zostają bez
  // zmian (/przepisy, /poradnik) — są zaindeksowane i nie ma powodu ich
  // przenosić tylko po to, żeby pasowały do pozycji w menu.
  {
    label: "Aga Club",
    href: "/aga-club",
    children: [
      { label: "Co jest w klubie", href: "/aga-club" },
      { label: "Co ugotować dzisiaj?", href: "/przepisy" },
      { label: "Poradnik kuchenny", href: "/poradnik" },
    ],
  },
  {
    label: "Kontakt",
    href: "/kontakt",
    children: [
      { label: "Kontakt", href: "/kontakt" },
      { label: "O mnie", href: "/o-mnie" },
      { label: "Opinie", href: "/opinie" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const FOOTER_NAV: { title: string; items: NavItem[] }[] = [
  {
    title: "Thermomix",
    items: [
      { label: "Thermomix", href: "/thermomix" },
      { label: "TM7", href: "/thermomix/tm7" },
      { label: "TM6", href: "/thermomix/tm6" },
      { label: "TM7 vs TM6", href: "/thermomix/tm7-vs-tm6" },
      { label: "Funkcje", href: "/thermomix/funkcje" },
      { label: "Wady i zalety", href: "/thermomix/wady-i-zalety" },
      { label: "Czego Thermomix nie zrobi", href: "/thermomix/czego-nie-zrobi" },
      { label: "Modele Thermomix", href: "/thermomix/modele" },
      { label: "Lidlomix czy Thermomix", href: "/thermomix/lidlomix-czy-thermomix" },
    ],
  },
  {
    title: "Zakup",
    items: [
      { label: "Promocje Thermomix", href: "/oferta" },
      { label: "Ile kosztuje TM7", href: "/thermomix/tm7/cena" },
      { label: "Jak kupić Thermomixa", href: "/jak-kupic-thermomix" },
      { label: "Odstąpienie od umowy", href: "/thermomix/odstapienie-od-umowy" },
      { label: "Thermomix na prezent", href: "/thermomix/na-prezent" },
      { label: "Gwarancja Thermomix", href: "/thermomix/gwarancja" },
      { label: "Ile czeka się na Thermomixa", href: "/thermomix/ile-sie-czeka" },
      { label: "Czy Thermomix się opłaca", href: "/thermomix/czy-sie-oplaca" },
      { label: "Thermomix na firmę", href: "/thermomix/na-firme" },
      { label: "Czarny Thermomix", href: "/thermomix/czarny" },
      { label: "Biały Thermomix", href: "/thermomix/bialy" },
      { label: "Jak zostać przedstawicielem", href: "/thermomix/jak-zostac-przedstawicielem" },
      { label: "Raty 0%", href: "/finansowanie" },
      { label: "Akcesoria", href: "/akcesoria" },
      { label: "Cookidoo — abonament", href: "/cookidoo" },
      { label: "Używany Thermomix", href: "/thermomix/uzywany" },
      { label: "Thermomix TM7 opinie", href: "/thermomix/tm7/opinie" },
      { label: "Thermomix czy tańszy robot", href: "/thermomix/porownanie" },
      { label: "Jak myć Thermomix", href: "/thermomix/mycie-i-obsluga" },
      { label: "Jadłospis na tydzień", href: "/thermomix/jadlospis-na-tydzien" },
      { label: "Gotowanie na zapas", href: "/thermomix/gotowanie-na-zapas" },
      { label: "Wymiana Thermomixa na TM7", href: "/thermomix/wymiana" },
    ],
  },
  {
    title: "Prezentacja",
    items: [
      { label: "Umów prezentację", href: "/prezentacja" },
      { label: "Jak wygląda prezentacja", href: "/prezentacja/jak-wyglada" },
      { label: "Prezentacja w domu", href: "/prezentacja/w-domu" },
      { label: "Gdzie pracuje Aga", href: "/miasta" },
    ],
  },
  {
    title: "Dla kogo",
    items: [
      { label: "Dla rodziny", href: "/thermomix/dla-rodziny" },
      { label: "Dla mamy", href: "/thermomix/dla-mamy" },
      { label: "Dla początkujących", href: "/thermomix/dla-poczatkujacych" },
      { label: "Diety", href: "/diety" },
      { label: "Aga Club", href: "/aga-club" },
    ],
  },
  {
    title: "Informacje",
    items: [
      { label: "O mnie", href: "/o-mnie" },
      { label: "Opinie", href: "/opinie" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Poradnik kuchenny", href: "/poradnik" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
];

/** Huby wojewodzkie w stopce (21.10.2026): kazda strona serwisu linkuje do 16
 * hubow, a huby do wszystkich miast — sciezka dla ~500 stron, ktore Google
 * zna, ale jeszcze nie zindeksowal. */
export const FOOTER_WOJEWODZTWA: NavItem[] = [
  { label: "Dolnośląskie", href: "/thermomix/dolnoslaskie" },
  { label: "Kujawsko-pomorskie", href: "/thermomix/kujawsko-pomorskie" },
  { label: "Lubelskie", href: "/thermomix/lubelskie" },
  { label: "Lubuskie", href: "/thermomix/lubuskie" },
  { label: "Łódzkie", href: "/thermomix/lodzkie" },
  { label: "Małopolskie", href: "/thermomix/malopolskie" },
  { label: "Mazowieckie", href: "/thermomix/mazowieckie" },
  { label: "Opolskie", href: "/thermomix/opolskie" },
  { label: "Podkarpackie", href: "/thermomix/podkarpackie" },
  { label: "Podlaskie", href: "/thermomix/podlaskie" },
  { label: "Pomorskie", href: "/thermomix/pomorskie" },
  { label: "Śląskie", href: "/thermomix/slaskie" },
  { label: "Świętokrzyskie", href: "/thermomix/swietokrzyskie" },
  { label: "Warmińsko-mazurskie", href: "/thermomix/warminsko-mazurskie" },
  { label: "Wielkopolskie", href: "/thermomix/wielkopolskie" },
  { label: "Zachodniopomorskie", href: "/thermomix/zachodniopomorskie" },
];
