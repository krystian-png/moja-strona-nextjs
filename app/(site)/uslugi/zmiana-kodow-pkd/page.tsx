import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"
import { ChevronDown, Phone } from "lucide-react"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import WyszukiwarkaPkd from "@/components/pkd/WyszukiwarkaPkd"
import PkdLookup from "@/components/services/PkdLookup"
import { brandName, organizationSchema, siteUrl } from "@/lib/seo"

import InlineContactForm from "../_components/InlineContactForm"
import styles from "./pkd.module.css"

const pagePath = "/uslugi/zmiana-kodow-pkd"
const pageUrl = `${siteUrl}${pagePath}`
const description = "Po 31 grudnia 2026 r. system KRS sam wymieni kody PKD w dziale 3 rejestru. Sprawdź w wyszukiwarce, jaki kod dostanie Twoja spółka."

const faqItems = [
  { question: 'Czy KRS automatycznie zmieni kody PKD 2007 na PKD 2025?', answer: 'Tak. Po zakończeniu okresu przejściowego kody w dziale 3 rejestru wymienia system teleinformatyczny KRS, bez wniosku spółki i bez opłaty (art. 20e ust. 1 ustawy o KRS). Warto to odróżnić od tego, co dzieje się w rejestrze REGON i w CEIDG — tam obowiązują odrębne przepisy i odrębne terminy. Wymiana w KRS nie obejmuje działalności pożytku publicznego (art. 20e ust. 2 ustawy o KRS).' },
  { question: 'Co stanie się z kodami PKD po 31 grudnia 2026 r.?', answer: 'Zależy od tego, jaki kod figuruje w dziale 3. Jeżeli odpowiada mu dokładnie jeden kod PKD 2025, system podmienia go jeden do jednego. Jeżeli zakres kodu rozdzielono między kilka kodów, system wpisuje ten wskazany w kluczu interpretacyjnym. Jeżeli nie odpowiada mu żaden, kod zostaje wykreślony bez wpisania nowego. Kody wpisane na poziomie działu albo grupy, przy których klucze nie wskazują jednego odpowiednika, system wykreśli bez wpisania nowych. Dotyczy to 112 kodów.' },
  { question: 'Czy muszę zmienić kody PKD do końca 2026 r.?', answer: 'Nie ma obowiązku złożenia wniosku wyłącznie w tym celu — po terminie system dokona wymiany sam. Okres przejściowy jest natomiast jedynym momentem, w którym o doborze kodów decyduje spółka, a nie klucz interpretacyjny. Osobna sytuacja dotyczy spółek, które w tym okresie i tak składają wniosek dotyczący przedmiotu działalności: te muszą posłużyć się już klasyfikacją PKD 2025 (§ 2 ust. 3 rozporządzenia Rady Ministrów z dnia 18 grudnia 2024 r.).' },
  { question: 'Gdzie sprawdzę, jakie kody PKD ma moja spółka?', answer: 'Kody figurują w dziale 3 wpisu w rejestrze przedsiębiorców. Znajdziesz je w aktualnym odpisie z KRS, który można bezpłatnie pobrać w Portalu Rejestrów Sądowych. Wystarczy przepisać kod do wyszukiwarki na tej stronie, żeby zobaczyć, co się z nim stanie.' },
  { question: 'Jak sprawdzić, jaki kod PKD 2025 odpowiada mojemu staremu kodowi?', answer: 'Odpowiedniki wynikają z kluczy przejścia opublikowanych przy rozporządzeniu PKD 2025. Możesz je sprawdzić w wyszukiwarce na tej stronie — obsługuje kody na każdym poziomie, od samego działu (43) przez grupę (43.1) i klasę (43.11) po pełny kod (43.11.Z). Pokazuje wszystkie odpowiedniki oraz ten, który wpisze system, jeżeli klucze go wskazują.' },
  { question: 'Co to jest klucz interpretacyjny PKD?', answer: 'Gdy zakres jednego kodu PKD 2007 rozdzielono między kilka kodów PKD 2025, w kluczach przejścia jeden z nich bywa wskazany jako uproszczona relacja jeden do jednego. To właśnie klucz interpretacyjny. Powstał po to, żeby automatyczna konwersja mogła się odbyć bez udziału człowieka. Nie jest oceną, który kod jest właściwy dla konkretnej spółki. Występuje wyłącznie przy kodach na poziomie klasy i podklasy — przy kodach na poziomie działu i grupy klucze takiego wskazania nie zawierają.' },
  { question: 'Czy jeden kod PKD 2007 może odpowiadać kilku kodom PKD 2025?', answer: 'Tak. Spośród 1631 kodów ujętych w kluczach przejścia 455 ma więcej niż jeden odpowiednik. Rekordzista to 47.91.Z, którego zakres rozdzielono między 37 podklas PKD 2025. Przy 343 z tych kodów klucze wskazują, który z odpowiedników wpisać. Przy pozostałych 112 — nie wskazują.' },
  { question: 'Czy system może wpisać niewłaściwy kod PKD?', answer: 'Może wpisać kod, który nie odpowiada faktycznej działalności spółki. Nie jest to błąd — przy kodach na poziomie klasy i podklasy system działa dokładnie zgodnie z kluczem interpretacyjnym. Rzecz w tym, że klucz przygotowano na potrzeby masowej konwersji, a nie oceny pojedynczej spółki, a sąd rejestrowy przy automatycznej wymianie nie bada, czym spółka się zajmuje. Przy 112 kodach na poziomie działu i grupy klucze nie wskazują odpowiednika, więc system wykreśli je bez wpisania nowych.' },
  { question: 'Ile kodów PKD można ujawnić w KRS?', answer: 'Nie więcej niż dziesięć pozycji, w tym jedną działalność przeważającą określoną na poziomie podklasy (art. 40 pkt 1 ustawy o KRS). To limit dotyczący rejestru, nie umowy spółki — w umowie przedmiot działalności może być określony znacznie szerzej.' },
  { question: 'Co, jeżeli prawidłowych kodów PKD 2025 wyjdzie więcej niż dziesięć?', answer: 'W rejestrze można ujawnić maksymalnie dziesięć pozycji (art. 40 pkt 1 ustawy o KRS), więc trzeba wybrać. Pierwszeństwo mają działalność przeważająca oraz te rodzaje działalności, które są regulowane albo wymagają wpisu do rejestrów branżowych. Wybór nie jest ostateczny — pozostałe kody można ujawnić przy kolejnym wniosku o zmianę wpisu.' },
  { question: 'Ile kosztuje zmiana PKD w KRS?', answer: 'Wniosek dotyczący wymiany kodów PKD 2007 na PKD 2025, złożony do 31 grudnia 2026 r., jest zwolniony z opłaty sądowej (art. 20e ust. 3 ustawy o KRS). Standardowa opłata za zmianę wpisu w rejestrze przedsiębiorców wynosi 250 zł. Cenę naszej obsługi podajemy w opisie usługi na tej stronie.' },
  { question: 'Czy zmiana PKD do końca 2026 r. jest bez opłaty sądowej?', answer: 'Tak, jeżeli wniosek dotyczy wymiany dotychczasowych kodów PKD 2007 na odpowiadające im kody PKD 2025 i został złożony do 31 grudnia 2026 r. (art. 20e ust. 3 ustawy o KRS). Zwolnienie dotyczy samej wymiany kodów — jeżeli przy okazji zgłaszasz inne zmiany w rejestrze, do tych zmian stosuje się zasady ogólne.' },
  { question: 'Czy przy zmianie PKD trzeba zmieniać umowę spółki?', answer: 'Nie zawsze. W rejestrze ujawnia się maksymalnie dziesięć kodów, natomiast umowa spółki określa przedmiot działalności zwykle znacznie szerzej. Jeżeli kody, które chcesz ujawnić, mieszczą się w przedmiocie działalności wynikającym z umowy, wystarczy zgłoszenie zmiany wpisu. Zmiana umowy jest konieczna dopiero wtedy, gdy nowe kody wykraczają poza to, co umowa przewiduje.' },
  { question: 'Czy do zmiany PKD potrzebny jest notariusz?', answer: 'Do samego zgłoszenia zmiany kodów w rejestrze — nie. Notariusz wchodzi w grę dopiero wtedy, gdy konieczna okazuje się zmiana umowy spółki: w spółce z o.o. uchwała o zmianie umowy wymaga protokołu sporządzonego przez notariusza (art. 255 § 3 KSH). Wyjątkiem jest zmiana dokonywana przy użyciu wzorca umowy w systemie S24, jeżeli spółka spełnia warunki tego trybu.' },
  { question: 'Czy mogę zmienić PKD przy okazji innego wniosku do KRS?', answer: 'Tak — i w wielu przypadkach właśnie tak trzeba. Spółka, która w okresie przejściowym składa wniosek dotyczący przedmiotu działalności, ma obowiązek posłużyć się już klasyfikacją PKD 2025 (§ 2 ust. 3 rozporządzenia Rady Ministrów z dnia 18 grudnia 2024 r.). Jeżeli planujesz zmianę zarządu, adresu albo umowy spółki, warto uporządkować kody przy tej samej okazji.' },
]

