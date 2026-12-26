import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { pageMetadata, personSchema, siteUrl } from "@/lib/seo"

const opis =
  "Artykuły radcy prawnego Krystiana Karpiuka w mediach branżowych oraz analizy i poradniki ZmianaKRS.pl."

export const metadata: Metadata = pageMetadata({
  title: "Nasze publikacje",
  description: opis,
  path: "/publikacje",
})

const publikacje = [
  {
    wydawca: "Buduj E-Commerce",
    data: "2026-12-02",
    dataOpis: "2 grudnia 2026",
    tytul: "PKD 2025 w e-commerce. Skutki reformy w pigułce",
    opis: "Jak nowe kody opisują sklepy, marketplace’y i porównywarki. W listopadowej próbie 46 z 60 spółek nadal miało stare kody.",
    href: "https://budujecommerce.pl/prawo-i-podatki/pkd-2025-w-ecommerce-zmiana-kodow",
  },
  {
    wydawca: "Transport Manager",
    data: "2026-11-16",
    dataOpis: "16 listopada 2026",
    tytul: "Reforma PKD 2025 w transporcie, spedycji i logistyce",
    opis: "Jak automatyczna zmiana kodów PKD wpłynie na transport, spedycję i logistykę.",
    href: "https://transport-manager.pl/artykuly/eforma-pkd-2025-w-transporcie-spedycji-i-logistyce",
    dostep: "Pełny tekst w prenumeracie.",
  },
  {
    wydawca: "ITwiz",
    data: "2026-11-09",
    dataOpis: "9 listopada 2026",
    tytul: "Branże IT i e-commerce z nieaktualnymi kodami PKD. Automatyczna migracja może zaskoczyć firmy",
    opis: "Co może wpisać automat firmom zajmującym się cyberbezpieczeństwem, oprogramowaniem i produkcją gier.",
    href: "https://itwiz.pl/branze-it-i-e-commerce-z-nieaktualnymi-kodami-pkd-automatyczna-migracja-moze-zaskoczyc-firmy/",
  },
  {
    wydawca: "Wiadomości Handlowe",
    data: "2026-11-03",
    dataOpis: "3 listopada 2026",
    tytul: "Zamieszanie z reformą PKD. Elektromarkety lada chwila „staną się” sprzedawcami odzieży!",
    opis: "Na przykładzie kodu 47.91.Z pokazujemy, dlaczego po migracji kod sklepu może wskazywać zupełnie inny asortyment.",
    href: "https://www.wiadomoscihandlowe.pl/e-commerce-i-e-grocery/wielka-reforma-pkd-elektromarkety-lada-chwila-stana-sie-sprzedawcami-odziezy-2539150",
  },
  {
    wydawca: "Inżynier Budownictwa",
    data: "2026-10-27",
    dataOpis: "27 października 2026",
    tytul: "PKD w branży budowlanej. Czas na aktualizację kodów do końca 2026 roku",
    opis: "Przykłady z budownictwa oraz wynik badania dziesięciu firm z wykazu PZPB.",
    href: "https://inzynierbudownictwa.pl/pkd-w-branzy-budowlanej-czas-na-aktualizacje-kodow-do-konca-2026-roku/",
  },
]

const materialy = [
  { href: "/artykul/pkd-2025-raport-listopad-2026", label: "PKD 2025. Stan wpisów w KRS na listopad 2026 r. Badanie czterech branż" },
  { href: "/artykul/pkd-2025-transport-spedycja-logistyka", label: "PKD 2025 w transporcie i logistyce" },
  { href: "/artykul/jak-sprawdzic-kody-pkd-spolki-w-krs", label: "Jak sprawdzić kody PKD swojej spółki" },
]

