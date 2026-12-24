import type { CityContent } from "../city-content";
import { highlightyStandardowe, sekcjaTm7 } from "./wspolne";

/**
 * GDÓW — UWAGA: to WIEŚ i gmina WIEJSKA, nie miasto. W całym tekście nie
 * pada słowo „miasto” w odniesieniu do Gdowa i nie ma tu „osiedli”; są
 * sołectwa i przysiółki. To najczęstszy błąd przy pisaniu o tej gminie
 * i najłatwiejszy sposób, żeby stracić wiarygodność u kogoś stąd.
 *
 * Charakter: najludniejsza gmina wiejska powiatu wielickiego, rolnicza
 * (użytki rolne to zdecydowana większość powierzchni, gleby dobre),
 * praktycznie bez przemysłu, za to z bardzo silnym komponentem dojazdowym —
 * do Wieliczki, Krakowa, Niepołomic i Bochni. Tekst jest zbudowany wokół
 * tego połączenia: gospodarstwo albo ogród przy domu plus praca gdzie
 * indziej.
 *
 * Fakty użyte w tekście:
 * — 29 sołectw, skrzyżowanie dróg wojewódzkich 966 i 967 w centrum,
 * — Niegowić jako pierwsza parafia księdza Karola Wojtyły (1948–1949),
 * — kopiec upamiętniający bitwę pod Gdowem z 1846 r.,
 * — Dom Tadeusza Kantora w Hucisku — jedyny zrealizowany projekt
 *   architektoniczny artysty.
 * Sekcji kulinarnej NIE ma: żaden produkt z gminy nie figuruje na Liście
 * Produktów Tradycyjnych, więc „kuchnia gdowska” byłaby wymyślona.
 */
