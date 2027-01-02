import type { CityContent } from "../city-content";
import { faqWspolne, highlightyStandardowe, sekcjaTm7 } from "./wspolne";

/**
 * BRZESKO — rzadki przypadek: leży w zasięgu codziennych dojazdów do OBU
 * dużych ośrodków naraz (Kraków ok. 55 km, Tarnów ok. 30 km), a przy tym
 * ma własnych dużych pracodawców, więc nie jest czystą sypialnią. Tekst
 * jest zbudowany wokół tego „w dwie strony”, bo to jedyna rzecz, której
 * nie da się powiedzieć o żadnym innym mieście w tym zestawie.
 *
 * Fakty użyte w tekście:
 * — Browar Okocim działa od 1845 r. i mieści się w samym Brzesku, choć
 *   nazwę wziął od sąsiedniego Okocimia — dziś sołectwa tej samej gminy;
 *   stacja kolejowa nazywa się oficjalnie „Brzesko Okocim”,
 * — Can-Pack jako drugi duży pracodawca,
 * — gmina miejsko-wiejska: 7 osiedli miasta i 9 sołectw, z bardzo wysokim
 *   jak na miasto udziałem rolnictwa w strukturze pracujących,
 * — Szczepanów w granicach gminy jako miejsce urodzenia św. Stanisława.
 * Sekcji kulinarnej ta strona NIE dostaje: jedyny rozpoznawalny produkt
 * Brzeska to piwo, a budowanie wokół niego treści o gotowaniu w domu
 * byłoby naciąganiem.
 */
