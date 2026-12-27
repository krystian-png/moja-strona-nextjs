import type { Metadata } from "next"
import Script from "next/script"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { brandName, organizationSchema, siteUrl } from "@/lib/seo"
import { Calculator, Clock, FileText, TrendingUp, Users } from "lucide-react"

import InlineContactForm from "../uslugi/_components/InlineContactForm"
import styles from "./ksiegowi.module.css"

const pageUrl = `${siteUrl}/ksiegowi`

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Obsługa zmian KRS dla biur rachunkowych",
  url: pageUrl,
  provider: organizationSchema,
  serviceType: "White-label KRS filing",
  audience: {
    "@type": "Audience",
    audienceType: "Biura rachunkowe i kancelarie",
  },
}

export const metadata: Metadata = {
  title: "Obsługa KRS dla biur rachunkowych – współpraca B2B",
  description:
    "Profesjonalne wsparcie w zmianach wpisów KRS dla biur rachunkowych. Przejmujemy formalności rejestrowe Twoich klientów – dokumenty, wnioski, kontakt z sądem. Sprawdź warunki współpracy.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Obsługa KRS dla biur rachunkowych – współpraca B2B | ZmianaKRS",
    description:
      "Profesjonalne wsparcie w zmianach wpisów KRS dla biur rachunkowych. Przejmujemy formalności rejestrowe Twoich klientów – dokumenty, wnioski, kontakt z sądem. Sprawdź warunki współpracy.",
    url: pageUrl,
    siteName: brandName,
    images: [
      {
        url: `${siteUrl}/images/krs-services.png`,
        width: 1200,
        height: 630,
        alt: "Obsługa zmian KRS dla biur rachunkowych",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Obsługa KRS dla biur rachunkowych – współpraca B2B | ZmianaKRS",
    description:
      "Profesjonalne wsparcie w zmianach wpisów KRS dla biur rachunkowych. Przejmujemy formalności rejestrowe Twoich klientów – dokumenty, wnioski, kontakt z sądem. Sprawdź warunki współpracy.",
    images: [`${siteUrl}/images/krs-services.png`],
  },
}

const accountantBenefits = [
  {
    icon: Calculator,
    title: "Skupić się na księgowości i doradztwie podatkowym",
    description:
      "Powierzając nam trudne i czasochłonne formalności rejestrowe, możecie się skupić na tym, co robicie najlepiej.",
  },
  {
    icon: FileText,
    title: "Zapewnić klientom profesjonalną obsługę prawną",
    description:
      "Dzięki naszemu wsparciu Wasi klienci ograniczą ryzyko błędów i opóźnień w procedurach KRS.",
  },
  {
    icon: Users,
    title: "Zachować dobre relacje z klientami",
    description:
      "Klienci otrzymają kompleksową pomoc, a jednocześnie nie będą obarczać Was dodatkowymi obowiązkami.",
  },
  {
    icon: TrendingUp,
    title: "Zyskać wiarygodnego partnera",
    description:
      "Możecie liczyć na łatwą i szybką komunikację w każdej sprawie dotyczącej wpisów do KRS.",
  },
]

const trustReasons = [
  {
    icon: FileText,
    title: "Wieloletnie doświadczenie",
    description:
      "Posiadamy wieloletnie doświadczenie w obsłudze wpisów do KRS i na bieżąco śledzimy zmiany w przepisach prawa spółek.",
  },
  {
    icon: Clock,
    title: "Szybka i skuteczna obsługa",
    description:
      "Prowadzimy całą procedurę sprawnie i kompleksowo – od przygotowania dokumentów po złożenie wniosku i prowadzenie sprawy przed sądem rejestrowym.",
  },
  {
    icon: TrendingUp,
    title: "Transparentność i elastyczność",
    description:
      "Działamy transparentnie i elastycznie – proponujemy korzystne warunki współpracy dostosowane do potrzeb biur księgowych.",
  },
  {
    icon: Users,
    title: "Pełna komunikacja",
    description:
      "Dbamy o pełną komunikację – na bieżąco informujemy o statusie sprawy i jesteśmy dostępni dla Was i Waszych klientów.",
  },
]

const cooperationProcess = [
  {
    step: "1",
    title: "Polecacie nas swoim klientom",
    description: "Którzy potrzebują pomocy w zmianach wpisu KRS",
  },
  {
    step: "2",
    title: "My zajmujemy się całą procedurą",
    description:
      "Analizujemy dokumenty, przygotowujemy wniosek, składamy go do sądu i monitorujemy postępowanie",
  },
  {
    step: "3",
    title: "Informujemy o postępach",
    description: "Przekazujemy gotowe dokumenty do archiwizacji lub dalszego wykorzystania",
  },
  {
    step: "4",
    title: "Wy skupiacie się na swojej pracy",
    description:
      "Możecie skupić się na swoich obowiązkach, a Wasi klienci otrzymują profesjonalną obsługę",
  },
]

export default function AccountantsPage() {
  return (
    <div className={styles.page}>
      <Script id="ksiegowi-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <h1>Współpraca z biurami rachunkowymi</h1>
            <p className={styles.lead}>Profesjonalne wsparcie w zakresie wpisów do KRS. Pozwól nam zająć się formalnościami, podczas gdy Ty skupiasz się na księgowości.</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.container} ${styles.split}`}>
            <h2>Problem, który dobrze znacie</h2>
            <div>
              <p>Wielu klientów uważa, że formalności związane ze zmianami wpisów w Krajowym Rejestrze Sądowym (KRS) – zmiana adresu, aktualizacja kodów PKD, zmiana zarządu czy inne modyfikacje – powinny być wliczone w usługi księgowe i niechętnie płaci za nie dodatkowo.</p>
              <p>Z kolei dla Was, jako biura, wykonywanie tych czynności „po kosztach” lub bez odpowiedniego wynagrodzenia to nie tylko strata czasu, ale i ryzyko błędów oraz odpowiedzialności prawnej, zwłaszcza jeśli nie macie specjalistycznej wiedzy w zakresie prawa spółek i procedur rejestrowych.</p>
            </div>
          </div>
        </section>

        <section className={styles.tinted}>
          <div className={styles.container}>
            <h2>Nasze rozwiązanie – profesjonalne wsparcie</h2>
            <p>Oferujemy Państwu <strong>kompleksową obsługę wpisów i zmian w KRS</strong>, która pozwoli Wam:</p>
            <div className={styles.cards}>
              {accountantBenefits.map(({ icon: Icon, title, description }) => (
                <div key={title} className={styles.card}>
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h3 className={styles.sectionTitle}>Dlaczego warto nam zaufać?</h3>
            <div className={styles.reasons}>
              {trustReasons.map(({ icon: Icon, title, description }) => (
                <div key={title} className={styles.reason}>
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.warm}>
          <div className={styles.container}>
            <h2>Jak wygląda współpraca?</h2>
            <p>Proces współpracy jest prosty i przejrzysty. Oto jak to działa:</p>
            <div className={styles.steps}>
              {cooperationProcess.map((step) => (
                <div key={step.step} className={styles.step}>
                  <div className={styles.number}>{step.step}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <section className={styles.contact}>
        <div className={`${styles.container} ${styles.contactGrid}`}>
          <div>
            <h2>Zainteresowany współpracą?</h2>
            <p>Napisz do nas — omówimy warunki i zakres współpracy dopasowany do potrzeb Twojego biura.</p>
          </div>
          <div className={styles.contactForm}><InlineContactForm className="w-full" /></div>
        </div>
      </section>

      <Footer className={styles.footer} />
    </div>
  )
}
