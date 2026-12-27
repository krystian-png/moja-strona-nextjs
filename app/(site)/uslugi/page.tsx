import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"
import type { ReactNode } from "react"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import LandingServices from "@/components/services/LandingServices"
import InlineContactForm from "./_components/InlineContactForm"
import styles from "./uslugi.module.css"
import { brandName, organizationSchema, siteUrl } from "@/lib/seo"
import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  Building,
  Check,
  Clock,
  FileSearch,
  FileText,
  RefreshCw,
  Shield,
  Users,
} from "lucide-react"

const pagePath = "/uslugi"
const pageUrl = `${siteUrl}${pagePath}`

type MainService = {
  title: string
  description: string
  price: string
  features: string[]
  included?: string[]
  note?: string
  popular?: boolean
  icon: LucideIcon
}

type Benefit = {
  icon: LucideIcon
  title: string
  description: string
}

const mainServices: MainService[] = [
  {
    title: "Zmiana wpisu w KRS",
    description:
      "Składanie wniosków o zmianę w KRS może być czasochłonne i pełne pułapek formalnych. My robimy to za Ciebie – zgodnie z obowiązującymi przepisami, ograniczając ryzyko błędów i opóźnień.",
    price: "od 499 zł netto",
    features: [
      "Zmiany zarządu (powołanie, odwołanie, rezygnacja)",
      "Zmiany adresu siedziby spółki",
      "Zmiany przedmiotu działalności (PKD)",
      "Zmiany wspólników (zbycie udziałów)",
      "Zmiany sposobu reprezentacji spółki",
      "Aktualizacji listy wspólników",
      "Wpisania lub zmiany prokurenta",
    ],
    included: [
      "Przygotowanie lub sprawdzenie dokumentów do KRS",
      "Opracowanie kompletnego wniosku o zmianę wpisu",
      "Złożenie wniosku elektronicznie przez PRS",
      "Bieżąca komunikacja z sądem",
    ],
    popular: true,
    icon: RefreshCw,
  },
  {
    title: "Zakładanie spółek z o.o. przez S24",
    description:
      "Dla prostych struktur właścicielskich i standardowych umów spółki, system S24 umożliwia szybkie założenie spółki online.",
    price: "od 799 zł netto",
    features: [
      "Przygotowanie wszystkich wymaganych dokumentów",
      "Zakładanie wniosku w systemie S24",
      "Przesyłanie do podpisu przez wspólników",
      "Instrukcje podpisu i opłacenia dokumentów",
    ],
    note:
      "Klienci muszą posiadać konta w systemie S24 i profil zaufany / podpis kwalifikowany",
    icon: FileText,
  },
  {
    title: "Zakładanie spółek z o.o. przez notariusza",
    description:
      "Dla klientów, którzy potrzebują niestandardowej umowy spółki, rekomendujemy zakładanie spółki z o.o. w formie aktu notarialnego.",
    price: "od 1 199 zł netto",
    features: [
      "Przygotowanie wszystkich dokumentów prawnych",
      "Wsparcie w projektowaniu umowy spółki",
      "Organizacja spotkania z notariuszem",
      "Składanie wniosku w KRS po podpisaniu aktu",
    ],
    included: [
      "Przygotowanie dokumentów do notariusza",
      "Opracowanie projektu umowy spółki",
      "Złożenie wniosku o wpis do KRS",
      "Otrzymanie zaświadczeń o wpisie",
    ],
    icon: Building,
  },
]

const urgentService = {
  title: "Zmiana kodów PKD w KRS",
  description:
    "Po 31 grudnia 2026 r. system wymieni kody sam — a przy części z nich wybierze za spółkę. Sprawdź w wyszukiwarce, co dostanie Twoja spółka.",
  price: "799 zł netto",
  icon: FileSearch,
}