const uslugi = [
  { href: "/uslugi/zmiana-zarzadu-spolki-zoo", label: "Zmiana zarządu" },
  { href: "/uslugi/zmiana-wspolnika-spolki-zoo", label: "Zmiana wspólników" },
  { href: "/uslugi/zmiana-adresu-spolki-zoo", label: "Zmiana adresu lub siedziby" },
  { href: "/uslugi/zmiana-umowy-spolki-zoo", label: "Zmiana umowy spółki" },
  { href: "/uslugi/prokurent-krs", label: "Wpis prokurenta" },
  { href: "/uslugi/zmiana-kodow-pkd", label: "Zmiana kodów PKD" },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/publikacje`,
  name: "Nasze publikacje",
  description: opis,
  url: `${siteUrl}/publikacje`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: personSchema,
  hasPart: publikacje.map((p) => ({
    "@type": "Article",
    headline: p.tytul,
    url: p.href,
    datePublished: p.data,
    author: { "@id": personSchema["@id"] },
    publisher: { "@type": "Organization", name: p.wydawca },
  })),
}

const link =
  "text-[#20376F] decoration-slate-400 underline-offset-4 hover:underline hover:text-[#20376F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7A944]"

export default function PublikacjePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#111E41]">
      <Script id="publikacje-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>
      <Navbar />
      <main>
        <header className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-20">
          <h1 className="font-serif text-5xl font-normal leading-none tracking-tight sm:text-7xl">Nasze publikacje</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Artykuły radcy prawnego Krystiana Karpiuka o spółkach, KRS i reformie PKD 2025.
          </p>
        </header>

        <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 sm:pb-20">
          <h2 className="border-t border-slate-400 pt-4 text-sm font-semibold uppercase tracking-widest">W mediach branżowych</h2>
          <ul className="divide-y divide-slate-300">
            {publikacje.map((p, index) => (
              <li key={p.href} className={index === 0 ? "py-8 sm:py-12" : "py-6 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-8 sm:py-8"}>
                <p className={index === 0 ? "flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm" : "flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm sm:flex-col"}>
                  <strong className="font-semibold">{p.wydawca}</strong>
                  <time className="text-slate-600" dateTime={p.data}>{p.dataOpis}</time>
                </p>
                <div className={index === 0 ? "mt-3" : "mt-3 sm:mt-0"}>
                  <h3 className={index === 0 ? "font-serif text-4xl leading-tight tracking-tight sm:text-5xl" : "font-serif text-2xl leading-tight sm:text-3xl"}>
                    <a href={p.href} target="_blank" rel="noopener" className="group flex items-baseline justify-between gap-5 rounded-sm hover:text-[#3459A2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      <span className="max-w-3xl">{p.tytul}</span>
                      <span aria-hidden="true" className="shrink-0 font-sans text-xl text-slate-500 group-hover:text-[#3459A2]">↗</span>
                    </a>
                  </h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{p.opis}</p>
                  {p.dostep && <p className="mt-2 text-sm italic text-slate-600">{p.dostep}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#EEECE7]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">Analizy i poradniki ZmianaKRS</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-[#3459A2]">
              {materialy.map((m) => (
                <li key={m.href}><Link href={m.href} className={link}>{m.label}</Link></li>
              ))}
              <li><Link href="/uslugi/zmiana-kodow-pkd#wyszukiwarka" className={link}>Sprawdź swój kod PKD w wyszukiwarce</Link></li>
            </ul>
          </div>
        </section>

        <section className="bg-[#111E41] text-white">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
            <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">Zleć zmianę w KRS</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#EEF2F9]">
              Przygotujemy dokumenty i złożymy wniosek do KRS w imieniu spółki.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {uslugi.map((u) => (
                <li key={u.href}>
                  <Link href={u.href} className="flex min-h-[52px] items-center justify-between border-b border-white/25 py-3 font-semibold text-white transition hover:border-[#E7A944]">
                    {u.label}<span aria-hidden="true" className="ml-3 text-[#E7A944]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/kontakt" className="mt-8 inline-flex min-h-[52px] items-center rounded-md bg-[#E7A944] px-7 py-3 text-lg font-bold text-[#111E41] transition hover:brightness-95">
              Opisz sprawę
            </Link>
          </div>
        </section>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}
