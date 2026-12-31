import type { CityContent } from "../city-content";
import { faqWspolne, highlightyStandardowe, sekcjaTm7 } from "./wspolne";

/**
 * LIMANOWA — jedyne miasto w tym zestawie z produktami mlecznymi noszącymi
 * jego nazwę na ministerialnej Liście Produktów Tradycyjnych (śmietana
 * z Limanowej, zsiadłe mleko z Limanowej). To realny, sprawdzalny wyróżnik,
 * więc sekcja kulinarna ma tu mocne pokrycie.
 *
 * UWAGA administracyjna: Limanowa to gmina MIEJSKA (8 osiedli), a wokół
 * niej istnieje osobna gmina WIEJSKA Limanowa z siedzibą w tym samym
 * mieście i 23 sołectwami. Obsługuję obie i tekst mówi o tym wprost,
 * bo mieszanie tych dwóch bytów jest tu najczęstszym błędem.
 *
 * Pozostałe fakty użyte w tekście:
 * — położenie w kotlinie, u zbiegu potoków, w Beskidzie Wyspowym,
 * — zabudowa rozproszona po stokach, drobne gospodarstwa,
 * — bundz i mleko od krów rasy polskiej czerwonej na Liście Produktów
 *   Tradycyjnych, miód spadziowy z Beskidu Wyspowego ze statusem ChNP,
 *   suska sechlońska ze statusem ChOG (gminy Laskowa, Iwkowa, Łososina
 *   Dolna, Żegocina — czyli okolica, nie samo miasto; tekst tego nie myli),
 * — Bazylika Matki Boskiej Bolesnej i krzyż na Miejskiej Górze.
 */
