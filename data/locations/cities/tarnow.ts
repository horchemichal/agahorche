import type { CityContent } from "../city-content";
import {
  faqWspolne,
  highlightyStandardowe,
  sekcjaTm7,
} from "./wspolne";

/**
 * TARNÓW — drugie miasto Małopolski i jedyne w tym zestawie, które NIE jest
 * sypialnią Krakowa. Do Krakowa jest stąd autostradą ok. 85 km i mniej
 * więcej godzina jazdy, więc codzienne dojazdy zdarzają się, ale nie są
 * regułą; to raczej do Tarnowa dojeżdża się z całego powiatu. Cała treść jest napisana z tego założenia — pisanie
 * o „szybkim dojeździe do Krakowa”, które pasuje do Bochni czy Wieliczki,
 * byłoby tu po prostu nieprawdą.
 *
 * Fakty użyte w tekście i skąd pochodzą:
 * — 16 osiedli jako jednostki pomocnicze z radami osiedli (tarnow.pl),
 * — Grupa Azoty w Mościcach, Zakłady Mechaniczne Tarnów — najwięksi pracodawcy,
 * — Mościce jako „dzielnica-ogród” budowana od 1927 r. razem z fabryką,
 *   w rejestrze zabytków od 1979 r., ulice nazwane od drzew,
 * — ponad połowa mieszkańców w blokach z wielkiej płyty,
 * — siuśpaj z Woli Rzędzińskiej na ministerialnej Liście Produktów
 *   Tradycyjnych (wpis 26.11.2012),
 * — fasola „Piękny Jaś” z Doliny Dunajca ze statusem ChNP.
 * Świadomie NIE ma tu liczby mieszkańców ani cen dań w tarnowskich lokalach.
 */
