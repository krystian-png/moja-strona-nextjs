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
  "text-[#3459A2] underline underline-offset-4 hover:text-[#20376F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7A944]"

export default function PublikacjePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#111E41]">
      <Script id="publikacje-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Nasze publikacje</h1>
        <p className="mt-4 text-lg leading-relaxed">
          Artykuły radcy prawnego Krystiana Karpiuka o spółkach, KRS i reformie PKD 2025.
        </p>

        <h2 className="mt-10 text-2xl font-bold">W mediach branżowych</h2>
        <ul className="mt-4 space-y-4">
          {publikacje.map((p) => (
            <li key={p.href} className="rounded-lg border border-[#DCE6F6] bg-white p-5 sm:p-6">
              <p className="text-sm text-[#20376F]">
                <strong>{p.wydawca}</strong> · <time dateTime={p.data}>{p.dataOpis}</time>
              </p>
              <h3 className="mt-1 text-lg font-bold leading-snug">
                <a href={p.href} target="_blank" rel="noopener" className={link}>{p.tytul}</a>
              </h3>
              <p className="mt-2 leading-relaxed">{p.opis}</p>
              {p.dostep && <p className="mt-2 text-sm font-semibold text-[#20376F]">{p.dostep}</p>}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-2xl font-bold">Analizy i poradniki ZmianaKRS</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          {materialy.map((m) => (
            <li key={m.href}><Link href={m.href} className={link}>{m.label}</Link></li>
          ))}
        </ul>

        <Link
          href="/uslugi/zmiana-kodow-pkd#wyszukiwarka"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-[#E7A944] px-5 py-3 font-bold text-[#111E41] transition hover:brightness-95"
        >
          Sprawdź swój kod PKD
        </Link>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}