const schemas = [
  { "@context": "https://schema.org", "@type": "Service", name: "Zmiana kodów PKD w KRS (PKD 2007 → PKD 2025)", url: pageUrl, description, areaServed: { "@type": "Country", name: "Poland" }, provider: organizationSchema },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Strona główna", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "Usługi", item: `${siteUrl}/uslugi` },
    { "@type": "ListItem", position: 3, name: "Zmiana kodów PKD w KRS", item: pageUrl },
  ] },
]

export const metadata: Metadata = {
  title: "Zmiana kodów PKD w KRS – sprawdź, co wpisze system",
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title: "Zmiana kodów PKD w KRS – sprawdź, co wpisze system | ZmianaKRS", description, url: pageUrl, siteName: brandName, images: [{ url: `${siteUrl}/images/krs-services.png`, width: 1200, height: 630, alt: "Zmiana kodów PKD w KRS" }] },
  twitter: { card: "summary_large_image", title: "Zmiana kodów PKD w KRS – sprawdź, co wpisze system | ZmianaKRS", description, images: [`${siteUrl}/images/krs-services.png`] },
}

export default function ZmianaKodowPkdPage() {
  return (
    <div className={styles.page}>
      <Script id="zmiana-kodow-pkd-structured-data" type="application/ld+json">{JSON.stringify(schemas)}</Script>
      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
              <h1>Po 31 grudnia 2026 r. system KRS sam wymieni kody PKD Twojej spółki</h1>
              <div className={styles.intro}>
              <p>Wymiana nastąpi bez wniosku spółki i bez badania, czym spółka faktycznie się zajmuje. Przy 455 kodach PKD 2007 zakres został w nowej klasyfikacji rozdzielony między kilka kodów — wtedy system wybiera jeden z nich za spółkę. Przy 112 z nich klucze przejścia w ogóle nie wskazują, który to ma być.</p>
              <p>Zobacz, co stanie się ze starymi kodami PKD Twojej spółki po 31 grudnia 2026 r. Wpisz kod z odpisu z KRS — wyszukiwarka pokaże, na jaki kod PKD 2025 zostanie zamieniony albo czy zostanie wykreślony bez zastąpienia.</p>
              </div>
              <div id="wyszukiwarka" className={styles.lookup}><WyszukiwarkaPkd stara={<PkdLookup />} /></div>
              <p className={styles.disclaimer}>Wynik automatycznej aktualizacji PKD 2007 → PKD 2025 w Krajowym Rejestrze Sądowym. Obliczony na podstawie kluczy przejścia opublikowanych przez Główny Urząd Statystyczny — dla kodu na każdym poziomie, od samego działu po pełny numer. Narzędzie ma charakter informacyjny i nie zastępuje analizy konkretnego przypadku.</p>
          </div>
        </section>

        {/* Editorial link after the search panel: visually separate from the lookup widget. */}
        <section aria-labelledby="pkd-report-link-title" className={styles.report}>
          <div className={`${styles.container} ${styles.text}`}>
            <div>
            <p className={styles.eyebrow}>Raport z badania · listopad 2026</p>
            <h2 id="pkd-report-link-title">PKD 2025. Stan wpisów w KRS na listopad 2026 r.</h2>
            <p>Sprawdziliśmy 240 wpisów w KRS z czterech branż. Zobacz wyniki badania, konkretne przykłady zmian kodów i skutki automatycznej aktualizacji wpisów w KRS.</p>
            </div>
            <Link href="/artykul/pkd-2025-raport-listopad-2026" className={styles.primary}>Przeczytaj raport PKD 2025 <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section id="oferta" className={styles.section}><div className={`${styles.container} ${styles.text}`}>
            <h2>Co obejmuje usługa zmiany kodów PKD</h2>
            <p>Usługa dotyczy kodów PKD ujawnionych w dziale 3 wpisu w rejestrze przedsiębiorców — czyli maksymalnie dziesięciu pozycji, które faktycznie widnieją w odpisie z KRS.</p>
            <div className={styles.offer}>
              <div className={styles.points}>
              <div><strong>1. Analiza kodów z działu 3</strong><p>Sprawdzamy wszystkie kody figurujące w odpisie, nie tylko ten wpisany do wyszukiwarki. Ustalamy, które przechodzą jednoznacznie, a które wymagają decyzji.</p></div>
              <div><strong>2. Dobór kodów PKD 2025</strong><p>Na podstawie informacji o działalności, które nam przekażesz, proponujemy podklasy PKD 2025 odpowiadające temu, czym spółka faktycznie się zajmuje. Nie ograniczamy się do przepisania klucza interpretacyjnego.</p></div>
              <div><strong>3. Sprawdzenie pokrycia w umowie spółki</strong><p>Weryfikujemy, czy proponowane kody znajdują pokrycie w przedmiocie działalności określonym w umowie spółki. Przy okazji wychwytujemy rozbieżności między umową a tym, co figuruje w rejestrze — zdarza się, że wpis i umowa rozjechały się przy wcześniejszych zmianach.</p></div>
              <div><strong>4. Przygotowanie i złożenie wniosku</strong><p>Przygotowujemy dokumenty i składamy wniosek elektronicznie. Nie zostawiamy Cię z instrukcją do samodzielnego wykonania.</p></div>
              <div><strong>5. Prowadzenie sprawy przed sądem rejestrowym</strong><p>Prowadzimy sprawę przed sądem rejestrowym do jej zakończenia.</p></div>
              </div>
              <div data-nosnippet className={styles.price}><p className={styles.amount}>799 zł netto</p><p>maksymalnie 10 pozycji PKD ujawnionych w KRS • jedna spółka • bez zmiany umowy spółki</p><a href="#wycena" className={styles.primary}>Zleć zmianę kodów PKD</a></div>
              </div>
              <div className={styles.notes}>
              <p>Cena obejmuje kody ujawnione w dziale 3 rejestru. Nie obejmuje analizy ani porządkowania całego przedmiotu działalności zapisanego w umowie spółki — umowę sprawdzamy wyłącznie pod kątem pokrycia dla proponowanych kodów.</p>
              <p>Dobór kodów wymaga informacji o rzeczywistej działalności spółki. Zakres i termin realizacji zależą od tego, kiedy otrzymamy odpis z KRS, umowę spółki oraz opis prowadzonej działalności.</p>
              <p>Jeżeli proponowane kody nie znajdują pokrycia w umowie i konieczna okaże się jej zmiana, poinformujemy Cię o tym przed wykonaniem jakichkolwiek dodatkowych czynności. Zmiana umowy nie jest objęta ceną usługi i wymaga osobnej wyceny.</p>
              </div>
              <div className={styles.box}>
                <h3>A jeżeli prawidłowych kodów wyjdzie więcej niż dziesięć?</h3>
                <div><p>To częstsza sytuacja, niż się wydaje. Jeden kod PKD 2007 może rozpaść się na trzy albo cztery podklasy PKD 2025, a w rejestrze mieści się dziesięć pozycji.</p><p>Wtedy trzeba wybrać. Proponujemy zestaw w oparciu o informacje o działalności, które nam przekażesz — zaczynając od działalności przeważającej i tych, które są regulowane albo wymagają wpisu do rejestrów branżowych, a rezygnując z kodów, które nigdy nie były wykorzystywane. Ostateczną decyzję podejmuje spółka.</p><p>Wybór nie jest ostateczny — kody można uzupełnić przy kolejnym wniosku o zmianę wpisu.</p></div>
              </div>
        </div></section>

        <section id="wycena" className={styles.tinted}><div className={`${styles.container} ${styles.formNarrow}`}>
              <div className={styles.text}><p>Wolisz porozmawiać? Zadzwoń: <a href="tel:+48572234779" className={styles.phone}><Phone size={20} aria-hidden="true" />572 234 779</a></p></div>
              <div className={styles.lightForm}><InlineContactForm className="max-w-none" /></div>
        </div></section>

        <section className={styles.section}><div className={`${styles.container} ${styles.text}`}>
            <h2>Sam wniosek jest prosty. Problemem jest wybór kodów.</h2>
            <div className={styles.three}>
              <div><strong>Klucz przejścia nie mówi, który kod jest właściwy dla Twojej spółki.</strong><p>Pokazuje wszystkie możliwe odpowiedniki i jeden kod techniczny, wskazany na potrzeby automatycznej konwersji.</p></div>
              <div><strong>Jeden stary kod może odpowiadać kilku nowym działalnościom naraz.</strong><p>Czasem prawidłowym rozwiązaniem nie jest jeden nowy kod, tylko dwa albo trzy — bo w PKD 2025 rozdzielono to, co wcześniej mieściło się pod jednym numerem.</p></div>
              <div><strong>W rejestrze mieści się dziesięć pozycji, w tym jedna przeważająca.</strong><p>Wynika to z art. 40 pkt 1 ustawy o KRS. Umowa spółki może wymieniać znacznie więcej rodzajów działalności — w rejestrze ujawnia się tylko wybrane. Trzeba więc zdecydować nie tylko, czym zastąpić stare kody, ale też które działalności w ogóle ujawnić.</p></div>
            </div>
        </div></section>

        <section className={styles.warm}><div className={`${styles.container} ${styles.text}`}><div className={styles.two}>
            <div className={styles.card}><h2>Do 31 grudnia 2026 r. wybierasz Ty</h2><p>Po zakończeniu okresu przejściowego kody w dziale 3 wymienia system, na podstawie kluczy przejścia (art. 20e ust. 1 ustawy o KRS). Wcześniej decyzja należy do spółki.</p></div>
            <div className={styles.card}><h2>Wniosek jest teraz bez opłaty sądowej</h2><p>Wniosek o wymianę kodów PKD 2007 na PKD 2025 złożony do 31 grudnia 2026 r. nie podlega opłacie sądowej (art. 20e ust. 3 ustawy o KRS). Późniejsza korekta wpisu to już zwykła zmiana danych w rejestrze.</p></div>
          </div></div></section>

        <section className={styles.section}><div className={`${styles.container} ${styles.text}`}>
            <h2>Trzy scenariusze wymiany — art. 20e ustawy o KRS</h2>
            <div className={`${styles.three} ${styles.scenarios}`}>
              <p><strong>Powiązanie jednoznaczne.</strong> Kodowi PKD 2007 odpowiada dokładnie jeden kod PKD 2025. System podmienia kod jeden do jednego, wpis pozostaje prawidłowy. Dotyczy 1176 z 1631 kodów ujętych w kluczach przejścia.</p>
              <p><strong>Powiązanie wieloznaczne.</strong> Zakres kodu został w nowej klasyfikacji rozdzielony między kilka kodów. System wpisuje ten, który wskazano w kluczu interpretacyjnym. Nikt nie bada, którą z tych działalności spółka faktycznie prowadzi. Dotyczy 455 kodów; skrajny przypadek to 47.91.Z, którego zakres rozdzielono między 37 podklas.</p>
              <p><strong>Brak dopasowania.</strong> Jeżeli kodowi nie odpowiada żaden kod PKD 2025, system wykreśla go bez wpisania nowego.</p>
            </div>
            <div className={styles.narrow}>
              <p>Automatyczna wymiana nie obejmuje działalności pożytku publicznego (art. 20e ust. 2 ustawy o KRS).</p>
              <p>Osobna sytuacja dotyczy kodów wpisanych do rejestru na poziomie działu albo grupy, a więc krótszych niż pełny pięcioznakowy kod. Przy 112 takich kodach klucze przejścia wskazują kilka odpowiedników i nie określają, który z nich należy wpisać. Takie kody system wykreśli bez wpisania nowych. Potwierdziło to Ministerstwo Sprawiedliwości w piśmie z 24 września 2026 r.</p>
            </div>
            <div className={styles.box}><h3>Co, jeżeli wykreślona zostanie działalność przeważająca</h3>
            <p>Nową działalność przeważającą zgłasza się przy pierwszym składanym wniosku o zmianę wpisu, nie później niż w terminie pięciu lat (art. 22 ust. 2 ustawy o KRS). Samo zgłoszenie nie wymaga zmiany umowy spółki, o ile przedmiot działalności z niej wynika.</p></div>
        </div></section>

        <section className={styles.tinted}><div className={`${styles.container} ${styles.text}`}>
            <h2>Dlaczego automatyczna zmiana może być błędna</h2>
            <p>W PKD 2025 wyodrębniono podklasy, których w PKD 2007 nie było. Działalności, które kiedyś mieściły się pod jednym numerem, dostały własne pozycje — i to właśnie te nowe, precyzyjne podklasy klucz interpretacyjny zwykle pomija.</p>
            <div className={styles.table}><table className={styles.wide}><thead><tr><th>Kod w odpisie</th><th>Co wpisze system</th><th>Kod, który często odpowiada rzeczywistej działalności</th></tr></thead><tbody>
              {[["62.01.Z","62.10.B – pozostałe programowanie","62.10.A"," – programowanie gier komputerowych"],["62.02.Z","62.20.B – pozostałe doradztwo w zakresie informatyki","62.20.A"," – cyberbezpieczeństwo"],["63.11.Z","63.10.D – pozostała infrastruktura obliczeniowa","63.10.A"," – kolokacja centrów danych, chmura"],["86.90.E","86.99.D – pozostała opieka zdrowotna","86.93.Z"," – działalność psychologiczna i psychoterapeutyczna"],["81.29.Z","81.23.B – pozostałe sprzątanie","81.23.A"," – dezynfekcja, dezynsekcja, deratyzacja"],["41.20.Z","41.00.A – budynki mieszkalne","41.00.B"," – budynki niemieszkalne (hale, magazyny, biurowce)"],["52.29.A / B / C","52.26.Z – pozostała działalność wspomagająca transport","52.25.Z"," – logistyka, 52.31.Z – pośrednictwo w transporcie towarów"]].map(([a,b,c,d]) => <tr key={a}><td>{a}</td><td>{b}</td><td><strong>{c}</strong>{d}</td></tr>)}
            </tbody></table></div>
            <h3>Pułapka: ten sam numer, inne znaczenie</h3>
            <div className={styles.two}><p>Stary kod <strong>47.91.Z</strong> oznaczał sprzedaż przez Internet. W PKD 2025 ten sam numer istnieje, ale oznacza pośrednictwo w niewyspecjalizowanej sprzedaży detalicznej. System go nie zostawi: zgodnie z kluczem GUS wpisze zamiast niego 47.71.Z, czyli sprzedaż detaliczną odzieży. Sklep internetowy z elektroniką dostanie więc w KRS kod sklepu odzieżowego.</p><p><strong>85.51.Z</strong> – pozaszkolne formy edukacji sportowej oraz zajęć sportowych i rekreacyjnych – istnieje w obu klasyfikacjach, więc system go nie ruszy. Tyle że kluby fitness mają w PKD 2025 własną podklasę 93.13.Z. Spółka prowadząca klub fitness zostanie z kodem edukacyjnym, mimo że nikt niczego nie zmienił.</p></div>
        </div></section>

        <section className={styles.section}><div className={`${styles.container} ${styles.text}`}>
            <h2>Najprostszy test: czy Twój wpis w ogóle był aktualizowany</h2>
            <p>288 kodów PKD 2007 nie ma swojego numeru w PKD 2025. Nie znaczy to, że znikną – każdemu klucz przejścia przypisuje jakiś odpowiednik. Znaczy to co innego: <strong>jeżeli którykolwiek z nich figuruje dziś w dziale 3, wpis spółki na pewno nie był aktualizowany od wejścia w życie PKD 2025.</strong></p>
            <p>Najczęstsze w rejestrze spółek (brzmienie wg schematu klasyfikacji PKD 2007, załącznik do rozporządzenia Rady Ministrów z dnia 24 grudnia 2007 r., Dz.U. Nr 251 poz. 1885):</p>
            <div className={styles.table}><table><thead><tr><th>Kod</th><th>Dotychczasowe brzmienie</th></tr></thead><tbody>
              {[["41.10.Z","Realizacja projektów budowlanych związanych ze wznoszeniem budynków"],["45.11.Z","Sprzedaż hurtowa i detaliczna samochodów osobowych i furgonetek"],["46.51.Z","Sprzedaż hurtowa komputerów, urządzeń peryferyjnych i oprogramowania"],["52.29.C","Działalność pozostałych agencji transportowych"],["62.01.Z","Działalność związana z oprogramowaniem"],["62.02.Z","Działalność związana z doradztwem w zakresie informatyki"],["63.11.Z","Przetwarzanie danych; zarządzanie stronami internetowymi (hosting) i podobna działalność"],["64.92.Z","Pozostałe formy udzielania kredytów"],["68.10.Z","Kupno i sprzedaż nieruchomości na własny rachunek"],["69.20.Z","Działalność rachunkowo-księgowa; doradztwo podatkowe"],["70.22.Z","Pozostałe doradztwo w zakresie prowadzenia działalności gospodarczej i zarządzania"],["74.10.Z","Działalność w zakresie specjalistycznego projektowania"],["82.99.Z","Pozostała działalność wspomagająca prowadzenie działalności gospodarczej, gdzie indziej niesklasyfikowana"]].map(([code,name]) => <tr key={code}><td className={styles.code}>{code}</td><td>{name}</td></tr>)}
            </tbody></table></div>
        </div></section>

        <section className={styles.warm}><div className={`${styles.container} ${styles.text}`}>
            <h2>Najczęstsze pytania</h2>
            <div className={styles.faq}>
              {faqItems.map(({ question, answer }) => (
                <details key={question}>
                  <summary><h3>{question}</h3><ChevronDown size={22} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
        </div></section>

        <section className={styles.section}><div className={`${styles.container} ${styles.text}`}>
            <h2>Zobacz także</h2>
            <ul><li><Link href="/uslugi/zmiana-umowy-spolki-zoo">zmiana umowy spółki z o.o.</Link></li><li><Link href="/artykul/zmiana-przedmiotu-dzialalnosci-spolka-zoo">zmiana przedmiotu działalności spółki</Link></li><li><Link href="/uslugi">wszystkie usługi zmian w KRS</Link></li><li><Link href="/cennik">cennik</Link></li></ul>
        </div></section>

        <section className={styles.contact}><div className={`${styles.container} ${styles.formGrid}`}>
            <div className={styles.text}>
            <h2>Kontakt</h2>
            <p>Sprawdziłeś kody i chcesz, żeby rejestr opisywał to, czym spółka faktycznie się zajmuje? Napisz albo zadzwoń – ustalimy zakres i przygotujemy wniosek.</p>
            <div className={styles.contactLinks}><a href="tel:+48572234779" className={styles.phone}><Phone size={20} aria-hidden="true" />572 234 779</a><a href="mailto:biuro@zmianakrs.pl">biuro@zmianakrs.pl</a></div>
            </div>
            <div className={styles.contactForm}><InlineContactForm className="max-w-none" /></div>
        </div></section>
      </main>
      <Footer className={styles.footer} />
    </div>
  )
}