export const TARNOW: CityContent = {
  slug: "tarnow",
  zaktualizowano: "2027-01-02",
  h1: "Thermomix Tarnów – prezentacja, zakup i doradztwo",
  seoTitle: "Przedstawiciel Thermomix Tarnów — prezentacja i cena",
  seoDescription:
    "Thermomix w Tarnowie: bezpłatna prezentacja TM7 u Ciebie w kuchni, cena, raty 0% i pomoc po zakupie. Aga, tel. 517 185 691.",
  ogTitle: "Thermomix Tarnów — zobacz TM7 na żywo u siebie w kuchni",
  ogDescription:
    "Bezpłatna prezentacja Thermomixa TM7 w Tarnowie — od Mościc po Klikową. Gotujemy razem u Ciebie, ratę liczymy na miejscu.",

  lead:
    "Do Tarnowa przyjeżdżam z Thermomixem TM7 i gotujemy razem u Ciebie w kuchni — na Twoim blacie, z produktami, które przywożę. Prezentacja jest bezpłatna, trwa około dwóch godzin i do niczego nie zobowiązuje. Dojeżdżam na wszystkie osiedla, od Mościc po Klikową.",

  highlights: highlightyStandardowe("cały Tarnów, bez dopłat"),

  heroPhoto: {
    src: "/zdjecia/prezentacja-thermomix-2.webp",
    alt: "Potrawka z domowymi paluchami z sezamem — dania przygotowane na prezentacji Thermomixa TM7",
    caption: "Na spotkaniu gotujemy pełne dania, nie próbki — takie, jakie potem robi się w tygodniu.",
  },

  sections: [
    {
      id: "prezentacja",
      heading: "Thermomix w Tarnowie – jak wygląda prezentacja?",
      paragraphs: [
        "Przyjeżdżam do Ciebie ze wszystkim: z urządzeniem, ze składnikami i z naczyniami, gdyby były potrzebne. Ty nie kupujesz nic i niczego nie przygotowujesz — wystarczy wolny kawałek blatu i gniazdko. To działa tak samo w mieszkaniu na Jasnej, jak w domu w Mościcach.",
        "Potem gotujemy. Coś na obiad, coś słodkiego i zwykle coś z tego, co akurat masz w lodówce, bo to najlepiej pokazuje, czy urządzenie pasuje do Waszego jedzenia. Powiedz mi wcześniej, ile osób jest w domu i czego nie jecie — dobiorę dania tak, żeby spotkanie miało sens akurat u Was.",
        "Na koniec liczby: aktualna cena, promocja, która akurat obowiązuje, i wysokość raty przy różnych okresach spłaty. Nie namawiam i nie zostawiam nikogo z poczuciem, że musi coś zdecydować dziś — „przemyślę” jest odpowiedzią, którą słyszę często i która nic nie kosztuje.",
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
      heading: "Tarnów pracuje na zmiany — i to widać w kuchni",
      paragraphs: [
        "Tarnów jest miastem przemysłowym i to nie jest ozdobnik z folderu. Grupa Azoty w Mościcach i Zakłady Mechaniczne to zakłady, w których pracuje się w systemie zmianowym, a dom, w którym ktoś wychodzi na szóstą albo wraca po dwudziestej drugiej, ma inny rytm kuchni niż dom z jednym powrotem o siedemnastej.",
        "Przy takim grafiku najbardziej przeszkadza nie brak umiejętności, tylko brak jednoczesności — nie ma godziny, o której wszyscy siedzą przy stole. Thermomix pomaga w tym konkretnie: potrawa ugotowana rano czeka, a wieczorem odgrzewa się w tym samym naczyniu, w którym powstała. Da się też zrobić większy garnek raz i rozdzielić go na dwa dni bez poczucia, że drugiego dnia je się resztki.",
        "Druga rzecz to gotowanie bez pilnowania. Kiedy ktoś w domu śpi po nocce, ważne bywa nie to, jak szybko coś się ugotuje, tylko to, jak cicho — TM7 pracuje ciszej od poprzednika i nie wymaga stania nad garnkiem.",
      ],
    },
    {
      id: "jak-umowic",
      heading: "Jak umówić prezentację w Tarnowie?",
      paragraphs: [
        "Zadzwoń albo napisz SMS — termin ustalamy zwykle w jednej rozmowie. Jeżeli wolisz nie dzwonić, zostaw kontakt w formularzu na dole strony i podaj porę, o której mogę oddzwonić.",
        "Powiedz od razu, na którym osiedlu mieszkasz i ile osób będzie na spotkaniu. Pierwsze pozwala mi ułożyć trasę, drugie — dobrać, co ugotujemy. Jeśli pracujesz zmianowo, podaj po prostu, które dni odpadają; łatwiej mi dopasować się do grafiku niż Tobie do mojego.",
      ],
      links: [
        { href: "/prezentacja", label: "Umów prezentację przez formularz" },
        { href: "/kontakt", label: "Kontakt" },
      ],
    },
    {
      ...sekcjaTm7(),
      heading: "Thermomix TM7 — co pokażę w Tarnowie",
      paragraphs: [
        "W wielu tarnowskich kuchniach w blokach blatu jest tyle, ile na jedną deskę, dlatego na spotkaniu pokazuję, że TM7 łączy w jednym urządzeniu wagę, siekanie, gotowanie i gotowanie na parze w większej Varomie. Duży ekran prowadzi przez przepis krok po kroku, a gotowanie bez pokrywki przydaje się przy sosach i zupach.",
      ],
      links: [
        { href: "/thermomix/tm7", label: "Wszystko o Thermomix TM7" },
        { href: "/thermomix/tm7-vs-tm6", label: "Porównanie TM7 i TM6" },
        { href: "/thermomix/funkcje", label: "Pełna lista funkcji" },
        { href: "/diety", label: "Gotowe jadłospisy i diety — pobierz bezpłatny PDF" },
        { href: "/thermomix/wady-i-zalety", label: "Wady i zalety Thermomixa — bez lukru" },
      ],
    },
    {
      id: "cena",
      heading: "Ile kosztuje Thermomix TM7 w Tarnowie?",
      paragraphs: [
        "W Tarnowie i w powiecie tarnowskim płacisz tyle samo co w Krakowie — cenę Thermomixa ustala Vorwerk dla całej Polski. Dojazd na każde z szesnastu osiedli, od Mościc po centrum, jest bez dopłat. Aktualna kwota i promocja są w ofercie powyżej.",
      ],
      links: [{ href: "/oferta", label: "Aktualna cena i promocje" }],
    },
    {
      id: "raty",
      heading: "Thermomix na raty w Tarnowie — jak to policzyć",
      paragraphs: [
        "Ratę sprawdzisz w kalkulatorze na tej stronie — liczy od bieżącej ceny z mojego panelu. Finansowanie jest dostępne, okresowo z RRSO 0%. Wynik jest orientacyjny; na spotkaniu w Tarnowie przeliczymy go na warunkach z danego miesiąca, o których decyduje instytucja finansująca.",
      ],
      links: [{ href: "/finansowanie", label: "Więcej o ratach 0%" }],
    },
    {
      id: "zakup",
      heading: "Jak kupić Thermomix w Tarnowie — zamówienie, płatność i dostawa",
      paragraphs: [
        "Thermomixa nie kupisz w markecie ani w sklepie z AGD — także w Tarnowie zamówienie składa się przez przedstawiciela. Wypełniamy je razem: zaraz po prezentacji albo później, kiedy decyzja dojrzeje. Wcześniej ustalamy, jak płacisz — przelewem, gotówką czy w ratach — żeby po złożeniu zamówienia nic nie blokowało wysyłki.",
        "Paczkę nadaje Vorwerk, a kurier doręcza ją pod wskazany adres: do bloku w Mościcach, na osiedle bliżej centrum czy do domu w Rzędzinie, Klikowej albo w gminie pod Tarnowem. Termin biegnie od zaksięgowania wpłaty, a przy ratach — od decyzji banku i podpisania umowy, więc dane do wniosku warto mieć pod ręką. Ile trwa dostawa w danym tygodniu, sprawdzam w dniu zamówienia i mówię konkretnie.",
        "Przy pracy zmianowej podajemy adres i telefon, pod którym kurier faktycznie Cię zastanie — błąd w tych danych to najczęstsza przyczyna opóźnień. Akcesoria z promocji mogą przyjść osobną paczką, innego dnia niż urządzenie. Gdy Thermomix dotrze, umawiamy pierwsze uruchomienie: konfiguracja, konto Cookidoo i pierwszy wspólnie ugotowany przepis.",
      ],
      links: [
        { href: "/jak-kupic-thermomix", label: "Jak kupić Thermomixa krok po kroku" },
        { href: "/thermomix/ile-sie-czeka", label: "Ile czeka się na Thermomix TM7" },
      ],
    },
    {
      id: "rodzina",
      heading: "Thermomix dla rodziny z Tarnowa",
      paragraphs: [
        "Duża część tarnowian mieszka w blokach, często w kuchniach projektowanych w latach siedemdziesiątych, które mają dokładnie tyle blatu, ile trzeba na jedną deskę. To bywa argument przeciw — a w praktyce jest argumentem za, bo Thermomix zajmuje miejsce jednego urządzenia i zastępuje kilka: miksuje, gotuje, waży, wyrabia ciasto i gotuje na parze w jednym miejscu.",
        "Na obrzeżach — w Rzędzinie, Klikowej czy Chyszowie — sytuacja jest inna, bo tam są domy z większymi kuchniami i częściej ogród. Wtedy na pierwszy plan wychodzi Varoma i przetwory, a nie oszczędność blatu.",
        "W obu przypadkach wąskie gardło jest to samo: obiad dla kilku osób, który trzeba zrobić po pracy. Thermomix ugotuje i zmiksuje w jednym naczyniu, bez przekładania gorących rzeczy, a na parze zrobi równolegle porcję dla dziecka.",
      ],
      links: [
        { href: "/thermomix/dla-rodziny", label: "Thermomix dla rodziny" },
        { href: "/thermomix/dla-mamy", label: "Thermomix dla mamy" },
      ],
      photo: {
        src: "/media/gotuj-z-dzieckiem-2-13135854.webp",
        alt: "Aga Horche z synem i Thermomixem TM7 — napis „gotuj z dzieckiem i dla dziecka”",
        caption: "Posiłek dla dziecka może powstawać równolegle z obiadem dla reszty domu.",
      },
    },
    {
      id: "serwis",
      heading: "Serwis Thermomix w Tarnowie — czy jest punkt i gdzie oddać urządzenie?",
      paragraphs: [
        "W Tarnowie nie ma autoryzowanego punktu serwisowego Thermomixa. Z dziewięciu punktów, które Vorwerk podaje dla całej Polski, najbliżej Tarnowa leżą dwa: w Krakowie (ul. Siostry Faustyny 20, czynny od poniedziałku do piątku w godzinach 9:00–17:00) i w Rzeszowie. Do obu jedzie się autostradą A4 i w obie strony wychodzi podobna odległość — około 80–90 km.",
        "W praktyce mało kto z Tarnowa wiezie urządzenie osobiście. Vorwerk przyjmuje zlecenia serwisowe z całego kraju również wysyłkowo, przez Pocztex, więc Thermomix można nadać na miejscu, bez wyjazdu do Krakowa czy Rzeszowa.",
        "Thermomix kupiony u mnie jest objęty gwarancją producenta. Gdyby po zakupie coś działało inaczej, niż powinno, zadzwoń pod 517 185 691 — najpierw ustalimy przez telefon, czy to w ogóle sprawa dla serwisu, a jeśli tak, podpowiem, jak ją zgłosić.",
      ],
      links: [
        { href: "/blog/serwis-thermomix-krakow", label: "Serwis Thermomix Kraków — adres, godziny i zgłoszenie naprawy" },
        { href: "/thermomix/gwarancja", label: "Gwarancja Thermomix TM7 — ile trwa i jak z niej skorzystać" },
      ],
    },
  ],

  costs: {
    heading: "Domowy obiad czy jedzenie na mieście w Tarnowie – co się bardziej opłaca?",
    paragraphs: [
      "To pytanie pada na prezentacjach częściej niż pytanie o funkcje. Nie da się na nie odpowiedzieć jedną liczbą, ale da się je policzyć — na Twoich cenach, nie na moich.",
      "Poniżej szkielet dla czteroosobowej rodziny. Podstaw własne kwoty; to nie jest cennik, tylko sposób liczenia.",
    ],
    rows: [
      { label: "Obiad w środku tygodnia (4 osoby)", home: "koszt składników", out: "4 × cena dania na mieście" },
      { label: "Zamawiane jedzenie z dowozem", home: "—", out: "cena dań + dostawa + napiwek" },
      { label: "Ile razy w miesiącu", home: "policz swoje dni", out: "policz swoje dni" },
      { label: "Czas przygotowania", home: "gotuje bez pilnowania", out: "dojazd albo czekanie na kuriera" },
    ],
    note:
      "Świadomie nie wpisuję tu kwot za dania w tarnowskich lokalach — zmieniają się z miesiąca na miesiąc i różnią się między Starówką a osiedlami, a cena podana „na sztywno” szybko stałaby się nieprawdą. Weź ostatnie trzy paragony i wpisz swoje liczby; wynik będzie wtedy Twój, a nie mój.",
    closing:
      "Sedno nie jest takie, że Thermomix „zwraca się po X miesiącach” — nie obiecuję żadnej takiej liczby. Sedno jest takie, że zmienia nawyk: gotujesz w dni, w które wcześniej zamawiałaś, bo obiad przestaje wymagać stania przy garnku. Oszczędność bierze się z tej zmiany, a nie z samego sprzętu.",
  },

  culinary: {
    heading: "Tarnów, Pogórze i to, co się tu je",
    paragraphs: [
      "Okolice Tarnowa mają swoje udokumentowane rzeczy na talerzu. Siuśpaj — kasza jęczmienna z suszonymi śliwkami i gruszkami, słodzona miodem — pochodzi z Woli Rzędzińskiej pod miastem i jest wpisany na ministerialną Listę Produktów Tradycyjnych. Z doliny Dunajca pochodzi fasola „Piękny Jaś”, która ma unijną Chronioną Nazwę Pochodzenia; to nie jest marketingowa etykieta, tylko rejestr z konkretnym obszarem i specyfikacją.",
      "Obie te rzeczy łączy jedno: wymagają czasu, nie umiejętności. Suszone owoce trzeba namoczyć i powoli dojść do odpowiedniej konsystencji, fasola potrzebuje długiego, spokojnego gotowania. To jest dokładnie ta praca, którą Thermomix przejmuje w całości — ustawiona temperatura, ustawiony czas, mieszanie, które nie pozwala przywrzeć.",
      "Na co dzień w tarnowskich domach gotuje się to samo, co w całej Małopolsce: rosół, żurek, pierogi wtedy, gdy ktoś ma cierpliwość je lepić. Jeśli powiesz mi wcześniej, na czym Ci zależy, chętnie ugotuję coś z tej półki — zwykle to lepszy test niż kolejne smoothie.",
    ],
  },

  districtsHeading: "Gdzie w Tarnowie umówisz prezentację?",
  districtsParagraphs: [
    "Dojeżdżam na wszystkie osiedla Tarnowa i nie doliczam za to ani złotówki — bez różnicy, czy mieszkasz na Starówce, w Mościcach, czy na Klikowej.",
    "Tarnów jest miastem o bardzo różnej zabudowie: obok blokowisk Jasnej, Westerplatte czy Zielonego stoją Mościce, budowane od 1927 roku razem z fabryką jako dzielnica-ogród, z willami przy ulicach nazwanych od drzew i wpisane do rejestru zabytków. Dla prezentacji to nie ma znaczenia — wystarczy blat i gniazdko — ale ma znaczenie dla trasy, więc powiedz przy umawianiu, gdzie dokładnie mieszkasz.",
  ],
  districts: [
    "Starówka",
    "Strusina",
    "Piaskówka",
    "Grabówka",
    "Rzędzin",
    "Gumniska-Zabłocie",
    "Krakowska",
    "Mościce",
    "Chyszów",
    "Klikowa",
    "Krzyż",
    "Jasna",
    "Westerplatte",
    "Legionów H. Dąbrowskiego",
    "Koszyce",
    "Zielone",
  ],

  nearbyHeading: "Powiat tarnowski też obsługuję",
  nearbyParagraphs: [
    "Tarnów jest dla mnie punktem, z którego rozchodzą się trasy po wschodniej Małopolsce. Do gmin wokół miasta dojeżdżam normalnie, a przy dalszych kierunkach umawiam kilka spotkań w jednym rejonie tego samego dnia — dlatego czasem zaproponuję termin kilka dni później, ale za to dogodny.",
  ],
  nearbyTowns: [
    "Wojnicz",
    "Zakliczyn",
    "Wierzchosławice",
    "Skrzyszów",
    "Lisia Góra",
    "Tuchów",
    "Pleśna",
    "Żabno",
    "Radłów",
    "Brzesko",
    "Bochnia",
  ],

  about: {
    heading: "Kto poprowadzi Twoją prezentację",
    paragraphs: [
      "Prezentację w Tarnowie prowadzę osobiście — Aga Horche, oficjalna przedstawicielka Thermomix® od 2021 roku, ponad 500 prezentacji. Przyjeżdżam z urządzeniem i produktami, a po zakupie zostaję pod tym samym numerem: od pierwszego uruchomienia po zgłoszenie serwisowe.",
    ],
    bullets: [
      "dojazd do Tarnowa, Tuchowa, Żabna, Radłowa i Wojnicza bez dopłat",
      "gwarancja producenta i legalny zakup u przedstawicielki Vorwerk",
    ],
    photo: {
      src: "/media/aga-przedstawiciel-thermomix-e08f7154.webp",
      alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
      caption: "Aga Horche — oficjalna przedstawicielka Thermomix® w Małopolsce.",
    },
  },

  faq: [
    {
      question: "Czy przyjeżdżasz do Tarnowa bez dodatkowej opłaty?",
      answer:
        "Tak. Dojazd do Tarnowa i okolicznych gmin jest bezpłatny, tak samo jak sama prezentacja. Nie ma dopłaty za odległość od Krakowa.",
    },
    ...faqWspolne("w Tarnowie"),
    {
      question: "Czy dojeżdżasz do Mościc i na dalsze osiedla?",
      answer:
        "Tak, na wszystkie osiedla Tarnowa — Mościce, Klikowa, Rzędzin, Chyszów i pozostałe. Wystarczy powiedzieć przy umawianiu, gdzie dokładnie mieszkasz.",
    },
    {
      question: "Pracuję zmianowo. Czy da się umówić na nietypową porę?",
      answer:
        "Tak i w Tarnowie zdarza się to często. Podaj przy umawianiu, które dni albo godziny odpadają — łatwiej mi ułożyć trasę wokół Twojego grafiku niż odwrotnie.",
    },
    {
      question: "Mam małą kuchnię w bloku. Czy Thermomix się zmieści?",
      answer:
        "Zajmuje miejsce mniej więcej jednego większego urządzenia, a zastępuje kilka — miksuje, gotuje, waży, wyrabia ciasto i gotuje na parze. Na prezentacji od razu zobaczysz, ile realnie zajmuje na Twoim blacie.",
    },
    {
      question: "Czy Thermomix poradzi sobie z fasolą „Piękny Jaś” i podobnymi potrawami?",
      answer:
        "Tak. Długie, spokojne gotowanie z ustawioną temperaturą i mieszaniem, które nie pozwala przywrzeć, to jedna z rzeczy, w których urządzenie sprawdza się najlepiej. Namoczoną fasolę gotuje bez pilnowania.",
    },
    {
      question: "Czy na prezentacji gotujemy razem, czy tylko oglądam pokaz?",
      answer:
        "Gotujemy razem. Przyjeżdżam do Twojej kuchni w Tarnowie, a przy urządzeniu stoisz Ty — wybierasz przepis na ekranie, dodajesz składniki i sprawdzasz, jak TM7 prowadzi krok po kroku. Ja podpowiadam i odpowiadam na pytania. Po takim spotkaniu wiesz, czy Thermomix pasuje do Twojego gotowania, a prezentacja do niczego nie zobowiązuje.",
    },
    {
      question: "Czy w Tarnowie trzeba jechać do sklepu albo studia, żeby zobaczyć Thermomix przed zakupem?",
      answer:
        "Nie trzeba. Thermomixa nie ma na półkach sklepów AGD — sprzedaje się go przez przedstawicieli, a ja przyjeżdżam z TM7 do Ciebie: do mieszkania w centrum Tarnowa, w Mościcach albo do domu w powiecie tarnowskim. Gotujemy w Twojej kuchni, więc od razu widać, ile miejsca zajmie na blacie, jak pracuje i jak wygląda mycie po gotowaniu. Prezentacja jest bezpłatna i nie zobowiązuje do zakupu, a zamówienie — jeśli się zdecydujesz — składamy razem od razu albo kilka dni później, gdy wszystko spokojnie przemyślisz.",
    },
  ],
  geo: { lat: 50.0121, lng: 20.9858 },
};
