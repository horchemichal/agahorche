import type { CityContent } from "../city-content";
import {
  REGION_LUBELSZCZYZNA,
  blokOMnie,
  highlightyStandardowe,
} from "./wspolne";

/**
 * LUBLIN — największe miasto wschodniej Polski i stolica Lubelszczyzny.
 * Zachowane Stare Miasto z Bramą Krakowską, zamek z kaplicą Trójcy Świętej
 * i jej ruskimi freskami, a przede wszystkim kilka uczelni, które co roku
 * ściągają tu dziesiątki tysięcy studentów.
 *
 * KĄT: kuchnia, która nie jest Twoja. W mieście akademickim tej wielkości
 * ogromna liczba kuchni to kuchnie WYNAJMOWANE — czyjeś szafki, czyjeś
 * garnki, czyjaś płyta, i perspektywa przeprowadzki za rok. To jest jedyne
 * miejsce w serwisie, gdzie wypada zadać pytanie, którego nie zadaje żadna
 * strona przedstawiciela: CZY W OGÓLE WARTO KUPOWAĆ DROGI SPRZĘT DO
 * MIESZKANIA, KTÓRE NIE JEST WŁASNE. Odpowiedź jest uczciwa i konkretna:
 * urządzenie się przeprowadza, konto z przepisami idzie za człowiekiem,
 * a jedyne, czego naprawdę potrzebuje, to gniazdko i kawałek blatu.
 *
 * FAKTY UŻYTE W TEKŚCIE (publiczne, powszechnie znane):
 * — Lublin jest największym miastem po wschodniej stronie Wisły i stolicą
 *   województwa lubelskiego,
 * — działa tu kilka uczelni wyższych, a studenci są istotną częścią miasta,
 * — zachowało się Stare Miasto z Bramą Krakowską oraz zamek z kaplicą
 *   Trójcy Świętej ozdobioną freskami,
 * — dzielnice: Śródmieście, Stare Miasto, Czechów, Kalinowszczyzna,
 *   Bronowice, Tatary, Felin, Ponikwoda, Sławin, Sławinek, Węglin,
 *   Konstantynów, Rury, Wieniawa, Kośminek, Dziesiąta, Wrotków,
 *   Zemborzyce, Głusk, Abramowice.
 *
 * CZEGO NIE MA: liczby studentów, nazw uczelni, danych o rynku najmu,
 * czasów przejazdu.
 */