export const BRZESKO: CityContent = {
  slug: "brzesko",
  zaktualizowano: "2027-01-02",
  h1: "Thermomix Brzesko – prezentacja u Ciebie w domu",
  seoTitle: "Przedstawiciel Thermomix Brzesko — prezentacja i cena",
  seoDescription:
    "Przedstawiciel Thermomix w Brzesku: bezpłatna prezentacja TM7 u Ciebie w domu, dojazd bez dopłat, raty 0%, pomoc po zakupie. Aga, tel. 517 185 691.",
  ogTitle: "Thermomix Brzesko — przyjeżdżam do Ciebie, prezentacja bezpłatna",
  ogDescription:
    "Gotujemy razem w Twojej kuchni w Brzesku lub okolicy. Bez dopłat za dojazd, bez zobowiązania. Ratę liczymy na miejscu.",

  lead:
    "Do Brzeska i całej gminy dojeżdżam bez dopłaty za dojazd, a prezentacja jest bezpłatna i do niczego nie zobowiązuje. Aktualną cenę Thermomixa TM7 i bieżącą promocję widzisz w ofercie niżej — pobierają się prosto z mojego panelu. Termin ustalisz pod numerem 517 185 691, także wieczorem w tygodniu albo w sobotę.",

  highlights: highlightyStandardowe("Brzesko i cała gmina, bez dopłat"),

  heroPhoto: {
    src: "/zdjecia/prezentacja-thermomix-6.webp",
    alt: "Świeżo upieczone bułki z ciasta zagniecionego w Thermomixie TM7",
    caption: "Ciasto wyrabia się bez ubrudzenia rąk — to zwykle pierwsza rzecz, którą ludzie chcą zobaczyć.",
  },

  sections: [
    {
      id: "prezentacja",
      heading: "Thermomix w Brzesku – jak wygląda prezentacja?",
      paragraphs: [
        "Wszystko, co potrzebne, jedzie ze mną — urządzenie, składniki, w razie potrzeby naczynia. Twoja rola sprowadza się do udostępnienia kawałka blatu i gniazdka; nie robisz zakupów i nie sprzątasz kuchni na tę okazję.",
        "Potem gotujemy naprawdę, a nie pokazowo: obiad, coś słodkiego i chętnie coś z tego, co akurat masz w domu. Powiedz mi wcześniej, ile osób siada u Was do stołu i czego nie jecie — dobiorę dania tak, żeby spotkanie odpowiadało na Wasze pytania, a nie na moje.",
        "Na końcu przechodzimy do liczb: cena, aktualna promocja i wysokość raty przy kilku okresach spłaty. To jest moment, w którym można powiedzieć „muszę to przegadać w domu” — i tyle. Spotkanie jest bezpłatne niezależnie od decyzji.",
      ],
      links: [{ href: "/prezentacja/jak-wyglada", label: "Zobacz, jak wygląda prezentacja krok po kroku" }],
      photo: {
        src: "/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp",
        alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
        caption: "Prezentację prowadzi Aga — ta sama osoba, która odbierze telefon po zakupie.",
      },
    },
    {
      id: "na-zywo",
      heading: "Thermomix w Brzesku – mieście, z którego jeździ się w dwie strony",
      paragraphs: [
        "Brzesko jest w rzadkiej sytuacji: ma własnych dużych pracodawców — Browar Okocim działa tu od 1845 roku, a Can-Pack zatrudnia ludzi z całej okolicy — a jednocześnie leży przy węźle autostrady A4, w zasięgu codziennych dojazdów i do Krakowa, i do Tarnowa. W jednym domu potrafią więc mieszkać dwie osoby wyjeżdżające rano w przeciwne strony.",
        "Do tego dochodzi dziewięć sołectw gminy, gdzie rolnictwo jest realnym zajęciem, a nie wspomnieniem. To znaczy, że w gminie Brzesko obok siebie funkcjonują dwa zupełnie różne rytmy kuchni: miejski, w którym problemem jest brak czasu wieczorem, i wiejski, w którym problemem jest nadmiar warzyw i owoców w sezonie.",
        "Thermomix nadaje się do obu, bo w obu chodzi o to samo — o zdjęcie z człowieka konieczności stania przy garnku. W tygodniu oznacza to obiad, który gotuje się sam, gdy Ty robisz coś innego. W sierpniu — przecier, który nie przywrze do dna, choć nikt go nie miesza.",
      ],
    },
    {
      id: "jak-umowic",
      heading: "Jak umówić prezentację w Brzesku?",
      paragraphs: [
        "Zadzwoń lub napisz SMS — to zajmuje minutę. Alternatywa dla osób, które nie lubią rozmów telefonicznych: formularz na dole strony i wskazana pora oddzwonienia.",
        "Powiedz od razu, w którym rejonie gminy mieszkasz i ile osób będzie na spotkaniu. Pierwsze pozwala mi ułożyć trasę — Jadowniki czy Szczepanów to inny kierunek niż osiedle Okocimskie — a drugie pozwala dobrać, co ugotujemy.",
      ],
      links: [
        { href: "/prezentacja", label: "Umów prezentację przez formularz" },
        { href: "/kontakt", label: "Kontakt" },
      ],
    },
    {
      ...sekcjaTm7(),
      heading: "Thermomix TM7 — co pokażę w Brzesku",
      paragraphs: [
        "TM7 ma duży ekran dotykowy, izolowane naczynie, większą Varomę i gotowanie bez pokrywki. W Brzesku warto sprawdzić go z dwóch stron: na obiedzie, który gotuje się sam, zanim domownicy wrócą z Krakowa i Tarnowa, oraz na przecierze z warzyw z sołectw — bez pokrywki łatwiej odparować nadmiar soku.",
      ],
      links: [
        { href: "/thermomix/tm7", label: "Wszystko o Thermomix TM7" },
        { href: "/thermomix/tm7-vs-tm6", label: "Porównanie TM7 i TM6" },
      ],
    },
    {
      id: "cena",
      heading: "Ile kosztuje Thermomix TM7 w Brzesku?",
      paragraphs: [
        "Tyle samo co w Bochni, Tarnowie i Krakowie — cenę ustala Vorwerk dla całej Polski. Do Brzeska mam z Bochni ok. 10 km i za ten dojazd nic nie doliczam, podobnie jak do Okocimia, Jadownik czy Szczepanowa. Kwotę i promocję z tego miesiąca widzisz w ofercie powyżej.",
      ],
      links: [{ href: "/oferta", label: "Aktualna cena i promocje" }],
    },
    {
      id: "raty",
      heading: "Thermomix na raty w Brzesku — jak to policzyć",
      paragraphs: [
        "Ile wyniesie miesięczna kwota, sprawdzisz w kalkulatorze poniżej, zmieniając liczbę miesięcy. Okresowo raty mają RRSO 0%, a ostateczne warunki zależą od instytucji finansującej — dokładne liczby z bieżącego miesiąca podam przy spotkaniu w Brzesku.",
      ],
      links: [{ href: "/finansowanie", label: "Więcej o ratach 0%" }],
    },
    {
      id: "zakup",
      heading: "Jak kupić Thermomix w Brzesku — zamówienie, płatność i dostawa",
      paragraphs: [
        "Thermomix nie stoi na półkach w sklepach ani marketach, więc w Brzesku zamawia się go przez przedstawiciela. Zamówienie wypełniamy wspólnie — od razu po prezentacji albo kilka dni później, gdy decyzja już zapadnie. Jeszcze przed nim ustalamy formę płatności: przelew, gotówka albo raty, tak żeby nic nie wstrzymywało wysyłki.",
        "Urządzenie wysyła Vorwerk, a kurier dowozi paczkę pod podany adres — w samym Brzesku, w Okocimiu, Jadownikach, Szczepanowie czy innym sołectwie gminy. Czas dostawy liczy się od zaksięgowania wpłaty, a przy ratach od decyzji banku i podpisania umowy, dlatego dane do wniosku dobrze przygotować wcześniej. Aktualny termin sprawdzam w dniu zamówienia i podaję wprost.",
        "Przy zamówieniu potwierdzamy adres i numer telefonu dla kuriera, bo pomyłka w tych danych najczęściej opóźnia doręczenie. Akcesoria z promocji bywają wysyłane osobno i mogą dotrzeć innego dnia niż samo urządzenie. Po dostawie umawiamy się na pierwsze uruchomienie: konfigurację, konto Cookidoo i pierwszy wspólny przepis.",
      ],
      links: [
        { href: "/jak-kupic-thermomix", label: "Jak kupić Thermomixa krok po kroku" },
        { href: "/thermomix/ile-sie-czeka", label: "Ile czeka się na Thermomix TM7" },
      ],
    },
    {
      id: "rodzina",
      heading: "Thermomix dla rodziny z Brzeska",
      paragraphs: [
        "W mieście mieszka się w blokach na osiedlach Jagiełły, Okocimskim i Kościuszki-Ogrodowej albo w gęstej zabudowie jednorodzinnej; w sołectwach — w domach z ogrodem. Wąskie gardło jest jednak wspólne i bardzo proste: obiad dla kilku osób w dniu, w którym ktoś wraca z Tarnowa, ktoś z Krakowa, a dzieci wracają ze szkoły wcześniej niż jedno i drugie.",
        "Thermomix rozwiązuje to nie szybkością, tylko brakiem konieczności pilnowania. Danie może być gotowe wcześniej i poczekać, albo powstać wtedy, gdy Ty rozpakowujesz zakupy. Gotuje i miksuje w jednym naczyniu, więc nie ma przekładania gorących rzeczy z garnka do blendera.",
        "Przy małym dziecku dochodzi Varoma: porcja na parze powstaje równolegle z obiadem dla reszty domu, bez drugiego garnka i bez drugiego pilnowania.",
      ],
      links: [
        { href: "/thermomix/dla-rodziny", label: "Thermomix dla rodziny" },
        { href: "/thermomix/dla-mamy", label: "Thermomix dla mamy" },
      ],
      photo: {
        src: "/media/gotuj-z-dzieckiem-2-13135854.webp",
        alt: "Aga Horche z synem i Thermomixem TM7 — napis „gotuj z dzieckiem i dla dziecka”",
        caption: "Obiad dla dziecka i dla dorosłych w jednym urządzeniu.",
      },
    },
    {
      id: "serwis",
      heading: "Serwis Thermomix z Brzeska — najbliżej Kraków, można też wysyłką",
      paragraphs: [
        "W Brzesku nie ma autoryzowanego punktu serwisowego Thermomixa. Najbliższy działa w Krakowie, przy ul. Siostry Faustyny 20, i jest czynny od poniedziałku do piątku w godzinach 9:00–17:00. Autostradą A4 to około 55 km w jedną stronę.",
        "Osobisty wyjazd nie jest konieczny. Vorwerk przyjmuje zlecenia serwisowe z całej Polski także wysyłkowo, przez Pocztex — urządzenie nadajesz w Brzesku i nie tracisz dnia na dojazd w godzinach pracy punktu.",
        "Thermomix kupiony u mnie ma gwarancję producenta. Jeśli po zakupie coś Cię zaniepokoi, najpierw zadzwoń pod 517 185 691: ustalimy przez telefon, czy to sprawa dla serwisu, a jeśli tak, podpowiem, jak ją zgłosić.",
      ],
      links: [
        { href: "/blog/serwis-thermomix-krakow", label: "Serwis Thermomix Kraków — adres, godziny i jak zgłosić naprawę" },
        { href: "/thermomix/gwarancja", label: "Gwarancja Thermomix TM7 — ile trwa i jak z niej skorzystać" },
      ],
    },
    {
      id: "co-ugotujesz",
      heading: "Co możesz ugotować?",
      paragraphs: [
        "W tygodniu — zupy, sosy, kasze i jednogarnkowe obiady, które robią się bez pilnowania. W sezonie, w sołectwach z własnym ogrodem — przeciery, dżemy, powidła i pasty. Przepisy krok po kroku są w Cookidoo, a gotowe 7-dniowe jadłospisy z listami zakupów — na stronie z dietami.",
      ],
      links: [
        { href: "/diety", label: "Gotowe jadłospisy i diety — pobierz bezpłatny PDF" },
        { href: "/thermomix/funkcje", label: "Pełna lista funkcji" },
      ],
    },
    {
      id: "tradycyjne-gotowanie",
      heading: "Czy to zastąpi normalne gotowanie?",
      paragraphs: [
        "Nie w całości — schabowy czy placki nadal szybciej zrobisz na patelni. Thermomix przejmuje to, co w gminie Brzesko wypada zwykle na wieczór po powrocie z pracy albo na sierpniowy weekend z przetworami: mieszanie, ucieranie i pilnowanie, żeby nic nie przywarło.",
      ],
      links: [{ href: "/thermomix/wady-i-zalety", label: "Wady i zalety Thermomixa — bez lukru" }],
    },
  ],

  districtsHeading: "Gdzie w gminie Brzesko dojeżdżam?",
  districtsParagraphs: [
    "Do całej gminy — na wszystkie osiedla w mieście i do wszystkich sołectw. Za dojazd nie doliczam ani złotówki, bez różnicy, czy mieszkasz na Starym Mieście, w Jadownikach, czy w Szczepanowie.",
    "Nie ma Twojej miejscowości na liście? Zapytaj — lista wymienia sołectwa gminy, ale jeżdżę też do sąsiednich, zwłaszcza po drodze między Bochnią a Tarnowem.",
  ],
  districts: [
    "Stare Miasto",
    "Osiedle Jagiełły",
    "Osiedle Okocimskie",
    "Kościuszki-Ogrodowa",
    "Brzezowieckie",
    "Słotwina",
    "Zielonka",
    "Jadowniki",
    "Jasień",
    "Okocim",
    "Mokrzyska",
    "Bucze",
    "Poręba Spytkowska",
    "Sterkowiec",
    "Szczepanów",
    "Wokowice",
  ],

  nearbyHeading: "Poza gminą też przyjadę",
  nearbyParagraphs: [
    "Brzesko leży przy trasie, którą jeżdżę między Krakowem a Tarnowem, więc okolicę obsługuję przy okazji — w stronę Bochni i Nowego Wiśnicza na zachód, w stronę Wojnicza i Tarnowa na wschód, a przez Czchów także w dolinę Dunajca.",
  ],
  nearbyTowns: [
    "Bochnia",
    "Nowy Wiśnicz",
    "Wojnicz",
    "Tarnów",
    "Czchów",
    "Dębno",
    "Gnojnik",
    "Iwkowa",
    "Borzęcin",
    "Szczurowa",
  ],

  about: {
    heading: "Kto poprowadzi Twoją prezentację",
    paragraphs: [
      "Prezentację w Brzesku prowadzę osobiście: Aga Horche, oficjalna przedstawicielka Thermomix®, na co dzień w Bochni, ok. 10 km stąd. Kupujesz legalnie, z gwarancją producenta i bieżącą promocją, a po zakupie dzwonisz pod ten sam numer — przy pierwszym uruchomieniu, zakładaniu konta Cookidoo albo zgłoszeniu serwisowym.",
    ],
    bullets: [
      "dojazd do Brzeska, Okocimia, Jadownik i pozostałych sołectw gminy bez dopłat",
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
      question: "Czy przyjeżdżasz do Brzeska bez dodatkowej opłaty?",
      answer:
        "Tak. Dojazd do Brzeska i całej gminy jest bezpłatny, tak samo jak sama prezentacja.",
    },
    ...faqWspolne("w Brzesku"),
    {
      question: "Czy dojeżdżasz do Jadownik, Szczepanowa i pozostałych sołectw?",
      answer:
        "Tak, do całej gminy — Jadowniki, Jasień, Okocim, Mokrzyska, Bucze, Poręba Spytkowska, Sterkowiec, Szczepanów i Wokowice. Wystarczy powiedzieć przy umawianiu, gdzie dokładnie mieszkasz.",
    },
    {
      question: "Czy Thermomix nadaje się do przetworów z ogrodu?",
      answer:
        "Tak. Przeciery, dżemy, powidła i pasty robią się z ustawioną temperaturą i czasem, z mieszaniem, które nie pozwala przywrzeć do dna — czyli bez tej części, przez którą przetwory zajmują całą sobotę.",
    },
    {
      question: "Czy da się umówić w weekend?",
      answer:
        "Tak. Sobotnie przedpołudnia i wieczory w tygodniu to najczęściej wybierane terminy — także dlatego, że w Brzesku często obie osoby w domu pracują poza gminą.",
    },
    {
      question: "W Brzesku jest kilku przedstawicieli Thermomix. Jak wybrać, z kim się umówić?",
      answer:
        "Cenę Thermomixa i promocje ustala Vorwerk, więc oferta u przedstawicieli jest zwykle taka sama — różnice widać gdzie indziej: w terminach, dojeździe i w tym, jak wygląda pomoc po zakupie. Przy umawianiu warto zapytać, czy prezentacja odbywa się w Twojej kuchni i czy gotujecie na niej razem, kto pomoże przy pierwszym uruchomieniu i założeniu konta Cookidoo oraz czy po zakupie można zadzwonić z pytaniem. Na tej stronie są opinie osób, u których gotowałam — można je przeczytać przed rozmową. A jeśli chcesz najpierw po prostu porozmawiać, zadzwoń: 517 185 691, bez żadnych zobowiązań.",
    },
  ],
  geo: { lat: 49.9647, lng: 20.6034 },
};