const benefits: Benefit[] = [
  {
    icon: Clock,
    title: "Oszczędność czasu",
    description:
      "Zajmujemy się wszystkimi formalnościami, dzięki czemu możesz skupić się na prowadzeniu swojego biznesu.",
  },
  {
    icon: Shield,
    title: "Pewność prawna",
    description:
      "Wszystkie dokumenty są przygotowywane zgodnie z aktualnymi przepisami prawa.",
  },
  {
    icon: Users,
    title: "Doświadczenie",
    description:
      "Wieloletnie doświadczenie w obsłudze KRS przekłada się na profesjonalną realizację zleceń.",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["Service", "ProfessionalService"],
  name: "Profesjonalne usługi zmian wpisu w KRS",
  url: pageUrl,
  description:
    "Kompleksowa obsługa wniosków o zmianę wpisu w KRS wraz z zakładaniem spółek z o.o.",
  serviceType: "Usługi zmian wpisu w KRS i obsługa wniosków KRS dla spółek",
  areaServed: {
    "@type": "Country",
    name: "Polska",
  },
  provider: organizationSchema,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Zakres usług KRS",
    itemListElement: mainServices.map((service) => ({
      "@type": "Offer",
      name: service.title,
      description: service.description,
    })),
  },
}

export const metadata: Metadata = {
  title:
    "Usługi zmian wpisu w KRS dla spółek – obsługa wniosków KRS",
  description:
    "Profesjonalne usługi zmian wpisu w KRS dla spółek – przygotowanie dokumentów, obsługa wniosków KRS i zakładanie spółek z o.o. Zajmujemy się zmianą danych spółki w KRS od analizy dokumentów po wpis zmian do rejestru.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Usługi zmian wpisu w KRS dla spółek – obsługa wniosków KRS | ZmianaKRS",
    description:
      "Kompleksowa obsługa wniosków o zmianę wpisu w KRS oraz rejestracji spółek z o.o.",
    url: pageUrl,
    siteName: brandName,
    images: [
      {
        url: `${siteUrl}/images/krs-services.png`,
        width: 1200,
        height: 630,
        alt: "Usługi ZmianaKRS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Usługi zmian wpisu w KRS dla spółek – obsługa wniosków KRS",
    description:
      "Dowiedz się, jak wspieramy spółki w zmianach wpisu w KRS, rejestracji spółek i przygotowaniu dokumentów zgromadzeń.",
    images: [`${siteUrl}/images/krs-services.png`],
  },
}


function OfferHead({ icon: Icon, title, price }: { icon: LucideIcon; title: string; price: string }) {
  return (
    <div className={styles.offerHead}>
      <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
      <div>
        <h3>{title}</h3>
        <div className={styles.price}>{price}</div>
      </div>
    </div>
  )
}

function OfferActions({ href, label }: { href: string; label: string }) {
  return (
    <div className={styles.actions}>
      <Link href="#formularz" className={styles.primary}>Wyślij zapytanie</Link>
      <Link href={href}>{label}</Link>
    </div>
  )
}

function Item({ children }: { children: ReactNode }) {
  return <li><Check size={18} aria-hidden="true" /><span>{children}</span></li>
}

export default function ServicesPage() {
  const popularService = mainServices[0]

  return (
    <div className={styles.page}>
      <Script id="services-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <h1>Profesjonalne usługi zmian wpisu w KRS dla spółek</h1>
              <h2 className={styles.subtitle}>Kompleksowa obsługa wniosków o zmianę wpisu w KRS dla spółek i biur rachunkowych</h2>
            </div>
            <div>
              <p>Niezależnie od tego, czy potrzebujesz zmienić wpis w KRS czy założyć nową spółkę z ograniczoną odpowiedzialnością, zapewniamy kompleksową obsługę prawną dopasowaną do Twoich potrzeb.</p>
              <p>Profesjonalne wsparcie w zakresie rejestracji spółek i zmian w Krajowym Rejestrze Sądowym.</p>
            </div>
          </div>
        </section>

        <LandingServices title="Najczęściej wybierane usługi" />

        <section className={styles.section}>
          <div className={`${styles.container} ${styles.offers}`}>
            <div className={styles.offer}>
              <OfferHead icon={urgentService.icon} title={urgentService.title} price={urgentService.price} />
              <p>{urgentService.description}</p>
              <OfferActions href="/uslugi/zmiana-kodow-pkd" label="Sprawdź szczegóły usługi →" />
            </div>

            <div className={`${styles.offer} ${styles.popular}`}>
              {popularService.popular && <span className={styles.badge}>Najpopularniejsze</span>}
              <OfferHead icon={popularService.icon} title={popularService.title} price={popularService.price} />
              <p>{popularService.description}</p>
              <div className={styles.lists}>
                <div>
                  <h4>Oferujemy pomoc w zakresie:</h4>
                  <ul>
                    <Item><Link href="/uslugi/zmiana-zarzadu-spolki-zoo">Zmiany zarządu (powołanie, odwołanie, rezygnacja)</Link></Item>
                    <Item><Link href="/uslugi/zmiana-adresu-spolki-zoo">Zmiany adresu siedziby spółki</Link></Item>
                    <Item><Link href="/uslugi/zmiana-kodow-pkd">Zmiany przedmiotu działalności (PKD)</Link></Item>
                    <Item><Link href="/uslugi/zmiana-wspolnika-spolki-zoo">Zmiany wspólników (zbycie udziałów)</Link></Item>
                    <Item><Link href="/uslugi/zmiana-umowy-spolki-zoo">Zmiany sposobu reprezentacji spółki</Link></Item>
                    <Item><Link href="/uslugi/zmiana-wspolnika-spolki-zoo">Aktualizacji listy wspólników</Link></Item>
                    <Item><Link href="/uslugi/prokurent-krs">Wpis, zmiana lub wykreślenie prokurenta</Link></Item>
                  </ul>
                </div>
                <div>
                  <h4>W cenie usługi:</h4>
                  <ul>
                    <Item>Przygotowanie lub sprawdzenie dokumentów do KRS</Item>
                    <Item>Opracowanie kompletnego wniosku o zmianę wpisu</Item>
                    <Item>Złożenie wniosku elektronicznie przez PRS</Item>
                    <Item>Bieżąca komunikacja z sądem</Item>
                  </ul>
                </div>
              </div>
              <OfferActions href="/cennik" label="Zobacz cennik →" />
            </div>

            {mainServices.slice(1, 3).map((service) => (
              <div key={service.title} className={`${styles.offer} ${styles.half}`}>
                <OfferHead icon={service.icon} title={service.title} price={service.price} />
                <p>{service.description}</p>
                <div>
                  <h4>Oferujemy pomoc w zakresie:</h4>
                  <ul>{service.features.map((feature) => <Item key={feature}>{feature}</Item>)}</ul>
                </div>
                {service.included && (
                  <div>
                    <h4>W cenie usługi:</h4>
                    <ul>{service.included.map((item) => <Item key={item}>{item}</Item>)}</ul>
                  </div>
                )}
                {service.note && <p className={styles.note}><strong>Uwaga:</strong> {service.note}</p>}
                <OfferActions href="/cennik" label="Zobacz cennik →" />
              </div>
            ))}
          </div>
        </section>

        <section id="formularz" className={styles.contact} aria-labelledby="formularz-heading">
          <div className={`${styles.container} ${styles.contactGrid}`}>
            <div>
              <h2 id="formularz-heading">Zapytaj o realizację usługi</h2>
              <p>Opisz, czego potrzebujesz. Odpowiemy i przedstawimy dalsze kroki.</p>
            </div>
            <div className={styles.contactForm}><InlineContactForm className="max-w-none" /></div>
          </div>
        </section>

        <section className={styles.warm}>
          <div className={styles.container}>
            <h2>Jak działamy</h2>
            <p>Zdajemy sobie sprawę, jak czasochłonne i skomplikowane mogą być formalności związane ze zgłaszaniem zmian do KRS lub zakładaniem spółki. Dlatego nasz proces obsługi jest przejrzysty, zdalny i wygodny, niezależnie od miejsca zamieszkania klienta. Poniżej opisujemy krok po kroku, jak wygląda współpraca z nami.</p>
            <ol className={styles.steps}>
              <li>
                <span className={styles.number}>1</span>
                <div><h3>Kontakt z nami</h3><p>Skontaktuj się z nami telefonicznie, mailowo lub przez formularz kontaktowy. Wstępnie przedstaw nam, czego potrzebujesz – np. czy chodzi o zmianę wpisu w KRS, przygotowanie dokumentów, czy może założenie spółki.</p></div>
              </li>
              <li>
                <span className={styles.number}>2</span>
                <div><h3>Ustalenie zakresu usługi</h3><p>W odpowiedzi otrzymasz:</p> <ul> <li>krótką analizę Twojej sytuacji</li> <li> rekomendację najlepszego rozwiązania (np. zmiana zarządu, adresu, umowy spółki, rejestracja spółki z o.o.) </li> <li>dokładną wycenę usługi w oparciu o rzeczywisty zakres czynności</li> </ul> <p> Wszystko klarownie i bez ukrytych kosztów – obsługa zmiany wpisu w KRS kosztuje od 499 zł netto. </p></div>
              </li>
              <li>
                <span className={styles.number}>3</span>
                <div><h3>Opłacenie faktury</h3><p>Po potwierdzeniu zakresu usługi i akceptacji warunków przesyłamy Ci fakturę do opłacenia. Po zaksięgowaniu płatności – przystępujemy do działania.</p></div>
              </li>
              <li>
                <span className={styles.number}>4</span>
                <div><h3>Realizacja usługi – trzy możliwe ścieżki</h3></div>
              </li>
            </ol>
            <div className={styles.three}>
              <div className={styles.option}><h4>Opcja A: Rejestracja lub zmiana przez system S24</h4><p>Jeśli posiadasz konto w systemie S24 oraz profil zaufany lub podpis kwalifikowany:</p> <ul> <li>przygotowujemy wniosek i dokumenty</li> <li>konfigurujemy je w systemie S24 i udostępniamy Ci do podpisu</li> <li>instruujemy krok po kroku, jak podpisać i opłacić wniosek</li> </ul> <p>Całość odbywa się online, bez konieczności wysyłania dokumentów pocztą.</p></div>
              <div className={styles.option}><h4>Opcja B: Masz już dokumenty – my składamy wniosek w PRS</h4><p>Jeśli posiadasz już komplet podpisanych dokumentów, wystarczy:</p> <ul> <li>podpisać nasze pełnomocnictwo (wzór otrzymasz od nas)</li> <li>przesłać komplet dokumentów wraz z pełnomocnictwem kurierem lub pocztą</li> </ul> <p> My zajmiemy się resztą – przygotujemy wniosek i złożymy go w Twoim imieniu przez Portal Rejestrów Sądowych (PRS). </p></div>
              <div className={styles.option}><h4>Opcja C: Potrzebujesz dokumentów – my je przygotujemy</h4><p>Jeśli potrzebujesz pomocy w przygotowaniu dokumentów:</p> <ul> <li>przygotowujemy zamówione dokumenty zgodnie z Twoją sytuacją prawną</li> <li>przesyłamy je elektronicznie do sprawdzenia i podpisania</li> <li>po podpisaniu – odsyłasz nam komplet dokumentów i pełnomocnictwo</li> </ul> <p>Na podstawie otrzymanych materiałów przygotowujemy i składamy wniosek do KRS.</p></div>
            </div>
            <div className={styles.closing}>
              <h3>Profesjonalna obsługa, zdalnie, z dowolnego miejsca</h3>
              <p>Niezależnie od wybranej ścieżki, zapewniamy:</p> <ul> <li>kompletną obsługę zgłoszenia zmiany w KRS lub rejestracji spółki</li> <li>dostępność zdalną – możesz skorzystać z naszych usług z dowolnego miejsca w Polsce</li> <li>kontakt mailowy i telefoniczny na każdym etapie</li> <li>pomoc w uzupełnieniu dokumentów w razie wezwania przez sąd</li> </ul>
            </div>
          </div>
        </section>

        <section className={styles.tinted}>
          <div className={styles.container}>
            <h2>Dlaczego warto?</h2>
            <div className={`${styles.three} ${styles.benefits}`}>
              {benefits.map(({ icon: Icon, title, description }) => (
                <div key={title}>
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <Link href="#formularz" className={styles.primary}>Wyślij zapytanie <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <Footer className={styles.footer} />
    </div>
  )
}