export const GDOW: CityContent = {
  slug: "gdow",
  zaktualizowano: "2026-12-24",
  h1: "Thermomix Gdów – prezentacja u Ciebie w domu",
  seoTitle: "Przedstawiciel Thermomix Gdów — prezentacja i cena",
  seoDescription:
    "Thermomix w gminie Gdów: bezpłatna prezentacja TM7 u Ciebie w domu, bez dopłaty za dojazd. Aktualna cena, raty 0%, pomoc po zakupie. Aga, tel. 517 185 691.",
  ogTitle: "Thermomix Gdów — przyjeżdżam do Ciebie, prezentacja bezpłatna",
  ogDescription:
    "Gotujemy razem w Twojej kuchni w Gdowie lub w którymś z sołectw gminy. Bez dopłat za dojazd, bez zobowiązania.",

  lead:
    "Do Gdowa i do wszystkich sołectw gminy dojeżdżam bez dopłaty za dojazd. Przywożę Thermomix TM7, gotujemy razem u Ciebie w kuchni i spokojnie liczymy, ile to naprawdę kosztuje. Prezentacja jest bezpłatna i do niczego nie zobowiązuje.",

  highlights: highlightyStandardowe("cała gmina Gdów, bez dopłat"),

  heroPhoto: {
    src: "/zdjecia/prezentacja-thermomix-6.webp",
    alt: "Świeżo upieczone bułki z ciasta zagniecionego w Thermomixie TM7",
    caption: "Prezentacja odbywa się u Ciebie — na Twoim blacie i Twoich naczyniach.",
  },

  sections: [
    {
      id: "prezentacja",
      heading: "Thermomix w Gdowie – jak wygląda prezentacja?",
      paragraphs: [
        "Gdów leży w linii prostej około 20 km od Bochni, więc przywożę komplet: Thermomix TM7, produkty i w razie potrzeby naczynia. Po Twojej stronie jest tylko kawałek blatu i gniazdko — w samym Gdowie tak samo jak w Niegowici czy w Zręczycach.",
        "Gotujemy obiad, coś słodkiego i coś z Twoich produktów — własne warzywa albo owoce to najlepszy materiał na taki test. Cenę i ratę omawiamy na końcu, bez decyzji na miejscu. Prezentacja jest bezpłatna.",
      ],
      links: [{ href: "/prezentacja/jak-wyglada", label: "Przebieg prezentacji, zanim przyjadę do Gdowa" }],
      photo: {
        src: "/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp",
        alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
        caption: "Do Gdowa przyjeżdża Aga — i to ona odbierze telefon, gdy po zakupie przyda się pomoc.",
      },
    },
    {
      id: "na-zywo",
      heading: "Ziemia pod domem, praca gdzie indziej",
      paragraphs: [
        "Gmina Gdów jest rolnicza w bardzo dosłownym sensie — użytki rolne zajmują większość jej powierzchni, a gleby należą do dobrych. Jednocześnie przemysłu tu praktycznie nie ma, więc pracuje się w Wieliczce, w Niepołomicach, w Bochni albo w Krakowie. W jednym domu spotykają się więc dwie rzeczy: ogród albo pole tuż za progiem i etat trzydzieści kilometrów dalej.",
        "Dla kuchni oznacza to konkretny kłopot. Latem i jesienią warzyw i owoców jest naraz więcej, niż da się zjeść, a czasu na przerobienie ich — najmniej, bo dzień zaczyna się dojazdem i kończy powrotem. Część plonu marnuje się nie z braku chęci, tylko z braku wolnego popołudnia.",
        "Thermomix nie dokłada godzin do doby, ale zmienia charakter tej pracy. Przecier, dżem czy zupa krem powstają z ustawioną temperaturą i mieszaniem, które nie pozwala przywrzeć — czyli bez konieczności stania przy garnku. Można nastawić i zająć się czymś innym, a to w praktyce decyduje o tym, czy coś w ogóle powstanie.",
      ],
    },
    {
      id: "jak-umowic",
      heading: "Jak umówić prezentację w gminie Gdów?",
      paragraphs: [
        "Zadzwoń albo wyślij SMS na 517 185 691 — termin ustalimy od razu. Wolisz pisać? Formularz jest na dole strony.",
        "Podaj sołectwo i liczbę osób. Gmina leży po obu stronach Raby, a Niegowić, Pierzchów i Zręczyce to różne kierunki, więc trasę układam z wyprzedzeniem.",
      ],
      links: [
        { href: "/prezentacja", label: "Umów prezentację przez formularz" },
        { href: "/kontakt", label: "Kontakt" },
      ],
    },
    {
      ...sekcjaTm7(),
      heading: "Thermomix TM7 — co pokażę w Gdowie",
      paragraphs: [
        "TM7 ma duży ekran dotykowy, izolowane naczynie, większą Varomę i gotowanie bez pokrywki. Tam, gdzie latem i jesienią warzyw jest więcej, niż da się zjeść, najlepiej sprawdzić go na przecierze albo zupie krem z Twoich plonów: temperatura i mieszanie są ustawione, więc nie trzeba stać przy garnku.",
      ],
      links: [
        { href: "/thermomix/tm7", label: "TM7 od podszewki — opis przed spotkaniem w Gdowie" },
        { href: "/thermomix/tm7-vs-tm6", label: "Masz TM6? Co się zmieniło w TM7" },
        { href: "/thermomix/funkcje", label: "Funkcje TM7 jedna po drugiej" },
        { href: "/diety", label: "Jadłospisy w PDF — bezpłatnie do pobrania" },
        { href: "/thermomix/wady-i-zalety", label: "Uczciwie: plusy i minusy Thermomixa" },
      ],
    },
    {
      id: "cena",
      heading: "Ile kosztuje Thermomix TM7 w Gdowie?",
      paragraphs: [
        "Tyle samo co w Wieliczce czy w Krakowie: cenę ustala Vorwerk dla całej Polski, a dojazd do Gdowa i dwudziestu dziewięciu sołectw gminy nic nie kosztuje. Aktualna kwota i promocja miesiąca są w sekcji z ofertą powyżej.",
      ],
      links: [{ href: "/oferta", label: "Aktualna cena i promocje" }],
    },
    {
      id: "raty",
      heading: "Thermomix na raty w Gdowie — jak to policzyć",
      paragraphs: [
        "Raty są dostępne, okresowo z RRSO 0%. Kalkulator poniżej liczy od aktualnej ceny, więc miesięczną kwotę sprawdzisz przed spotkaniem. To wynik orientacyjny — przy stole w Gdowie przeliczymy go na warunkach z danego miesiąca, o których decyduje instytucja finansująca.",
      ],
      links: [{ href: "/finansowanie", label: "Więcej o ratach 0%" }],
    },
    {
      id: "rodzina",
      heading: "Thermomix dla rodziny z gminy Gdów",
      paragraphs: [
        "Domy są tu przeważnie własne, z kuchnią, w której jest miejsce, i często wielopokoleniowe. Gotuje się więc na więcej osób niż w mieszkaniu w mieście, a przy tym częściej od zera — bo produkty są pod ręką, a do sklepu jest dalej.",
        "Przy takim gotowaniu najbardziej męczy skala: większe garnki, więcej siekania, dłuższe mieszanie. Thermomix przejmuje dokładnie te czynności. Sieka, gotuje i miksuje w jednym naczyniu, więc znika też przekładanie gorących rzeczy i część zmywania.",
        "Jeśli w domu jest małe dziecko, Varoma pozwala zrobić dla niego porcję na parze równolegle z obiadem dla reszty — bez drugiego garnka i bez pilnowania dwóch rzeczy naraz.",
      ],
      links: [
        { href: "/thermomix/dla-rodziny", label: "Thermomix dla rodziny" },
        { href: "/thermomix/dla-mamy", label: "Thermomix dla mamy" },
      ],
      photo: {
        src: "/media/gotuj-z-dzieckiem-3-f0d591ef.webp",
        alt: "Aga Horche z synem i Thermomixem TM7 — napis „gotuj z dzieckiem i dla dziecka”",
        caption: "Warzywa z własnego ogrodu i obiad, którego nie trzeba pilnować.",
      },
    },
  ],

  districtsHeading: "Do których sołectw gminy Gdów dojeżdżam?",
  districtsParagraphs: [
    "Do wszystkich. Za dojazd nie doliczam ani złotówki, niezależnie od tego, czy mieszkasz w samym Gdowie, w Niegowici, czy w Zborczycach.",
    "Gmina Gdów jest najludniejszą gminą wiejską w powiecie wielickim i ma dwadzieścia dziewięć sołectw rozłożonych po obu stronach Raby, na Pogórzu Wielickim i Wiśnickim. Jeśli Twojej miejscowości nie ma na liście, po prostu zapytaj — przy dalszych trasach umawiam kilka spotkań w jednym rejonie tego samego dnia.",
  ],
  districts: [
    "Gdów",
    "Niegowić",
    "Pierzchów",
    "Bilczyce",
    "Cichawa",
    "Czyżów",
    "Fałkowice",
    "Hucisko",
    "Jaroszówka",
    "Klęczana",
    "Krakuszowice",
    "Książnice",
    "Kunice",
    "Liplas",
    "Marszowice",
    "Niewiarów",
    "Nieznanowice",
    "Niżowa",
    "Podolany",
    "Stryszowa",
    "Szczytniki",
    "Świątniki Dolne",
    "Wiatowice",
    "Wieniec",
    "Winiary",
    "Zagórzany",
    "Zalesiany",
    "Zborczyce",
    "Zręczyce",
  ],

  nearbyHeading: "Poza gminą też przyjadę",
  nearbyParagraphs: [
    "W Gdowie krzyżują się drogi wojewódzkie prowadzące z Wieliczki w stronę Łapanowa i z Myślenic w stronę Bochni, więc jestem tu przejazdem częściej, niż wynikałoby z mapy. Okoliczne gminy obsługuję przy okazji.",
  ],
  nearbyTowns: [
    "Wieliczka",
    "Niepołomice",
    "Bochnia",
    "Dobczyce",
    "Łapanów",
    "Biskupice",
    "Raciechowice",
    "Myślenice",
    "Kraków",
  ],

  about: {
    heading: "Kto poprowadzi Twoją prezentację",
    paragraphs: [
      "Prezentację prowadzę osobiście, bez call center: Aga Horche, oficjalna przedstawicielka Thermomix®. Kupujesz z gwarancją producenta i bieżącą promocją, a po zakupie dzwonisz pod ten sam numer — przy pierwszym uruchomieniu, koncie Cookidoo i zgłoszeniu serwisowym.",
    ],
    bullets: [
      "dojazd do Gdowa, wszystkich sołectw gminy, Wieliczki i Bochni bez dopłat",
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
      question: "Czy przyjeżdżasz do Gdowa bez dodatkowej opłaty?",
      answer:
        "Tak. Dojazd do Gdowa i do wszystkich sołectw gminy jest bezpłatny, tak samo jak sama prezentacja.",
    },
    {
      question: "Gdzie kupić Thermomix w gminie Gdów?",
      answer:
        "Nie w sklepie — Thermomixa sprzedają wyłącznie przedstawiciele Vorwerk. Przywożę TM7 do Gdowa albo do Twojego sołectwa, najpierw gotujemy, a o zakupie mówimy dopiero na końcu.",
    },
    {
      question: "Ile kosztuje Thermomix TM7?",
      answer:
        "W Gdowie dokładnie tyle, ile w każdym innym miejscu w kraju, bo cenę ustala Vorwerk. Bieżąca kwota wyświetla się w sekcji z ofertą wyżej na tej stronie.",
    },
    {
      question: "Czy prezentacja jest bezpłatna i do czegoś zobowiązuje?",
      answer:
        "Nie kosztuje nic i niczego nie wymaga. Dojazd z Bochni, składniki i czas spotkania biorę na siebie, a decyzję podejmujesz wtedy, kiedy chcesz.",
    },
    {
      question: "Czy można kupić Thermomix na raty?",
      answer:
        "Tak, a okresowo raty mają RRSO 0%. Kalkulator na tej stronie pokaże orientacyjną kwotę; wiążące warunki zależą od oferty z danego miesiąca i decyzji instytucji finansującej.",
    },
    {
      question: "Czy można umówić się po pracy albo w weekend?",
      answer:
        "Tak — w tygodniu wieczorem albo w sobotę przed południem. O późnych godzinach piszę też w pytaniu niżej.",
    },
    {
      question: "Czy pomagasz po zakupie?",
      answer:
        "Tak. Przy pierwszym uruchomieniu, zakładaniu konta Cookidoo i zgłoszeniu serwisowym dzwonisz z Gdowa pod ten sam numer: 517 185 691.",
    },
    {
      question: "Czy dojeżdżasz do sołectw, na przykład do Niegowici albo Zręczyc?",
      answer:
        "Tak, do wszystkich dwudziestu dziewięciu sołectw. Przy umawianiu podaj miejscowość — gmina jest rozległa i leży po obu stronach Raby, więc trasę układam z wyprzedzeniem.",
    },
    {
      question: "Czy Thermomix nadaje się do przetworów z własnych warzyw i owoców?",
      answer:
        "Tak i w tej gminie to najczęstszy powód zakupu. Przeciery, dżemy, powidła i pasty robią się z ustawioną temperaturą i czasem, z mieszaniem, które nie pozwala przywrzeć do dna.",
    },
    {
      question: "Wracam z pracy dopiero wieczorem. Da się umówić późno?",
      answer:
        "Tak. Wieczory w tygodniu i sobotnie przedpołudnia to najczęściej wybierane terminy — podaj po prostu godzinę, o której realnie jesteś w domu.",
    },
  ],

  geo: { lat: 49.9072, lng: 20.1986 },
};
