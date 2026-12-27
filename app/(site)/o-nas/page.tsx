import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { brandName, organizationSchema, siteUrl } from "@/lib/seo"
import { Award, DollarSign, Globe } from "lucide-react"
import AboutMore from "./AboutMore"
import styles from "./o-nas.module.css"

const pagePath = "/o-nas"
const pageUrl = `${siteUrl}${pagePath}`

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "O nas - ZmianaKRS",
  url: pageUrl,
  publisher: organizationSchema,
  description:
    "Poznaj zespół ZmianaKRS — specjalistów ds. zmian wpisu w KRS i obsługi wniosków rejestrowych. Od lat wspieramy spółki w bezpiecznym i sprawnym przeprowadzeniu zmian w rejestrze.",
  mainEntityOfPage: pageUrl,
}

export const metadata: Metadata = {
  title: "O nas – Eksperci ds. zmian wpisu w KRS",
  description:
    "Poznaj zespół ZmianaKRS — specjalistów ds. zmian wpisu w KRS i obsługi wniosków rejestrowych. Od lat wspieramy spółki w bezpiecznym i sprawnym przeprowadzeniu zmian w rejestrze.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "O nas – Eksperci ds. zmian wpisu w KRS | ZmianaKRS",
    description:
      "Dowiedz się, jak pracujemy przy obsłudze zmian w KRS. Poznaj proces, wartości i doświadczenie zespołu ZmianaKRS.",
    url: pageUrl,
    siteName: brandName,
    images: [
      {
        url: `${siteUrl}/images/krs-services.png`,
        width: 1200,
        height: 630,
        alt: "Zespół ZmianaKRS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Poznaj ZmianaKRS – ekspertów ds. zmian wpisu w KRS",
    description: "Sprawdź, kto stoi za sukcesem setek obsłużonych zmian w KRS i jak wspieramy naszych klientów.",
    images: [`${siteUrl}/images/krs-services.png`],
  },
}

export default function AboutPage() {
  const seoSectionContent = `Kim jesteśmy – profesjonalna obsługa zmian w KRS dla spółek i biur rachunkowych

Jesteśmy zespołem specjalistów z wieloletnim doświadczeniem w obsłudze zmian w Krajowym Rejestrze Sądowym (KRS). Pomagamy spółkom prawa handlowego, fundacjom i stowarzyszeniom w szybkim, bezpiecznym i zgodnym z przepisami wprowadzaniu zmian do rejestru sądowego. Naszym celem jest uproszczenie całego procesu – od przygotowania wniosku o zmianę w KRS, przez sporządzenie uchwał i dokumentów, aż po skuteczne złożenie wniosku i uzyskanie wpisu zmian do KRS.

Specjalizujemy się w kompleksowej obsłudze wniosków KRS, w tym w elektronicznym zgłoszeniu zmian do KRS przez system S24. Doradzamy, jak zmienić dane w KRS, pomagamy przy zmianie zarządu w KRS, zmianie adresu siedziby spółki, PKD, kapitału zakładowego czy składu wspólników. Nasze usługi KRS dla spółek obejmują pełne wsparcie prawno-formalne i indywidualne podejście do każdej sprawy.

Nasze wartości:

Profesjonalizm i rzetelność

Terminowość i dbałość o każdy szczegół

Przejrzyste zasady współpracy

Pełna zgodność z obowiązującymi przepisami prawa

Indywidualne podejście do każdego klienta

Współpraca z biurami rachunkowymi

Wspieramy biura rachunkowe, które obsługują spółki wymagające zmian danych rejestrowych w KRS. Proponujemy partnerskie podejście, indywidualną wycenę i kompleksową obsługę wniosków KRS dla klientów biura rachunkowego. Współpraca z nami to pewność terminowego i prawidłowego zgłoszenia zmian do KRS.

Dlaczego warto nam zaufać?

Wieloletnie doświadczenie w obsłudze zmian w KRS

Specjalizacja w elektronicznym zgłaszaniu zmian do KRS przez system S24

Pełna obsługa dokumentów rejestrowych spółki

Atrakcyjne warunki współpracy dla biur rachunkowych

Dedykowane doradztwo na każdym etapie procesu

Skontaktuj się z nami, aby dowiedzieć się więcej o naszych usługach KRS dla spółek i biur rachunkowych. Zapewniamy profesjonalne, bezpieczne i wygodne rozwiązania dopasowane do Twoich potrzeb.`

  return (
    <div className={styles.page}>
      <Script id="onas-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <h1>Eksperci ds. zmian wpisu w KRS</h1>
              <h2 className={styles.subtitle}>Doświadczenie w obsłudze wniosków o zmianę wpisu w KRS i aktualizacji danych spółki w rejestrze</h2>
            </div>
            <div>
              <p>Jesteśmy zespołem specjalistów z ponad 10-letnim doświadczeniem w obsłudze formalności związanych z Krajowym Rejestrem Sądowym. Od lat wspieramy przedsiębiorców w całej Polsce w skutecznym i bezbłędnym składaniu wniosków o zmianę wpisu w KRS, aktualizacji danych spółki w rejestrze przedsiębiorców KRS oraz zgłoszeniach składanych elektronicznie w systemach PRS i S24. Przeprowadziliśmy już kilkaset postępowań rejestrowych, pomagając zarówno małym firmom, jak i dużym spółkom kapitałowym.</p>
              <p>Wiemy, że dla wielu przedsiębiorców zmiany w KRS bywają stresujące, czasochłonne i pełne niejasności. Dlatego stworzyliśmy zdalną usługę, która łączy kompleksową pomoc prawną, profesjonalną obsługę wniosków KRS oraz transparentny model rozliczeń. Naszym celem jest uproszczenie procedur i zagwarantowanie pełnego bezpieczeństwa prawnego na każdym etapie — od przygotowania dokumentów aż po uzyskanie wpisu zmian do rejestru przedsiębiorców KRS.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.container} ${styles.two}`}>
            <section aria-labelledby="zalozyciel">
              <h2 id="zalozyciel">Założyciel</h2>
              <p>Założycielem i twórcą portalu ZmianaKRS.pl jest radca prawny <strong>Krystian Karpiuk</strong> (OIRP w Poznaniu, nr wpisu PZ-2634). Zajmuje się prawem spółek i zmianami w KRS. Jest autorem artykułów o spółkach i reformie PKD 2025 w mediach branżowych.</p>
              <p className={styles.links}>
                <a href="https://kancelaria-karpiuk.pl" target="_blank" rel="noopener">Kancelaria Radcy Prawnego</a>
                <a href="https://www.linkedin.com/in/krystian-karpiuk-77633b2b" target="_blank" rel="noopener">LinkedIn</a>
              </p>
            </section>
            <section aria-labelledby="nasze-publikacje">
              <h2 id="nasze-publikacje">Nasze publikacje</h2>
              <p>Artykuły radcy prawnego Krystiana Karpiuka w mediach branżowych: Buduj E-Commerce, Transport Manager, ITwiz, Wiadomości Handlowe i Inżynier Budownictwa.</p>
              <Link href="/publikacje" className={styles.primary}>Zobacz publikacje →</Link>
            </section>
          </div>
        </section>

        <section className={styles.tinted}>
          <div className={styles.container}>
            <h2>Dlaczego warto nam zaufać w procesie zmiany zarządu w KRS?</h2>
            <div className={styles.three}>
              <div className={styles.card}>
                <span className={styles.icon}><Award size={22} aria-hidden="true" /></span>
                <h3>Setki zrealizowanych spraw</h3>
                <p>Nie jesteśmy teoretykami. Obsłużyliśmy już kilkaset wniosków o zmianę wpisu w KRS — od prostych zmian adresu,
                        przez zmiany PKD, zarządu, aż po skomplikowane przekształcenia spółek. To praktyka ukształtowała nasze
                        podejście: ma być szybko, skutecznie i bezpiecznie.</p>
              </div>
              <div className={styles.card}>
                <span className={styles.icon}><Globe size={22} aria-hidden="true" /></span>
                <h3>Obsługa zdalna, bez względu na lokalizację</h3>
                <p>Działamy w pełni zdalnie, co oznacza, że możesz zlecić nam obsługę swojego wniosku niezależnie od miejsca, w
                        którym prowadzisz działalność. Dokumenty przygotujemy elektronicznie, wniosek złożymy online – Ty nie musisz
                        nawet wychodzić z biura.</p>
              </div>
              <div className={styles.card}>
                <span className={styles.icon}><DollarSign size={22} aria-hidden="true" /></span>
                <h3>Przejrzysty system rozliczeń</h3>
                <p>Nie lubimy ukrytych kosztów ani niejasnych umów. Nasze{" "}
                        <Link href="/uslugi">
                          usługi KRS
                        </Link>{" "}
                        są wyceniane w sposób jasny i zrozumiały, dzięki czemu od razu wiesz, jaki będzie koszt zmiany wpisu w KRS w
                        Twojej sprawie. Obsługa zmiany wpisu w KRS kosztuje od 499 zł netto. Szczegóły znajdziesz w{" "}
                        <Link href="/cennik">
                          cenniku usług KRS
                        </Link>
                        . Jeśli potrzebujesz więcej –{" "}
                        <Link href="/kontakt">
                          skontaktuj się z nami
                        </Link>{" "}
                        i przygotujemy ofertę dostosowaną do Twojej sytuacji.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className={styles.container}>
            <h3>Z nami zmiana wpisu w KRS to formalność</h3>
            <div className={styles.two}>
              <p>Jeśli zależy Ci na szybkiej, rzetelnej i wygodnej obsłudze zmian w KRS — w tym zmiany danych spółki w KRS —
                    jesteśmy do Twojej dyspozycji. Zapewniamy kompleksową pomoc przy wpisie do KRS, profesjonalne wsparcie merytoryczne
                    oraz realne odciążenie Cię od żmudnych procedur. Sprawdź nasze{" "}
                    <Link href="/uslugi">
                      usługi zmian wpisu w KRS
                    </Link>{" "}
                    i poznaj szczegóły{" "}
                    <Link href="/cennik">
                      cennika obsługi wniosków KRS
                    </Link>
                    .</p>
              <p><Link
                      href="/kontakt"
                    >
                      Skontaktuj się z nami
                    </Link>{" "}
                    i przekonaj się, że wniosek o zmianę wpisu w KRS — również gdy zastanawiasz się, jak zmienić dane w KRS — nie
                    musi być trudny ani czasochłonny. My zajmiemy się formalnościami — Ty możesz zająć się prowadzeniem biznesu.</p>
            </div>
          </div>
        </section>

        <AboutMore title="Więcej o naszych usługach KRS" content={seoSectionContent} />
      </main>

      <Footer className={styles.footer} />
    </div>
  )
}