export const LUBLIN: CityContent = {
  slug: "lublin",
  zaktualizowano: "2026-12-27",
  h1: "Thermomix Lublin – prezentacja u Ciebie w kuchni",
  seoTitle: "Przedstawiciel Thermomix Lublin — prezentacja i cena",
  seoDescription:
    "Thermomix w Lublinie: bezpłatna prezentacja TM7 u Ciebie w domu, wszystkie dzielnice. Cena, raty 0%, terminy pod Wasz grafik. Aga, tel. 517 185 691.",
  ogTitle: "Thermomix Lublin — prezentacja u Ciebie w kuchni",
  ogDescription:
    "Gotujemy razem w Twojej kuchni w Lublinie. Prezentacja i dojazd bezpłatne, we wszystkich dzielnicach.",

  lead:
    "Przyjeżdżam do Lublina z Thermomixem TM7 i gotujemy razem u Ciebie w kuchni. Prezentacja i dojazd są bezpłatne — do wszystkich dzielnic, od Czechowa i Sławina po Felin, Wrotków i Głusk.",

  highlights: highlightyStandardowe("Lublin i okoliczne gminy"),

  heroPhoto: {
    src: "/zdjecia/prezentacja-thermomix-4.webp",
    alt: "Aga Horche podczas prezentacji Thermomixa TM7 w domu klientki",
    caption: "Prezentacja odbywa się u Ciebie w kuchni — na Twoim blacie i Twoich naczyniach.",
  },

  sections: [
    {
      id: "prezentacja",
      heading: "Thermomix w Lublinie – jak wygląda prezentacja?",
      paragraphs: [
        "Na prezentację w Lublinie przywożę TM7, składniki i przepisy. U Ciebie potrzebny jest wolny kawałek blatu, gniazdko i około dwóch godzin. Kuchnia może być mała, wynajmowana albo dzielona z innymi.",
        "Menu układam po rozmowie telefonicznej: ile osób będzie jadło, czego unikacie i co gotujesz w zwykły dzień. Zwykle wychodzi z tego danie obiadowe, coś słodkiego i napój.",
        "Cenę, bieżącą promocję i ratę omawiamy po gotowaniu. Za spotkanie nic nie płacisz, a odpowiedź „muszę to przemyśleć” jest w porządku.",
      ],
      links: [{ href: "/prezentacja/jak-wyglada", label: "Zobacz, jak wygląda prezentacja krok po kroku" }],
      photo: {
        src: "/media/aga-przedstawiciel-thermomix-hero-f49127f7.webp",
        alt: "Aga Horche z Thermomixem TM7 — napis „Przedstawiciel Thermomix”",
        caption: "Prezentację prowadzi Aga — ta sama osoba, która odbierze telefon po zakupie.",
      },
    },
    {
      id: "kuchnia-ktora-nie-jest-twoja",
      heading: "Miasto wynajętych kuchni",
      paragraphs: [
        "Lublin jest miastem akademickim na taką skalę, że widać to w kalendarzu całego roku: we wrześniu miasto puchnie, w lipcu robi się w nim cicho. Ale najciekawsza konsekwencja jest domowa i mało kto o niej pisze — w mieście z tyloma uczelniami ogromna liczba kuchni to kuchnie WYNAJĘTE. Czyjeś szafki, czyjaś płyta, czyjeś garnki i perspektywa przeprowadzki za rok albo dwa.",
        "To zmienia pytanie, które ludzie sobie zadają. Nie brzmi ono „czy to dobre urządzenie”, tylko „czy warto kupować cokolwiek drogiego do mieszkania, które nie jest moje”. To jest dobre pytanie i zasługuje na konkretną odpowiedź, a nie na zbycie.",
        "Odpowiedź brzmi tak. Urządzenie nie jest częścią zabudowy — nie trzeba go montować, podłączać do wody ani wiercić w cudzej ścianie. Stoi na blacie i wymaga tylko gniazdka. Przy przeprowadzce jedzie z Wami w kartonie, tak jak czajnik. Konto z przepisami jest przypisane do człowieka, a nie do mieszkania, więc też się przenosi. A gwarancja obowiązuje niezależnie od tego, pod jakim adresem akurat mieszkacie.",
        "Powiem też, co w wynajętej kuchni bywa realnym problemem, żeby nie było niespodzianek. Blat: urządzenie musi mieć swoje miejsce, a w małej kawalerce to bywa jedyny wolny kawałek. I gniazdko: potrzebuje własnego, a nie trzeciego wolnego otworu w rozgałęziaczu za lodówką. Na prezentacji od razu to sprawdzimy u Was — to zajmuje minutę i lepiej wiedzieć wcześniej.",
        "Jeśli mieszkacie w kilka osób i myślicie o wspólnym zakupie, powiedzcie o tym przy umawianiu. Wtedy warto, żeby na spotkaniu byli wszyscy, bo pytania o to, kto płaci i co się dzieje przy wyprowadzce, lepiej zadać przy mnie niż po.",
      ],
    },
    {
      id: "jak-umowic",
      heading: "Jak umówić prezentację w Lublinie?",
      paragraphs: [
        "Zadzwoń albo napisz SMS. Możesz też zostawić kontakt w formularzu i wskazać porę oddzwonienia — oddzwaniam także wieczorem.",
        "Podaj dzielnicę i piętro. Lublin jest rozłożony, a przy starszej zabudowie brak windy zmienia tylko to, ile rzeczy wnoszę za jednym razem — nigdy koszt spotkania.",
      ],
      links: [
        { href: "/prezentacja", label: "Umów prezentację przez formularz" },
        { href: "/kontakt", label: "Kontakt" },
      ],
    },
    {
      id: "tm7",
      heading: "TM7 w małej albo wynajmowanej kuchni",
      paragraphs: [
        "Zanim się umówimy, przyłóż miarkę do blatu. TM7 z naczyniem zajmuje 25,3 na 40,5 cm i ma 33,6 cm wysokości. Nad nim musi jeszcze zostać miejsce na zdjęcie pokrywy, a przy gotowaniu na parze także na Varomę.",
        "W kuchni bez pełnego wyposażenia TM7 zastępuje kilka osobnych sprzętów: waży, sieka, miksuje, wyrabia ciasto i gotuje na parze. Patelni nie zastąpi. Naleśniki i mocno przysmażone mięso nadal szybciej zrobisz na niej.",
        "Przepis widać krok po kroku na 10-calowym ekranie, więc przy pierwszych daniach nie trzeba mieć wprawy. Dodajesz składniki wtedy, gdy urządzenie o nie poprosi.",
      ],
      links: [
        { href: "/thermomix/tm7", label: "Thermomix TM7 — opis modelu" },
        { href: "/thermomix/dla-poczatkujacych", label: "Thermomix dla osób, które dopiero zaczynają gotować" },
        { href: "/thermomix/tm7-vs-tm6", label: "Porównanie TM7 i TM6" },
        { href: "/thermomix/wady-i-zalety", label: "Wady i zalety" },
        { href: "/diety", label: "Jadłospisy i diety — bezpłatny PDF" },
      ],
      photo: {
        src: "/zdjecia/thermomix-tm7-varoma.webp",
        alt: "Thermomix TM7 z nałożoną Varomą i odchylonym ekranem dotykowym",
        caption: "TM7 z Varomą — na parze gotuje się piętro wyżej niż obiad.",
      },
      photoSide: "left",
    },
    {
      id: "cena",
      heading: "Ile kosztuje Thermomix TM7 w Lublinie?",
      paragraphs: [
        "Cena TM7 jest jedna w całym kraju i ustala ją Vorwerk. Za przyjazd do Lublina nic nie doliczam, także wtedy, gdy po spotkaniu rezygnujesz z zakupu.",
        "Do budżetu dopisz to, o czym łatwo zapomnieć na początku. Cookidoo po okresie próbnym jest płatne, choć nieobowiązkowe, a część akcesoriów kupuje się osobno.",
        "Promocje zmieniają się co miesiąc. Te, które obowiązują dziś, są w ofercie wyżej na tej stronie.",
      ],
      links: [
        { href: "/thermomix/tm7/cena", label: "Cena TM7 i wszystkie koszty" },
        { href: "/oferta", label: "Aktualne promocje" },
      ],
    },
    {
      id: "raty",
      heading: "Thermomix na raty w Lublinie, gdy planujesz przeprowadzkę",
      paragraphs: [
        "Zmiana mieszkania nie kończy umowy ratalnej. Zanim wybierzesz liczbę rat, sprawdź, czy miesięczna kwota zmieści się w budżecie także po przeprowadzce albo zmianie pracy.",
        "Wkład własny nie jest wymagany, ale obniża ratę. Oba warianty porównasz w kalkulatorze na tej stronie, bez podawania danych.",
        "Wniosek składa jedna osoba, z dowodem osobistym i podstawowymi danymi o dochodzie. Decyduje instytucja finansująca, a raty 0% zależą od promocji w danym miesiącu.",
      ],
      links: [
        { href: "/finansowanie", label: "Zasady rat i kalkulator" },
      ],
    },
    {
      id: "rodzina",
      heading: "Thermomix dla lubelskiej rodziny",
      paragraphs: [
        "Wąskie gardło jest tu takie jak w każdym dużym mieście: obiad musi powstać w oknie między pracą, szkołą i wieczorem, a przygotowuje go zwykle jedna osoba.",
        "Thermomix pomaga tym, że nie wymaga obecności. Danie gotuje się z ustawioną temperaturą i mieszaniem, więc może pracować, gdy zajmujesz się czymś innym, a wszystko dzieje się w jednym naczyniu.",
        "Przy małym dziecku dochodzi Varoma: porcja na parze powstaje równolegle z obiadem dla dorosłych, w tym samym urządzeniu.",
      ],
      links: [
        { href: "/thermomix/dla-rodziny", label: "Thermomix dla rodziny" },
        { href: "/thermomix/dla-mamy", label: "Thermomix dla mamy" },
      ],
      photo: {
        src: "/media/gotuj-z-dzieckiem-1-be78fd1c.webp",
        alt: "Aga Horche z dzieckiem przy Thermomixie TM7 — napis „gotuj z dzieckiem i dla dziecka”",
        caption: "Obiad dla dziecka i dla dorosłych w jednym urządzeniu.",
      },
    },
    {
      id: "serwis",
      heading: "Serwis Thermomix a Lublin — dokąd trafia urządzenie",
      paragraphs: [
        "W Lublinie nie ma autoryzowanego punktu serwisowego Vorwerk. Najbliższy jest w Rzeszowie: al. Krzyżanowskiego 12a, tel. 17 850 27 20, od poniedziałku do piątku w godzinach 9:00–17:00.",
        "Nie trzeba tam jechać. W formularzu serwisowym Vorwerk wybierasz odbiór kurierem spod swojego adresu. Przygotuj numer seryjny i krótki opis usterki, a przy naprawie gwarancyjnej także dowód zakupu.",
        "Jeśli Thermomix jest ode mnie, najpierw zadzwoń. Część kłopotów wynika z ustawień albo sposobu użycia i da się je wyjaśnić w rozmowie.",
      ],
      links: [
        { href: "/blog/serwis-thermomix-rzeszow", label: "Serwis Rzeszów — godziny, przerwy i zgłoszenie naprawy" },
        { href: "/thermomix/gwarancja", label: "Co obejmuje gwarancja" },
      ],
    },
  ],

  districtsHeading: "Do których dzielnic Lublina dojeżdżam?",
  districtsParagraphs: [
    "Do wszystkich, bez dopłaty za dojazd — łącznie z Głuskiem, Zemborzycami i Abramowicami.",
    "Przy umawianiu wystarczy podać dzielnicę. Wpływa to na porę spotkania, a nie na jego koszt.",
  ],
  districts: [
    "Śródmieście",
    "Stare Miasto",
    "Czechów",
    "Kalinowszczyzna",
    "Bronowice",
    "Tatary",
    "Felin",
    "Ponikwoda",
    "Sławin",
    "Sławinek",
    "Węglin",
    "Konstantynów",
    "Rury",
    "Wieniawa",
    "Kośminek",
    "Dziesiąta",
    "Wrotków",
    "Zemborzyce",
    "Głusk",
    "Abramowice",
  ],

  nearbyHeading: "Poza Lublin też przyjadę",
  nearbyParagraphs: [
    "Świdnik, Łęczna, Lubartów, Bełżyce, Bychawa, Piaski i Nałęczów są w zasięgu jednej trasy — dojazd jest wszędzie bezpłatny.",
  ],
  nearbyTowns: ["Świdnik", "Łęczna", "Lubartów", "Bełżyce", "Bychawa", "Piaski", "Nałęczów"],

  about: blokOMnie("do Lublina", "w Lublinie i okolicy", REGION_LUBELSZCZYZNA),

  faq: [
    {
      question: "Czy dojeżdżasz do wszystkich dzielnic Lublina bez dodatkowej opłaty?",
      answer:
        "Tak, do wszystkich — od Śródmieścia po Głusk, Zemborzyce i Abramowice. Dojazd jest bezpłatny tak samo jak sama prezentacja.",
    },
    {
      question: "Gdzie kupić Thermomix w Lublinie?",
      answer:
        "U przedstawiciela albo w sklepie internetowym Vorwerk, w tej samej cenie. Sklepy RTV i AGD nie sprzedają nowego Thermomixa. U mnie zamówisz go po prezentacji albo od razu przez telefon, jeśli decyzja już zapadła.",
    },
    {
      question: "Czy po prezentacji w Lublinie trzeba coś kupić?",
      answer:
        "Nie. Prezentacja, składniki i dojazd są bezpłatne, a zakup nie jest warunkiem spotkania. Możesz wrócić do rozmowy po kilku tygodniach albo wcale.",
    },
    {
      question: "Czy w Lublinie jest serwis Thermomix?",
      answer:
        "Autoryzowanego punktu Vorwerk w Lublinie nie ma. Najbliższy działa w Rzeszowie przy al. Krzyżanowskiego 12a, ale urządzenie może odebrać kurier. Zamawiasz go w formularzu serwisowym Vorwerk.",
    },
    {
      question: "Czy przyjedziesz do Lublina wieczorem albo w sobotę?",
      answer:
        "Tak. Najczęściej wybierane są wieczory w tygodniu i sobotnie przedpołudnia. Przy umawianiu podaj dzielnicę i dwa terminy, które Ci pasują.",
    },
    {
      question: "Wynajmuję mieszkanie. Czy warto kupować taki sprzęt?",
      answer:
        "Nic nie trzeba montować ani podłączać — urządzenie stoi na blacie i potrzebuje gniazdka, więc przy przeprowadzce jedzie z Tobą jak czajnik. Konto z przepisami też jest Twoje, nie mieszkania. Sprawdź tylko dwie rzeczy, które naprawdę bywają problemem: wolny kawałek blatu i osobne gniazdko.",
    },
    {
      question: "Chcemy kupić na spółkę ze współlokatorami — da się?",
      answer:
        "Umowa jest zawsze na jedną osobę i to ona odpowiada za płatność — tego nie da się rozpisać na kilka nazwisk. Rozliczenie między Wami to Wasza sprawa, ale radzę ustalić przed zakupem, czyje to będzie przy wyprowadzce. Chętnie odpowiem na te pytania przy wszystkich naraz.",
    },
  ],

  geo: { lat: 51.2465, lng: 22.5684 },
};