export const LIMANOWA: CityContent = {
  slug: "limanowa",
    zaktualizowano: "2026-12-31",
  h1: "Thermomix Limanowa – prezentacja u Ciebie w domu",
  seoTitle: "Przedstawiciel Thermomix Limanowa — prezentacja i cena",
  seoDescription:
    "Thermomix w Limanowej: bezpłatna prezentacja TM7 u Ciebie w domu, bez dopłaty za dojazd. Aktualna cena, raty 0%, pomoc po zakupie. Aga, tel. 517 185 691.",
  ogTitle: "Thermomix Limanowa — przyjeżdżam do Ciebie, prezentacja bezpłatna",
  ogDescription:
    "Gotujemy razem w Twojej kuchni w Limanowej lub okolicy. Bez dopłat za dojazd, bez zobowiązania. Ratę liczymy na miejscu.",

  lead:
    "Do Limanowej dojeżdżam bez dopłaty za dojazd — do miasta i do sołectw gminy wiejskiej wokół niego. Przywożę Thermomix TM7, gotujemy razem u Ciebie w kuchni i spokojnie liczymy, ile to naprawdę kosztuje. Prezentacja jest bezpłatna i do niczego nie zobowiązuje.",

  highlights: highlightyStandardowe("Limanowa i okolica, bez dopłat"),

  heroPhoto: {
    src: "/zdjecia/prezentacja-thermomix-4.webp",
    alt: "Obiad przygotowany podczas prezentacji Thermomixa TM7 — potrawka i domowe pieczywo",
    caption: "Na spotkaniu powstaje pełny obiad, a nie próbka — to jedyny sensowny test.",
  },

  sections: [
    {
      id: "prezentacja",
      heading: "Thermomix w Limanowej – jak wygląda prezentacja?",
      paragraphs: [
        "Z Bochni do Limanowej jest około 30 km i przywożę wszystko: Thermomix TM7, produkty, a w razie potrzeby naczynia. Wystarczy kawałek wolnego blatu i gniazdko — w centrum, na osiedlu Pod Łysą Górą albo w sołectwie gminy wiejskiej.",
        "Gotujemy obiad i coś słodkiego, najlepiej z Twoich produktów: nabiału, śliwek czy jabłek z sadu. Cenę, promocję miesiąca i ratę omawiamy na końcu, bez decyzji na miejscu. Prezentacja jest bezpłatna.",
      ],
      links: [{ href: "/prezentacja/jak-wyglada", label: "Prezentacja krok po kroku" }],
      photo: {
        src: "/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp",
        alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
        caption: "Dojazd do Limanowej i sołectw gminy jest bez dopłat.",
      },
    },
    {
      id: "na-zywo",
      heading: "Nabiał, sady i kuchnia, która robi wszystko od zera",
      paragraphs: [
        "Na ministerialnej Liście Produktów Tradycyjnych figurują produkty noszące nazwę tego miasta — śmietana z Limanowej i zsiadłe mleko z Limanowej. To nie jest hasło z folderu, tylko ślad po czymś, co tu naprawdę istniało i częściowo istnieje dalej: po gospodarstwach z krowami i po kuchni, która nie kupowała wszystkiego w sklepie.",
        "W takiej kuchni Thermomix jest przydatny w bardzo konkretny sposób, dużo mniej efektowny niż smoothie na pokazie. Robi masło i pasty z tego, co jest pod ręką, zagniata ciasto bez ubrudzenia rąk, gotuje kaszę i mleczne zupy bez przypalania — czyli obsługuje dokładnie tę półkę potraw, którą robi się od zera i której nikt nie zamawia z dowozem.",
        "Druga rzecz to sady. W powiecie limanowskim śliwki i jabłka są realnym plonem, nie ozdobą działki, a suszenie i przetwarzanie owoców ma tu udokumentowaną, sięgającą XIX wieku tradycję. Powidła i musy to praca polegająca na pilnowaniu — i to jest ta część, którą urządzenie przejmuje w całości.",
      ],
    },
    {
      id: "jak-umowic",
      heading: "Jak umówić prezentację w Limanowej?",
      paragraphs: [
        "Najprościej telefonicznie albo SMS-em: 517 185 691. Formularz na dole strony też działa — oddzwonię o podanej porze.",
        "Podaj miasto albo sołectwo i przysiółek. Zabudowa gminy ciągnie się po stokach i wzdłuż potoków, więc Męcina, Pisarzowa i osiedle w centrum to trzy różne dojazdy — trasę układam z wyprzedzeniem.",
      ],
      links: [
        { href: "/prezentacja", label: "Umów prezentację przez formularz" },
        { href: "/kontakt", label: "Kontakt" },
      ],
    },
    {
      ...sekcjaTm7(),
      heading: "Thermomix TM7 — co pokażę w Limanowej",
      photo: {
        src: "/zdjecia/thermomix-tm7-varoma.webp",
        alt: "Thermomix TM7 z nałożoną Varomą i odchylonym ekranem dotykowym",
        caption: "TM7 bez pokrywki — dobry test na powidła ze śliwek z sadu.",
      },
      paragraphs: [
        "TM7 ma duży ekran dotykowy, izolowane naczynie, większą Varomę i gotowanie bez pokrywki. Tam, gdzie jesienią są śliwki i jabłka z sadu, najlepiej sprawdzić go na powidłach albo musie: temperatura i mieszanie są ustawione, a bez pokrywki łatwiej odparować nadmiar soku.",
      ],
      links: [
        { href: "/thermomix/tm7", label: "Wszystko o Thermomix TM7" },
        { href: "/thermomix/tm7-vs-tm6", label: "Porównanie TM7 i TM6" },
      ],
    },
    {
      id: "cena",
      heading: "Ile kosztuje Thermomix TM7 w Limanowej?",
      paragraphs: [
        "Tyle samo co w Nowym Sączu czy w Bochni — cenę ustala Vorwerk dla całej Polski. Dojazd do Limanowej i sołectw gminy wiejskiej jest bezpłatny, a aktualna kwota i promocja miesiąca są w sekcji z ofertą powyżej.",
      ],
      links: [
        { href: "/oferta", label: "Aktualna cena i promocje" },
      ],
    },
    {
      id: "raty",
      heading: "Thermomix na raty w Limanowej — jak to policzyć",
      paragraphs: [
        "Finansowanie ratalne jest dostępne, okresowo z RRSO 0%. Miesięczną kwotę sprawdzisz w kalkulatorze poniżej; to wynik orientacyjny, a dokładne warunki z danego miesiąca, zależne od instytucji finansującej, przeliczymy przy stole w Limanowej.",
      ],
      links: [
        { href: "/finansowanie", label: "Więcej o ratach 0%" },
      ],
    },
    {
      id: "rodzina",
      heading: "Thermomix dla rodziny z Limanowej",
      paragraphs: [
        "Powiat limanowski od pokoleń wysyła ludzi do pracy poza dom — do Nowego Sącza, do Krakowa, za granicę. W praktyce oznacza to sporo domów, w których jedna osoba prowadzi kuchnię dla wszystkich, a druga bywa w domu tylko w weekendy. Gotowanie spada wtedy na jedną parę rąk i to jest realny ciężar, a nie kwestia wygody.",
        "Thermomix zmienia w tym tyle, że obiad przestaje wymagać obecności przy garnku. Można go nastawić i pójść zająć się dzieckiem albo gospodarstwem; można ugotować większą porcję i mieć spokój na dwa dni. Urządzenie gotuje i miksuje w jednym naczyniu, więc znika też część zmywania.",
        "Przy małym dziecku pomaga Varoma: jego porcja na parze gotuje się piętro nad obiadem dla reszty domu.",
      ],
      links: [
        { href: "/thermomix/dla-rodziny", label: "Thermomix dla rodziny" },
        { href: "/thermomix/dla-mamy", label: "Thermomix dla mamy" },
      ],
      photo: {
        src: "/media/gotuj-z-dzieckiem-1-be78fd1c.webp",
        alt: "Aga Horche z synem i Thermomixem TM7 — napis „gotuj z dzieckiem i dla dziecka”",
        caption: "Jedna para rąk, dwa posiłki naraz.",
      },
    },
    {
      id: "co-ugotujesz",
      heading: "Co możesz ugotować?",
      paragraphs: [
        "Poza przetworami z sadu: zupy, sosy, ciasta, kasze i mleczne zupy bez przypalania, pasty oraz posiłki dla małego dziecka — z przepisami krok po kroku w Cookidoo. Gotowe 7-dniowe jadłospisy z listami zakupów są na stronie z dietami.",
      ],
      links: [
        { href: "/diety", label: "7-dniowe jadłospisy z listami zakupów (PDF)" },
        { href: "/thermomix/funkcje", label: "Pełna lista funkcji" },
      ],
    },
    {
      id: "tradycyjne-gotowanie",
      heading: "Czy to zastąpi normalne gotowanie?",
      paragraphs: [
        "Nie. Placki czy przysmażone mięso nadal szybciej zrobisz na patelni. Thermomix przejmuje to, co w kuchni z własnym nabiałem i owocami zabiera najwięcej czasu: mieszanie, ucieranie i pilnowanie, żeby nic nie przywarło.",
      ],
      links: [
        { href: "/thermomix/wady-i-zalety", label: "Wady i zalety Thermomixa — bez lukru" },
      ],
    },
  ],

  culinary: {
    heading: "Limanowszczyzna i to, co się tu je",
    paragraphs: [
      "Trudno o lepszy dowód na to, że region ma własną kuchnię, niż produkty noszące jego nazwę w oficjalnym rejestrze. Śmietana z Limanowej i zsiadłe mleko z Limanowej są na ministerialnej Liście Produktów Tradycyjnych; w powiecie są też bundz, czyli ser z mleka owczego opisywany już w XIX wieku, i mleko od krów rasy polskiej czerwonej. Miód spadziowy z Beskidu Wyspowego ma unijną Chronioną Nazwę Pochodzenia.",
      "Osobny rozdział to owoce. Suska sechlońska — śliwka suszona w dymie — ma unijne Chronione Oznaczenie Geograficzne i pochodzi z gmin sąsiadujących z Limanową: Laskowej, Iwkowej, Łososiny Dolnej i Żegociny. Nie jest to więc produkt samego miasta, ale to ta sama okolica i ta sama tradycja sadownicza.",
      "Wszystkie te rzeczy łączy sposób powstawania: długo, powoli i pod nadzorem. Thermomix nie zrobi bundzu ani suszarni, ale zdejmuje z domowej kuchni tę część pracy, przez którą powidła zajmują całą sobotę — stanie nad garnkiem i mieszanie, żeby nie przywarło. Jeśli chcesz, na prezentacji ugotujemy coś z tej półki zamiast standardowego zestawu.",
    ],
  },

  districtsHeading: "Gdzie w Limanowej i okolicy dojeżdżam?",
  districtsParagraphs: [
    "Do miasta i do sołectw gminy wiejskiej Limanowa, która otacza je ze wszystkich stron. Za dojazd nie doliczam ani złotówki — bez różnicy, czy mieszkasz na Sowlinach, czy w Pisarzowej.",
    "Limanowa to formalnie dwie gminy: miasto i osobna gmina wiejska z siedzibą w tym samym mieście. Dla umówienia spotkania nie ma to żadnego znaczenia; podaję to tylko dlatego, że lista poniżej łączy osiedla miasta z sołectwami wokół niego.",
  ],
  districts: [
    "Centrum",
    "Osiedle Grunwaldzkie",
    "Osiedle Dworskie",
    "Sowliny",
    "Osiedle Łososińskie",
    "Osiedle im. Tadeusza Kościuszki",
    "Pod Łysą Górą",
    "Osiedle Słoneczne",
    "Męcina",
    "Pisarzowa",
    "Mordarka",
    "Stara Wieś",
    "Siekierczyna",
    "Łososina Górna",
    "Młynne",
    "Kanina",
    "Rupniów",
    "Pasierbiec",
    "Nowe Rybie",
    "Stare Rybie",
    "Kłodne",
    "Wysokie",
  ],

  nearbyHeading: "Beskid Wyspowy i okolica",
  nearbyParagraphs: [
    "Poza gminą dojeżdżam w stronę Tymbarku, Dobrej i Laskowej, na północ ku Żegocinie i Łapanowowi, a na południe w kierunku Nowego Sącza. Przy dalszych trasach umawiam kilka spotkań w jednym rejonie tego samego dnia — dlatego czasem zaproponuję termin nieco późniejszy, ale za to pewny.",
  ],
  nearbyTowns: [
    "Tymbark",
    "Dobra",
    "Laskowa",
    "Słopnice",
    "Jodłownik",
    "Żegocina",
    "Łapanów",
    "Mszana Dolna",
    "Łukowica",
    "Nowy Sącz",
    "Bochnia",
  ],

  about: {
    heading: "Kto poprowadzi Twoją prezentację",
    paragraphs: [
      "Do Limanowej przyjeżdżam sama: Aga Horche, oficjalna przedstawicielka Thermomix®. Zakup jest legalny, z gwarancją producenta i bieżącą promocją, a po zakupie dzwonisz pod ten sam numer — przy pierwszym uruchomieniu, koncie Cookidoo czy zgłoszeniu serwisowym.",
    ],
    bullets: [
      "dojazd do Limanowej i wszystkich sołectw gminy wiejskiej bez dopłat",
      "7-dniowe jadłospisy z listami zakupów dla klientek i klientów",
    ],
    photo: {
      src: "/media/aga-przedstawiciel-thermomix-e08f7154.webp",
      alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
      caption: "Aga Horche — oficjalna przedstawicielka Thermomix® w Małopolsce.",
    },
  },

  faq: [
    {
      question: "Czy przyjeżdżasz do Limanowej bez dodatkowej opłaty?",
      answer:
        "Tak. Dojazd do miasta i do sołectw gminy wiejskiej Limanowa jest bezpłatny, tak samo jak sama prezentacja.",
    },
    ...faqWspolne("w Limanowej"),
    {
      question: "Czy dojeżdżasz do sołectw, na przykład do Męciny albo Pisarzowej?",
      answer:
        "Tak, do całej gminy wiejskiej wokół miasta. Przy umawianiu podaj miejscowość i w miarę możliwości przysiółek — zabudowa ciągnie się tu po stokach, więc trasę układam z wyprzedzeniem.",
    },
    {
      question: "Czy Thermomix nadaje się do przetworów ze śliwek i jabłek?",
      answer:
        "Tak i w tej okolicy to jedno z najczęstszych zastosowań. Powidła, musy i przeciery robią się z ustawioną temperaturą i czasem, z mieszaniem, które nie pozwala przywrzeć do dna — czyli bez tej części, przez którą przetwory zajmują cały dzień.",
    },
    {
      question: "Czy zrobi też rzeczy z nabiału?",
      answer:
        "Tak — masło, pasty, twarożki, mleczne zupy i kasze bez przypalania. Jeśli zależy Ci akurat na czymś takim, powiedz przy umawianiu, a ugotujemy to zamiast standardowego zestawu.",
    },
  ],

  geo: { lat: 49.7059, lng: 20.4223 },
};
